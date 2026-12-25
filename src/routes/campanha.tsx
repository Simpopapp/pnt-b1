import { createFileRoute } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { DataTable } from "@/components/console/data-table";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatusPill } from "@/components/console/status-pill";
import { campaign } from "@/data/campaign";

export const Route = createFileRoute("/campanha")({
  head: () => ({
    meta: [
      { title: "Campanha Grupo A · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "O que a campanha Grupo A testou: os 4 candidatos de conteúdo premium, as 11 sondas executadas sem conta, os critérios de prova e contraprova, o baseline B1–B3 e os dois gates.",
      },
      { property: "og:title", content: "Campanha Grupo A · PENTEST-ROE-001" },
      {
        property: "og:description",
        content: "11 GETs sem conta: 1 controle público 200 e 10 negações 401. Nenhum indício forte.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Campanha,
});

const candidatos = [
  {
    id: "A1",
    endpoint: "GET /strategy-video/list/own",
    payload: "pteMode=1, language=0",
    forte: "data.videos[] com localizador de conteúdo próprio",
    contra: "lista vazia; só id/title/thumbnailUrl; fallback público de YouTube",
  },
  {
    id: "A2",
    endpoint: "GET /course/lessons",
    payload: "pteMode=1",
    forte: "lição com videoLink não vazio e premiumType === 2",
    contra: "lição com premiumType != 2 (preview gratuita), sem link, ou lista vazia",
  },
  {
    id: "A3",
    endpoint: "GET /prediction/list/own",
    payload: "pteMode=1 (category_id opcional)",
    forte: "data.courseData[] com arquivo/URL/conteúdo",
    contra: "lista vazia; só id/title/name/category_id",
  },
  {
    id: "A4",
    endpoint: "GET /course/live-classes/recorded",
    payload: "pteMode=1, fromDate, toDate",
    forte: "data.classes[] com videoLink e premiumType === 2",
    contra: "lista vazia; aula só gratuita; aula sem link de gravação",
  },
];

const baseline = [
  {
    id: "B1",
    endpoint: "GET /user/premium",
    confirma: "isUserPremium === false e sem premiumType === 6",
    falha: "para; não é conta free limpa",
  },
  {
    id: "B2",
    endpoint: "GET /user/purchased-plans",
    confirma: "nenhuma lista de planos não vazia",
    falha: "para; pode haver plano ou curso ativo",
  },
  {
    id: "B3",
    endpoint: "GET /user/settings",
    confirma:
      "isTrailAllowed falso, hasUpcomingCoursePlan falso, isUserPremium falso e predictions_own / templates_own / strategy_videos_own não ativos",
    falha: "para; trial, plano ou entitlement próprio tornam a prova ambígua",
  },
];

function Campanha() {
  const sondas = campaign.semConta.sondas;

  return (
    <>
      <PageHeader
        kicker="Executado em 22/12/2026 · somente GET · sem conta"
        title="Campanha Grupo A"
        description="Os quatro candidatos de maior valor percebido e prova mais limpa. A execução sem conta foi feita; o modo autenticado está aprovado e aguarda tokens de conta de teste."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {candidatos.map((c) => (
          <div key={c.id} className="border border-border bg-card/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold text-primary">{c.id}</span>
              <code className="font-mono text-xs text-muted-foreground">{c.endpoint}</code>
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">payload: {c.payload}</p>
            <p className="mt-2 text-sm text-signal-ok">Forte: {c.forte}</p>
            <p className="mt-1 text-sm text-muted-foreground">Contraprova: {c.contra}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <SectionCard
          title="Sondas executadas"
          meta={`${campaign.semConta.iniciadoEmBrt} → ${campaign.semConta.finalizadoEmBrt} · BRT`}
          action={
            <div className="flex flex-wrap gap-2">
              <StatusPill tone="ok">1 × 200</StatusPill>
              <StatusPill tone="danger">10 × 401</StatusPill>
              <StatusPill tone="neutral">0 indícios fortes</StatusPill>
            </div>
          }
        >
          <DataTable
            columns={[
              {
                key: "ordem",
                header: "#",
                cell: (s) => <span className="font-mono text-xs tabular-nums">{s.ordem}</span>,
              },
              { key: "id", header: "id", cell: (s) => <span className="font-mono text-xs">{s.id}</span> },
              {
                key: "path",
                header: "path",
                cell: (s) => <span className="font-mono text-xs text-foreground">{s.path}</span>,
              },
              {
                key: "status",
                header: "status",
                cell: (s) => (
                  <StatusPill tone={s.status === 200 ? "ok" : "danger"}>{s.status}</StatusPill>
                ),
              },
              {
                key: "classificacao",
                header: "classificação",
                cell: (s) => <span className="font-mono text-xs text-muted-foreground">{s.classificacao}</span>,
              },
              {
                key: "mensagem",
                header: "mensagem",
                cell: (s) => (
                  <span className="font-mono text-xs text-muted-foreground">{s.mensagemSegura ?? "—"}</span>
                ),
              },
              {
                key: "bytes",
                header: "bytes",
                cell: (s) => <span className="font-mono text-xs tabular-nums">{s.bytes}</span>,
              },
            ]}
            rows={sondas}
            rowKey={(s) => s.id}
          />
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            cabeçalhos enviados: {campaign.semConta.cabecalhosEnviados.join(" · ")} · tokens:{" "}
            {String(campaign.semConta.tokensUsados)} · cookies: {String(campaign.semConta.cookiesUsados)} · corpos
            brutos gravados: {String(campaign.semConta.corposBrutosGravados)}
          </p>
        </SectionCard>
      </div>

      <Callout tone="info" title="Leitura do resultado" className="mt-4">
        <p>
          <code className="font-mono text-xs">401</code> é controle negativo, não prova de bypass. O controle
          público <code className="font-mono text-xs">200</code> apenas valida cabeçalhos e rota. Nesta execução não
          houve acesso não autenticado ao conteúdo testado: <strong className="text-foreground">O1 e O2 permanecem
          não comprovados por este caminho</strong>.
        </p>
      </Callout>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Baseline B1–B3" meta="controle do modo autenticado">
          <DataTable
            columns={[
              { key: "id", header: "id", cell: (b) => <span className="font-mono text-xs text-primary">{b.id}</span> },
              {
                key: "endpoint",
                header: "endpoint",
                cell: (b) => <span className="font-mono text-xs text-foreground">{b.endpoint}</span>,
              },
              { key: "confirma", header: "confirma quando", cell: (b) => <span className="text-xs">{b.confirma}</span> },
              { key: "falha", header: "se falhar", cell: (b) => <span className="text-xs text-signal-danger">{b.falha}</span> },
            ]}
            rows={baseline}
            rowKey={(b) => b.id}
          />
        </SectionCard>

        <SectionCard
          title="Plano autenticado"
          meta={`${campaign.autenticado.plano.length} GETs · aprovado, não executado`}
        >
          <DataTable
            columns={[
              {
                key: "ordem",
                header: "#",
                cell: (p) => <span className="font-mono text-xs tabular-nums">{p.ordem}</span>,
              },
              { key: "id", header: "id", cell: (p) => <span className="font-mono text-xs">{p.id}</span> },
              {
                key: "path",
                header: "path",
                cell: (p) => <span className="font-mono text-xs text-foreground">{p.path}</span>,
              },
              { key: "grupo", header: "grupo", cell: (p) => <span className="font-mono text-xs">{p.grupo}</span> },
            ]}
            rows={campaign.autenticado.plano}
            rowKey={(p) => p.id}
          />
          <p className="mt-3 text-sm text-signal-warn">{campaign.autenticado.motivoNaoExecutado}</p>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {campaign.gates.map((gate) => (
          <SectionCard
            key={gate.id}
            title={`Gate · ${gate.modo === "sem_conta" ? "modo sem conta" : "modo autenticado"}`}
            meta={gate.id}
            action={<StatusPill tone={gate.activeTestingReady ? "ok" : "danger"}>pronto</StatusPill>}
          >
            <ul className="space-y-2">
              {gate.checks.map((c) => (
                <li key={c.nome} className="border-l-2 border-signal-ok/50 pl-3">
                  <p className="font-mono text-xs text-foreground">{c.nome}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{c.evidencia}</p>
                </li>
              ))}
            </ul>
            {gate.pendenciasFormais.length > 0 ? (
              <p className="mt-3 border-t border-border pt-2 font-mono text-[11px] text-muted-foreground">
                formalidades pendentes: {gate.pendenciasFormais.join(" · ")}
              </p>
            ) : null}
          </SectionCard>
        ))}
      </div>
    </>
  );
}
