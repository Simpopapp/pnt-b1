import { createFileRoute } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { FlowStep } from "@/components/console/flow-step";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatusPill } from "@/components/console/status-pill";
import { roeScope } from "@/data/scope";

export const Route = createFileRoute("/hipoteses")({
  head: () => ({
    meta: [
      { title: "Hipóteses e próximos passos · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "As hipóteses que orientam cada objetivo do pentest, o fluxo macro R0–R7 e as dependências operacionais que ainda separam o trabalho concluído da prova.",
      },
      { property: "og:title", content: "Hipóteses e próximos passos · PENTEST-ROE-001" },
      {
        property: "og:description",
        content: "H1.1–H1.4, H2.1–H2.3, H3.1–H3.3, o fluxo R0–R7 e o que falta para provar O1, O2 e O3.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Hipoteses,
});

const grupos = [
  {
    objetivo: "O1",
    titulo: "Bypass de controle de acesso a recurso premium",
    estado: "não comprovado neste caminho",
    hipoteses: [
      { id: "H1.1", texto: "Gating apenas no cliente: rota ou feature acessível sem bloqueio no servidor." },
      { id: "H1.2", texto: "Endpoint premium sem verificação de autenticação ou entitlement." },
      { id: "H1.3", texto: "Manipulação de plano, flag ou role na própria conta de teste." },
      { id: "H1.4", texto: "Identificador previsível ou IDOR em recursos premium, só com objetos da conta de teste." },
    ],
  },
  {
    objetivo: "O2",
    titulo: "Comprovar uso efetivo de recurso premium em conta free",
    estado: "não comprovado — exige consumo do benefício",
    hipoteses: [
      { id: "H2.1", texto: "Ação premium executa no servidor para conta free após o bypass." },
      { id: "H2.2", texto: "Limite ou quota de recurso premium não aplicado à conta free." },
      { id: "H2.3", texto: "Conteúdo premium retornado em resposta mesmo com a UI oculta." },
    ],
  },
  {
    objetivo: "O3",
    titulo: "Amostra de 15% a 20% do banco de questões",
    estado: "aguarda baseline N",
    hipoteses: [
      { id: "H3.1", texto: "Endpoint de questões permite paginação ou filtros mais amplos que o entitlement." },
      { id: "H3.2", texto: "Endpoint de exportação ou download expõe o banco completo." },
      { id: "H3.3", texto: "IDs previsíveis permitem enumeração, limitada à amostra e à conta de teste." },
    ],
  },
];

const fluxo = [
  { titulo: "R0 — Gate", texto: "Confirmar allowlist, rate limiter, logs, .env e mapa de dados." },
  { titulo: "R1 — Superfície pública", texto: "DNS, Certificate Transparency, páginas indexadas e entrypoints, sem requisitar o alvo." },
  { titulo: "R2 — Entrada da aplicação", texto: "Rotas P0, formulários, links e referências em JS. Sem brute force." },
  { titulo: "R3 — Identidade e entitlements", texto: "Como o premium é sinalizado e cobrado no servidor." },
  { titulo: "R4 — Prova de O1", texto: "Endpoints premium sem token ou com IDs da conta de teste." },
  { titulo: "R5 — Prova de O2", texto: "Ação premium de menor impacto, ponta a ponta, com a conta free." },
  { titulo: "R6 — Amostragem de O3", texto: "Só com N confirmado: coleta estratificada entre 15% e 20%." },
  { titulo: "R7 — Consolidação", texto: "Evidências, CVSS, impacto, remediação e descarte." },
];

function Hipoteses() {
  const o3 = roeScope.objectives.find((o) => o.id === "O3");

  return (
    <>
      <PageHeader
        kicker="O que ainda falta provar"
        title="Hipóteses e próximos passos"
        description="Cada hipótese nasce de um link público, de um bundle JavaScript ou do tráfego observado — nunca de wordlist. O estado reflete o que o acervo já executou."
      />

      <div className="space-y-4">
        {grupos.map((g) => (
          <SectionCard
            key={g.objetivo}
            title={`${g.objetivo} · ${g.titulo}`}
            meta="hipóteses orientadas por evidência"
            action={
              <StatusPill tone={g.objetivo === "O3" ? "warn" : "neutral"}>{g.estado}</StatusPill>
            }
          >
            <ul className="space-y-2">
              {g.hipoteses.map((h) => (
                <li key={h.id} className="flex gap-3">
                  <span className="shrink-0 font-mono text-xs text-primary">{h.id}</span>
                  <span className="text-sm text-muted-foreground">{h.texto}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Fluxo macro" meta="R0 → R7">
          <ol className="list-none">
            {fluxo.map((f, i) => (
              <FlowStep key={f.titulo} index={i} title={f.titulo}>
                {f.texto}
              </FlowStep>
            ))}
          </ol>
        </SectionCard>

        <div className="space-y-4">
          <Callout tone="warn" title="Dependência operacional de O3">
            <p>
              <code className="font-mono text-xs">known_total_questions = {String(o3?.known_total_questions ?? "null")}</code>.
              Sem o total <code className="font-mono text-xs">N</code> confirmado pelo cliente, a amostragem não
              começa: <code className="font-mono text-xs">n_min = ceil(0,15 × N)</code> e{" "}
              <code className="font-mono text-xs">n_max = floor(0,20 × N)</code> não têm base.
            </p>
            <p>
              Também faltam a regra de retenção e o prazo de descarte da amostra. Isso não bloqueia o Grupo A nem o
              status de aprovação do ROE.
            </p>
          </Callout>

          <Callout tone="info" title="Próximos passos por modo">
            <ul className="list-disc space-y-1 pl-4">
              <li>
                <strong className="text-foreground">Sem conta:</strong> arquivar as 11 sondas como controle negativo
                e não repetir sem motivo novo.
              </li>
              <li>
                <strong className="text-foreground">Autenticado:</strong> quando houver tokens de conta de teste no
                ambiente, exportá-los só na sessão do shell e executar o plano de 7 GETs dentro da janela BRT, com
                baseline B1–B3 limpo.
              </li>
              <li>
                <strong className="text-foreground">O3:</strong> obter <code className="font-mono text-xs">N</code> e
                a regra de retenção antes de qualquer coleta.
              </li>
              <li>
                <strong className="text-foreground">Lacunas:</strong> validar em tráfego autorizado os 67 endpoints
                sem callsite e o método dinâmico de <code className="font-mono text-xs">TRAINER_FEEDBACK</code>.
              </li>
            </ul>
          </Callout>
        </div>
      </div>
    </>
  );
}
