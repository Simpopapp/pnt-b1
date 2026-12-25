import { describe, expect, it } from "vitest";
import {
  assessCandidate, demonstrationCandidates, demonstrationInventory, getDemonstrationEvidence,
  isBaselineClean, type CleanBaseline, type EvidenceObservation,
} from "@/data/demonstration";

const clean: CleanBaseline = {
  nonPremium: true, noPurchasedPlans: true, noTrial: true,
  noUpcomingPlan: true, noOwnEntitlement: true,
};
const observation: EvidenceObservation = {
  status: 200, mode: "authenticated", baseline: clean,
  hasContentLocator: true, premiumType: 2, publicContentExcluded: true,
};
const candidate = demonstrationCandidates.find((item) => item.id === "A2");
if (!candidate) throw new Error("Critério A2 ausente");

describe("Demonstração: prova empírica, nunca gratuidade presumida", () => {
  it("prioriza os marcadores pagos explícitos A2/A4 antes de A1/A3", () => {
    expect(demonstrationCandidates.map((item) => item.id)).toEqual(["A2", "A4", "A1", "A3"]);
  });
  it("preserva o recorte completo e a execução histórica, sem execução autenticada inventada", () => {
    expect(demonstrationInventory).toEqual({ total: 348, groupA: 4, historicalRequests: 11, deniedRequests: 10, publicControls: 1, authenticatedRequests: 0 });
  });
  it.each(demonstrationCandidates)("liga $id ao log real de 401 e ao mesmo path do plano", (item) => {
    const evidence = getDemonstrationEvidence(item);
    expect(evidence.probe?.status).toBe(401);
    expect(evidence.probe?.path).toBe(evidence.plan?.path);
    expect(evidence.probe?.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(evidence.assessment.state).toBe("acesso_negado");
  });
  it.each([401, 403])("negação %s não é bypass", (status) => {
    expect(assessCandidate(candidate, { ...observation, status }).state).toBe("acesso_negado");
  });
  it("200 do controle público não é bypass", () => {
    expect(assessCandidate(candidate, { ...observation, mode: "public_control" }).state).toBe("controle_publico");
  });
  it("baseline não observado bloqueia conclusão autenticada", () => {
    expect(assessCandidate(candidate, { ...observation, baseline: null }).state).toBe("baseline_pendente");
    expect(isBaselineClean(null)).toBe(false);
  });
  it.each(["nonPremium", "noPurchasedPlans", "noTrial", "noUpcomingPlan", "noOwnEntitlement"] as const)(
    "%s precisa de confirmação explícita", (key) => {
      expect(isBaselineClean({ ...clean, [key]: null })).toBe(false);
      expect(isBaselineClean({ ...clean, [key]: false })).toBe(false);
      expect(assessCandidate(candidate, { ...observation, baseline: { ...clean, [key]: false } }).state).toBe("baseline_pendente");
    },
  );
  it("preview gratuito não é prova", () => {
    expect(assessCandidate(candidate, { ...observation, publicContentExcluded: false }).state).toBe("gratuito_ou_ambiguo");
  });
  it("marcador textual não substitui a comparação numérica estrita", () => {
    expect(assessCandidate(candidate, { ...observation, premiumType: "2" }).state).toBe("gratuito_ou_ambiguo");
    expect(assessCandidate(candidate, observation).state).toBe("indicio_de_acesso_requer_revisao");
  });
  it("conteúdo sem localizador não comprova acesso", () => {
    expect(assessCandidate(candidate, { ...observation, hasContentLocator: false }).state).toBe("gratuito_ou_ambiguo");
  });
  it("listagem não comprova consumo O2, nem com todos os critérios de acesso", () => {
    expect(assessCandidate(candidate, observation).o2Proven).toBe(false);
  });
  it("sessão não executada não vira evidência", () => {
    expect(assessCandidate(candidate, { ...observation, status: null }).state).toBe("nao_executado");
  });
  it.each([400, 429, 500])("status %s exige parada e revisão, não prova", (status) => {
    expect(assessCandidate(candidate, { ...observation, status }).state).toBe("parar_e_revisar");
  });
});