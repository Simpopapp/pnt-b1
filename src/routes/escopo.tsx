import { createFileRoute } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { DataTable } from "@/components/console/data-table";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatusPill } from "@/components/console/status-pill";
import { hosts } from "@/data/hosts";
import { roeScope } from "@/data/scope";

export const Route = createFileRoute("/escopo")({
  head: () => ({
    meta: [
      { title: "Escopo e regras · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "O que o ROE PENTEST-ROE-001 permite: objetivos O1/O2/O3, janela e fuso, taxa máxima, allowlist dos 5 hosts, política de contas e proibições.",
      },
      { property: "og:title", content: "Escopo e regras · PENTEST-ROE-001" },
      {
        property: "og:description",
        content:
          "Objetivos, janela 07/11/2026–18/02/2027 em BRT, teto de 3 req/s, allowlist dos 5 hosts *.api-v1.alfapte.com e proibições do ROE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Escopo,
});

function Escopo() {
  const { engagement, scope, window: janela, rate_limit, accounts, objectives, prohibitions, deliverable, communication } =
    roeScope;

  const autorizados = hosts.filter((h) => h.autorizado);
  const fora = hosts.filter((h) => !h.autorizado);

  return (
    <>
      <PageHeader
        kicker="Regras do engajamento"
        title="Escopo e limites"
        description={`ROE ${engagement.ref} REV ${engagement.revision} com status declarado ${engagement.status_in_document}. ${engagement.approval_basis}`}
      />

      <Callout tone="info" title="O que foi esclarecido em chat, em 22/12/2026">
        <ul className="list-disc space-y-1 pl-4">
          {engagement.clarified_in_chat.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Callout>

      <div className="mt-6 space-y-4">
        <SectionCard title="Objetivos" meta="O1 · O2 · O3">
          <ul className="space-y-4">
            {objectives.map((o) => (
              <li key={o.id} className="border-l-2 border-primary/40 pl-4">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold text-primary">{o.id}</span>
                  <span className="font-mono text-xs text-muted-foreground">rota {o.route}</span>
                </div>
                <p className="mt-1 text-sm text-foreground">{o.description}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">Parada: {o.stop_condition}</p>
                {o.id === "O3" ? (
                  <p className="mt-2 font-mono text-xs text-signal-warn">
                    known_total_questions = {String(o.known_total_questions ?? "null")} · amostra de{" "}
                    {o.sample_min_percent}% a {o.sample_max_percent}% de N
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </SectionCard>

        <div className="grid gap-4 lg:grid-cols-2">
          <SectionCard title="Janela e fuso" meta="America/São Paulo (BRT, UTC-3)">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Período</dt>
                <dd className="font-mono text-foreground">
                  {janela.start} → {janela.end}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Dias úteis</dt>
                <dd className="font-mono text-foreground">
                  {String(janela.weekdays["literal_interval"] ?? "")} (leitura literal)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Fins de semana</dt>
                <dd className="font-mono text-foreground">{String(janela.weekends["interpretation"] ?? "")}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Bloquear apenas 03:00–09:00 BRT em dias úteis. "Fim de semana livre" remove só a restrição de
              horário: o teto de taxa e as demais salvaguardas continuam valendo.
            </p>
          </SectionCard>

          <SectionCard title="Taxa e limites operacionais" meta={`teto ROE ${rate_limit.max_requests_per_second} req/s`}>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Teto agregado</dt>
                <dd className="font-mono text-foreground">{rate_limit.max_requests_per_second} req/s</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Operação recomendada</dt>
                <dd className="font-mono text-foreground">{rate_limit.recommended_requests_per_second} req/s</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Concorrência</dt>
                <dd className="font-mono text-foreground">{rate_limit.max_concurrency}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Burst</dt>
                <dd className="font-mono text-foreground">{rate_limit.burst}</dd>
              </div>
            </dl>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
              {rate_limit.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <SectionCard title="Allowlist" meta="5 hosts autorizados · *.api-v1.alfapte.com">
          <p className="mb-3 text-sm text-muted-foreground">{scope.allowlist_policy.regra}</p>
          <DataTable
            columns={[
              {
                key: "host",
                header: "host",
                cell: (h) => <span className="font-mono text-xs text-foreground">{h.host}</span>,
              },
              { key: "papel", header: "papel", cell: (h) => <span className="text-xs">{h.papel}</span> },
              {
                key: "prioridade",
                header: "prioridade",
                cell: (h) => <span className="font-mono text-xs">{h.prioridade}</span>,
              },
              {
                key: "situacao",
                header: "situação",
                cell: (h) => <StatusPill tone="ok">autorizado</StatusPill>,
              },
            ]}
            rows={autorizados}
            rowKey={(h) => h.host}
          />
        </SectionCard>

        <SectionCard title="Fora de escopo" meta="referenciados no bundle, não autorizados para teste">
          <DataTable
            columns={[
              {
                key: "host",
                header: "host",
                cell: (h) => <span className="font-mono text-xs text-foreground">{h.host}</span>,
              },
              { key: "papel", header: "papel", cell: (h) => <span className="text-xs">{h.papel}</span> },
              {
                key: "situacao",
                header: "situação",
                cell: (h) => <span className="text-xs text-signal-danger">{h.situacaoEscopo}</span>,
              },
            ]}
            rows={fora}
            rowKey={(h) => h.host}
          />
          <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
            {scope.out_of_scope.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </SectionCard>

        <div className="grid gap-4 lg:grid-cols-2">
          <SectionCard title="Política de contas" meta="conta de teste é opcional">
            <dl className="space-y-2 text-sm">
              {Object.entries(accounts).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="shrink-0 font-mono text-xs text-muted-foreground">{k}</dt>
                  <dd className="text-right text-xs text-foreground">{String(v)}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard title="Proibições" meta="não negociáveis">
            <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
              {prohibitions.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <SectionCard title="Entregável e comunicação" meta="prazo e contatos">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Entregável</dt>
              <dd className="text-right text-foreground">{deliverable["content"]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Prazo</dt>
              <dd className="text-right font-mono text-foreground">{deliverable["deadline"]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Urgência NorteSec</dt>
              <dd className="text-right font-mono text-foreground">{communication["nortesec_urgent_phone"]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">E-mail</dt>
              <dd className="text-right font-mono text-foreground">{communication["nortesec_email"]}</dd>
            </div>
          </dl>
        </SectionCard>
      </div>
    </>
  );
}
