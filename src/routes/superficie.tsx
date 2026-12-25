import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { DataTable } from "@/components/console/data-table";
import { ChipGroup, SearchInput } from "@/components/console/filter-bar";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatusPill } from "@/components/console/status-pill";
import { callsites } from "@/data/callsites";
import { endpoints } from "@/data/endpoints";
import { frontendRoutes } from "@/data/frontend-routes";
import { hosts } from "@/data/hosts";
import type { Endpoint, Objetivo, Servico } from "@/data/types";

export const Route = createFileRoute("/superficie")({
  head: () => ({
    meta: [
      { title: "Superfície de APIs · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "Explorador dos 348 endpoints únicos mapeados nos 5 hosts *.api-v1.alfapte.com, com filtro por serviço, prioridade, objetivo, método e cobertura de callsite.",
      },
      { property: "og:title", content: "Superfície de APIs · PENTEST-ROE-001" },
      {
        property: "og:description",
        content: "348 endpoints, 383 callsites estáticos e 140 rotas de frontend catalogados por análise estática.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Superficie,
});

const TODOS = "todos";

const opcoesServico = [
  { value: TODOS, label: "todos" },
  ...([...new Set(endpoints.map((e) => e.servico))].sort() as Servico[]).map((s) => ({ value: s, label: s })),
];

const opcoesPrioridade = [
  { value: TODOS, label: "todas" },
  ...["P0", "P1", "P2", "P3"].map((p) => ({ value: p, label: p })),
];

const opcoesObjetivo = [
  { value: TODOS, label: "todos" },
  ...["O1", "O2", "O3", "suporte"].map((o) => ({ value: o, label: o })),
];

const opcoesCobertura = [
  { value: TODOS, label: "todas" },
  { value: "com", label: "com callsite" },
  { value: "sem", label: "sem callsite" },
];

function Superficie() {
  const [busca, setBusca] = useState("");
  const [servico, setServico] = useState(TODOS);
  const [prioridade, setPrioridade] = useState(TODOS);
  const [objetivo, setObjetivo] = useState(TODOS);
  const [cobertura, setCobertura] = useState(TODOS);
  const [selecionado, setSelecionado] = useState<string | null>(null);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return endpoints.filter((e) => {
      if (servico !== TODOS && e.servico !== servico) return false;
      if (prioridade !== TODOS && e.prioridade !== prioridade) return false;
      if (objetivo !== TODOS && !e.objetivos.includes(objetivo as Objetivo)) return false;
      if (cobertura === "com" && !e.temCallsite) return false;
      if (cobertura === "sem" && e.temCallsite) return false;
      if (q === "") return true;
      return (
        e.path.toLowerCase().includes(q) ||
        e.nome.toLowerCase().includes(q) ||
        e.observacao.toLowerCase().includes(q)
      );
    });
  }, [busca, servico, prioridade, objetivo, cobertura]);

  const detalhe = useMemo(
    () => (selecionado === null ? undefined : endpoints.find((e) => e.url === selecionado)),
    [selecionado],
  );

  const callsitesDoEndpoint = useMemo(() => {
    if (!detalhe) return [];
    return callsites.filter((c) => c.path === detalhe.path && c.servico === detalhe.servico);
  }, [detalhe]);

  return (
    <>
      <PageHeader
        kicker="Análise estática de artefatos públicos"
        title="Superfície de APIs"
        description="348 endpoints únicos nos 5 hosts *.api-v1.alfapte.com, catalogados a partir do dicionário do app SPA e do dicionário do site público Next.js. Nenhuma requisição nova foi feita para produzi-los."
      />

      <div className="space-y-3 border border-border bg-card/50 p-4">
        <SearchInput
          value={busca}
          onChange={setBusca}
          placeholder="buscar por path, nome do endpoint ou observação…"
        />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <ChipGroup label="serviço" options={opcoesServico} value={servico} onChange={setServico} />
          <ChipGroup label="prioridade" options={opcoesPrioridade} value={prioridade} onChange={setPrioridade} />
          <ChipGroup label="objetivo" options={opcoesObjetivo} value={objetivo} onChange={setObjetivo} />
          <ChipGroup label="cobertura" options={opcoesCobertura} value={cobertura} onChange={setCobertura} />
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          <span className="tabular-nums text-foreground">{filtrados.length}</span> de{" "}
          <span className="tabular-nums">{endpoints.length}</span> endpoints
          {filtrados.length !== endpoints.length ? " · recorte ativo, nenhum dado foi descartado" : ""}
        </p>
      </div>

      <div className="mt-4">
        <DataTable
          columns={[
            {
              key: "servico",
              header: "serviço",
              cell: (e) => <span className="font-mono text-xs text-muted-foreground">{e.servico}</span>,
            },
            {
              key: "path",
              header: "path",
              cell: (e) => (
                <button
                  type="button"
                  onClick={() => setSelecionado(e.url)}
                  className="text-left font-mono text-xs text-foreground underline-offset-4 hover:text-primary hover:underline"
                >
                  {e.path}
                </button>
              ),
            },
            {
              key: "metodos",
              header: "métodos",
              cell: (e) => (
                <span className="font-mono text-xs text-muted-foreground">
                  {e.metodos.length > 0 ? e.metodos.join(" · ") : "—"}
                </span>
              ),
            },
            {
              key: "prioridade",
              header: "prior.",
              cell: (e) => <span className="font-mono text-xs">{e.prioridade}</span>,
            },
            {
              key: "objetivos",
              header: "objetivo",
              cell: (e) => <span className="font-mono text-xs">{e.objetivos.join("/")}</span>,
            },
            {
              key: "callsite",
              header: "callsite",
              cell: (e) => (
                <StatusPill tone={e.temCallsite ? "ok" : "neutral"}>
                  {e.temCallsite ? `${e.nCallsites + e.nCallsitesNext}` : "sem"}
                </StatusPill>
              ),
            },
            {
              key: "observacao",
              header: "observação",
              cellClassName: "w-full max-w-0",
              cell: (e) => (
                <span className="block truncate text-xs text-muted-foreground">
                  {e.observacao || "—"}
                </span>
              ),
            },
          ]}
          rows={filtrados}
          rowKey={(e) => e.url}
          empty="Nenhum endpoint neste recorte. Ajuste um filtro para voltar."
        />
      </div>

      {detalhe ? (
        <div className="mt-4">
          <SectionCard
            title={`${detalhe.servico} · ${detalhe.path}`}
            meta={detalhe.url}
            action={
              <button
                type="button"
                onClick={() => setSelecionado(null)}
                className="font-mono text-xs text-muted-foreground hover:text-foreground"
              >
                fechar
              </button>
            }
          >
            <dl className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">nome no dicionário</dt>
                <dd className="font-mono text-xs text-foreground">{detalhe.nome}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">origem</dt>
                <dd className="font-mono text-xs text-foreground">{detalhe.origem}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">métodos observados</dt>
                <dd className="font-mono text-xs text-foreground">
                  {detalhe.metodos.length > 0 ? detalhe.metodos.join(" · ") : "nenhum callsite"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">método variável</dt>
                <dd className="font-mono text-xs text-foreground">{String(detalhe.metodoVariavel)}</dd>
              </div>
            </dl>
            {detalhe.observacao ? (
              <p className="mt-3 text-sm text-muted-foreground">{detalhe.observacao}</p>
            ) : null}

            <h3 className="mt-5 font-display text-sm font-semibold text-foreground">
              Callsites observados ({callsitesDoEndpoint.length})
            </h3>
            {callsitesDoEndpoint.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Nenhum callsite nos chunks carregados. A ausência não prova inexistência de uso — pode haver
                chunk lazy ou tela não visitada.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {callsitesDoEndpoint.map((c, i) => (
                  <li key={`${c.arquivo}-${c.offset}-${i}`} className="border border-border bg-background/60 p-3">
                    <div className="flex flex-wrap gap-x-4 font-mono text-[11px] text-muted-foreground">
                      <span className="text-signal-info">{c.metodo}</span>
                      <span>via {c.via}</span>
                      <span className="truncate">{c.arquivo}</span>
                      <span>offset {c.offset}</span>
                    </div>
                    <code className="mt-1 block truncate font-mono text-xs text-foreground">{c.snippet}</code>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Hosts" meta="5 autorizados · 5 fora de escopo">
          <DataTable
            columns={[
              {
                key: "host",
                header: "host",
                cell: (h) => <span className="font-mono text-xs text-foreground">{h.host}</span>,
              },
              {
                key: "situacao",
                header: "situação",
                cell: (h) => (
                  <StatusPill tone={h.autorizado ? "ok" : "danger"}>
                    {h.autorizado ? "autorizado" : "fora"}
                  </StatusPill>
                ),
              },
            ]}
            rows={hosts}
            rowKey={(h) => h.host}
          />
        </SectionCard>

        <SectionCard title="Rotas de frontend" meta={`${frontendRoutes.length} catalogadas`}>
          <DataTable
            columns={[
              {
                key: "rota",
                header: "rota",
                cell: (r) => <span className="font-mono text-xs text-foreground">{r.rota}</span>,
              },
              { key: "area", header: "área", cell: (r) => <span className="text-xs">{r.area}</span> },
              {
                key: "objetivo",
                header: "objetivo",
                cell: (r) => <span className="font-mono text-xs">{r.objetivo}</span>,
              },
            ]}
            rows={frontendRoutes.slice(0, 40)}
            rowKey={(r) => r.id}
          />
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">
            mostrando 40 de {frontendRoutes.length}
          </p>
        </SectionCard>
      </div>
    </>
  );
}
