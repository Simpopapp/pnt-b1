import { campaign } from "./campaign";
import { endpoints } from "./endpoints";

export interface DemonstrationCandidate {
  id: "A1" | "A2" | "A3" | "A4";
  probeId: string;
  title: string;
  value: string;
  marker: "paid" | "own";
  requirement: string;
  counterEvidence: string;
  source: string;
}

// Prioridade de investigação, não pontuação de vulnerabilidade.
// Critérios: campanha_grupo_a/docs/criterios_prova_e_contraprova.md.
export const demonstrationCandidates: DemonstrationCandidate[] = [
  {
    id: "A2", probeId: "A2_course_lessons", title: "Lições de curso",
    value: "Conteúdo de uma lição com marcador pago explícito. A comparação estrita permite separar a lição paga da introdução gratuita.",
    marker: "paid",
    requirement: "videoLink ou video_link não vazio e premiumType === 2 (número), com baseline free limpo. O cliente bloqueia a lição se o plano não for premiumType 6.",
    counterEvidence: "Preview gratuito, premiumType diferente de 2, currículo sem vídeo ou lista vazia não são prova.",
    source: "PteCourseLesson · PteCourseRecordedLesson",
  },
  {
    id: "A4", probeId: "A4_recorded_classes", title: "Aulas gravadas",
    value: "Uma gravação de aula com marcador pago explícito tem valor demonstrável, sem depender apenas do nome da rota.",
    marker: "paid",
    requirement: "Localizador de gravação não vazio e premiumType === 2 (número), com baseline free limpo e recorte mensal declarado.",
    counterEvidence: "Aula aberta, lista vazia ou aula sem link de gravação não comprovam acesso premium.",
    source: "PteCourseClass · getRecordedClasses",
  },
  {
    id: "A1", probeId: "A1_strategy_own", title: "Estratégias próprias",
    value: "Vídeos de estratégia própria; a prova exige excluir o fallback público e verificar o entitlement da conta.",
    marker: "own",
    requirement: "data.videos[] não vazio com localizador de conteúdo próprio; strategy_videos_own inativo no baseline e conteúdo público excluído.",
    counterEvidence: "Título, miniatura, lista vazia ou vídeo público de YouTube não comprovam bypass.",
    source: "StrategyVideos · SubjectPage · api-Cl6U0ACy.js",
  },
  {
    id: "A3", probeId: "A3_prediction_own", title: "Predições próprias",
    value: "Material de predição própria; arquivos e conteúdo são mais significativos que um catálogo de IDs e títulos.",
    marker: "own",
    requirement: "data.courseData[] não vazio com arquivo ou conteúdo; predictions_own inativo no baseline e gratuidade excluída.",
    counterEvidence: "ID, título, nome ou category_id isolados são ambíguos. Se a API exigir categoria, parar, sem enumerar.",
    source: "getPredictionOwnList · seletor data.courseData",
  },
];

export const demonstrationSource = {
  criteria: "campanha_grupo_a/docs/criterios_prova_e_contraprova.md",
  execution: "campanha_grupo_a/results/active_sem_conta_20261222T040126Z.json",
  log: "campanha_grupo_a/results/sem_conta_requests.jsonl",
};

export const baselineRequirements = [
  { id: "B1", path: "/user/premium", requirement: "isUserPremium === false; sem premiumType === 6." },
  { id: "B2", path: "/user/purchased-plans", requirement: "Ausência observada de planos comprados." },
  { id: "B3", path: "/user/settings", requirement: "Sem trial, plano futuro, premium ou permissão própria ativa; ausência de campos não é confirmação." },
];

export interface CleanBaseline {
  nonPremium: boolean | null;
  noPurchasedPlans: boolean | null;
  noTrial: boolean | null;
  noUpcomingPlan: boolean | null;
  noOwnEntitlement: boolean | null;
}

export interface EvidenceObservation {
  status: number | null;
  mode: "authenticated" | "without_account" | "public_control";
  baseline: CleanBaseline | null;
  hasContentLocator: boolean;
  premiumType: unknown;
  publicContentExcluded: boolean;
}

export function isBaselineClean(baseline: CleanBaseline | null): boolean {
  return baseline !== null && Object.values(baseline).every((value) => value === true);
}

// Uma listagem pode indicar acesso (O1), nunca consumo efetivo (O2).
export function assessCandidate(candidate: DemonstrationCandidate, observation: EvidenceObservation) {
  const o2Proven = false as const;
  if (observation.status === null) return { state: "nao_executado", o2Proven } as const;
  if (observation.status === 401 || observation.status === 403) return { state: "acesso_negado", o2Proven } as const;
  if (observation.mode === "public_control") return { state: "controle_publico", o2Proven } as const;
  if (observation.status !== 200) return { state: "parar_e_revisar", o2Proven } as const;
  if (observation.mode === "authenticated" && !isBaselineClean(observation.baseline)) {
    return { state: "baseline_pendente", o2Proven } as const;
  }
  if (!observation.hasContentLocator || !observation.publicContentExcluded) {
    return { state: "gratuito_ou_ambiguo", o2Proven } as const;
  }
  if (candidate.marker === "paid" && observation.premiumType !== 2) {
    return { state: "gratuito_ou_ambiguo", o2Proven } as const;
  }
  return { state: "indicio_de_acesso_requer_revisao", o2Proven } as const;
}

export function getDemonstrationEvidence(candidate: DemonstrationCandidate) {
  const probe = campaign.semConta.sondas.find((item) => item.id === candidate.probeId);
  const plan = campaign.autenticado.plano.find((item) => item.id === candidate.probeId);
  const assessment = assessCandidate(candidate, {
    status: probe?.status ?? null,
    mode: "without_account", baseline: null, hasContentLocator: false,
    premiumType: null, publicContentExcluded: false,
  });
  return { probe, plan, assessment };
}

export const demonstrationInventory = {
  total: endpoints.length,
  groupA: endpoints.filter((endpoint) => endpoint.servico === "stats" && demonstrationCandidates.some(
    (candidate) => getDemonstrationEvidence(candidate).plan?.path === endpoint.path,
  )).length,
  historicalRequests: campaign.semConta.sondas.length,
  deniedRequests: campaign.semConta.sondas.filter((probe) => probe.status === 401 || probe.status === 403).length,
  publicControls: campaign.semConta.sondas.filter((probe) => probe.tipo === "controle_publico").length,
  authenticatedRequests: campaign.autenticado.executado ? campaign.autenticado.plano.length : 0,
};