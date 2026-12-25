import { createFileRoute, Link } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatCard } from "@/components/console/stat-card";
import { StatusPill, type Tone } from "@/components/console/status-pill";
import { campaign } from "@/data/campaign";
import { roeScope } from "@/data/scope";
import { summary } from "@/data/summary";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sala de situação · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "Estado do pentest PENTEST-ROE-001: aprovação do ROE, janela vigente, situação dos objetivos O1/O2/O3, cobertura da superfície de APIs e resultado da última execução.",
      },
      { property: "og:title", content: "Sala de situação · PENTEST-ROE-001" },
      {
        property: "og:description",
        content:
          "ROE REV 2 aprovado, janela até 18/02/2027, 348 endpoints mapeados e campanha Grupo A executada sem conta.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalaDeSituacao,
});

const objetivoTone = (id: string): Tone => (id === "O3" ? "warn" : "neutral");

const objetivoLabel = (id: string) => {
  if (id === "O3") return "baseline N não informado";
  if (id === "O2") return "não comprovado — exige uso efetivo";
  return "não comprovado neste caminho";
};

function SalaDeSituacao() {
  const { engagement, window: janela, objectives } = roeScope;
  const { endpoints, campaign: camp } = summary;

  return (
    <>
      <PageHeader
        kicker="PENTEST-ROE-001 · Alfa Education"
        title="Sala de situação"
        description="Estado consolidado do pentest a partir do acervo de 22/12/2026. Todo número aqui deriva dos artefatos do próprio acervo."
      />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border border-border bg-card/50 px-4 py-3 font-mono text-xs text-muted-foreground">
        <span>
          ROE {engagement.ref} · REV {engagement.revision}
        </span>
        <StatusPill tone="ok">{engagement.status_in_document}</StatusPill>
        <span>
          Janela {janela.start} → {janela.end}
        </span>
        <span>America/São Paulo (BRT, UTC-3)</span>
        <StatusPill tone="ok">Sem conta: executado</StatusPill>
        <StatusPill tone="warn">Autenticado: aguarda tokens</StatusPill>
      </div>

      <Callout tone="warn" title="Contradição documental no acervo" className="mt-4">
        <p>
          <code className="font-mono text-xs">mapeamento_apis/README.md</code> e{" "}
          <code className="font-mono text-xs">mapeamento_apis/CONSOLIDACAO.md</code> §6 afirmam que os testes
          ativos estão <strong className="text-foreground">bloqueados</strong> até confirmação escrita do gate.
        </p>
        <p>
          <code className="font-mono text-xs">scope/roe_scope.yaml</code>, os dois gates e{" "}
          <code className="font-mono text-xs">ROE-001_verificacao_e_rotas_iniciais.md</code> afirmam{" "}
          <strong className="text-foreground">APROVADO</strong>, com fuso, allowlist e política de contas
          esclarecidos pelo usuário responsável em 22/12/2026.
        </p>
        <p>
          Leitura adotada: os documentos de <code className="font-mono text-xs">mapeamento_apis/</code> foram
          escritos antes dos esclarecimentos de 22/12/2026 e não foram atualizados. A fonte de verdade
          operacional é o par <code className="font-mono text-xs">roe_scope.yaml</code> + gates. Nenhum dos dois
          textos foi removido do acervo.
        </p>
      </Callout>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {objectives.map((o) => (
          <div key={o.id} className="border border-border bg-card/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold text-primary">{o.id}</span>
              <StatusPill tone={objetivoTone(o.id)}>{objetivoLabel(o.id)}</StatusPill>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.description}</p>
            <p className="mt-3 border-t border-border pt-2 font-mono text-[11px] text-muted-foreground/80">
              Parada: {o.stop_condition}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard value={endpoints.total} label="endpoints únicos" hint="308 do app SPA + 40 do site Next.js" />
        <StatCard value={summary.callsites.total} label="callsites estáticos" hint="381 wrapper · 1 refresh · 1 SSE" />
        <StatCard value={endpoints.coreComCallsite} label="com callsite no core" hint={`de ${endpoints.coreTotal} do app SPA`} />
        <StatCard value={summary.requests.total} label="requisições no log de coleta" hint="somente GET, 22/12/2026" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Superfície por serviço" meta="5 hosts · *.api-v1.alfapte.com">
          <ul className="space-y-3">
            {endpoints.porServico.map((s) => (
              <li key={s.servico}>
                <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
                  <span className="text-foreground">{s.servico}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {s.comCallsite}/{s.core} com callsite · {s.total} total
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full bg-muted">
                  <div className="h-full bg-signal-ok" style={{ width: `${s.coberturaCore}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            <Link to="/superficie" className="text-primary underline-offset-4 hover:underline">
              Abrir o explorador dos 348 endpoints
            </Link>
          </p>
        </SectionCard>

        <SectionCard
          title="Última execução — Grupo A sem conta"
          meta={`${campaign.semConta.iniciadoEmBrt} → ${campaign.semConta.finalizadoEmBrt}`}
        >
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="ok">1 controle público 200</StatusPill>
            <StatusPill tone="danger">10 sondas 401</StatusPill>
            <StatusPill tone="neutral">0 indícios fortes</StatusPill>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            11 GETs em <code className="font-mono text-xs">stats.api-v1.alfapte.com</code>, sem token, sem
            cookie e sem leitura de <code className="font-mono text-xs">.env</code>. Intervalo mínimo de 1,2 s,
            concorrência 1, sem retry. Parada:{ " "}
            <code className="font-mono text-xs">{campaign.semConta.parada.motivo}</code>.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            <code className="font-mono text-xs">401</code> é controle negativo, não prova. O1 e O2 permanecem
            não comprovados por este caminho; o modo autenticado está aprovado e depende apenas de tokens de
            conta de teste no ambiente.
          </p>
          <p className="mt-4 text-xs">
            <Link to="/campanha" className="text-primary underline-offset-4 hover:underline">
              Ver as 11 sondas, os critérios de prova e os dois gates
            </Link>
          </p>
        </SectionCard>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard value={summary.frontendRoutes.total} label="rotas de frontend" />
        <StatCard value={summary.initialRoutes.total} label="rotas candidatas iniciais" />
        <StatCard value={summary.hosts.autorizados} label="hosts autorizados" hint={`${summary.hosts.foraDeEscopo} fora de escopo`} />
        <StatCard value={camp.planoAutenticado} label="GETs no plano autenticado" hint="aprovado, não executado" />
      </div>
    </>
  );
}
