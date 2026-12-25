import { createFileRoute } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatCard } from "@/components/console/stat-card";
import { StatusPill } from "@/components/console/status-pill";
import { dataFindings } from "@/data/data-map";
import { roeScope } from "@/data/scope";
import { summary } from "@/data/summary";

export const Route = createFileRoute("/dados")({
  head: () => ({
    meta: [
      { title: "Mapa de dados e segredos · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "O que é sensível no acervo do pentest PENTEST-ROE-001: os achados D-001 e D-002, as regras de segregação, o que cada artefato grava e os sinais de parada e incidente.",
      },
      { property: "og:title", content: "Mapa de dados e segredos · PENTEST-ROE-001" },
      {
        property: "og:description",
        content: "D-001 e D-002, segregação de segredos em .env, minimização de evidências e playbook de incidente.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dados,
});

const segregacao = [
  {
    item: ".env",
    regra: "permissão 600, ignorado pelo git; única cópia do valor de D-001",
  },
  { item: ".env.example", regra: "só o nome das variáveis, sem valor; único arquivo de ambiente versionável" },
  {
    item: "recon/evidence/",
    regra: "diretório 700 e bundles 600, ignorado pelo git; contém a evidência bruta que origina D-001",
  },
  { item: "*.log", regra: "ignorado pelo git; não deve conter valores secretos" },
  { item: "relatórios e CSVs", regra: "metadados apenas; nenhum valor secreto reproduzido" },
];

const gravado = [
  { arquivo: "dry_run_plan.json", conteudo: "plano autenticado e motivos do gate", segredo: "sem tokens" },
  { arquivo: "validacao_fixtures.json", conteudo: "contrato de avaliação com dados sintéticos", segredo: ".invalid" },
  { arquivo: "validacao_estatica.json", conteudo: "endpoints, callsites, trechos públicos e hashes", segredo: "sem segredos" },
  {
    arquivo: "active_run_<UTC>.json",
    conteudo: "status, bytes, SHA-256, duração, content_type, contagens",
    segredo: "sem tokens, sem corpo bruto",
  },
  {
    arquivo: "active_sem_conta_<UTC>.json",
    conteudo: "status, bytes, SHA-256, duração, estrutura resumida e classificação",
    segredo: "sem tokens, sem cookies",
  },
  { arquivo: "sem_conta_requests.jsonl", conteudo: "timestamp, método, URL, status, bytes, SHA-256", segredo: "tokens: false" },
];

const parada = [
  { sinal: "401/403 no modo autenticado", acao: "parar; não tentar novo login sem revisão" },
  { sinal: "401/403 no modo sem conta", acao: "controle negativo esperado; registrar e seguir" },
  { sinal: "429 / 5xx / timeout / erro de rede", acao: "parar; registrar e revisar carga" },
  { sinal: "3xx / Location presente", acao: "não seguir; revisar se a URL saiu do escopo" },
  { sinal: "resposta não JSON ou > 5 MB", acao: "parar; revisar manualmente" },
  {
    sinal: "dados pessoais ou de terceiros",
    acao: "parar imediatamente e emitir relatório de incidente na raiz do ROE",
  },
  { sinal: "baseline não confirma free limpo", acao: "parar antes dos candidatos; não reinterpretar como prova" },
  { sinal: "primeiro indício forte", acao: "parar; revisar manualmente e registrar prova mínima" },
];

function Dados() {
  return (
    <>
      <PageHeader
        kicker="Seção 05.05 do ROE"
        title="Mapa de dados e segredos"
        description="O que o acervo considera sensível, onde está guardado e o que cada artefato grava. Nenhum valor de segredo aparece nesta interface."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {dataFindings.map((f) => (
          <div key={f.id} className="border border-border bg-card/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold text-primary">{f.id}</span>
              <StatusPill tone={f.sensivel.startsWith("Sim") ? "danger" : "neutral"}>
                {f.sensivel.startsWith("Sim") ? "sensível" : "metadado"}
              </StatusPill>
            </div>
            <p className="mt-2 text-sm text-foreground">{f.tipo}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">{f.origem}</p>
            <dl className="mt-3 space-y-1 border-t border-border pt-2 font-mono text-[11px]">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">armazenamento</dt>
                <dd className="text-right text-foreground">{f.armazenamento}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">status</dt>
                <dd className="text-right text-foreground">{f.status}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{f.observacao}</p>
          </div>
        ))}
      </div>

      <Callout tone="warn" title="Consistência documental" className="mt-4">
        <p>
          <code className="font-mono text-xs">mapeamento_apis/README.md</code> e{" "}
          <code className="font-mono text-xs">CONSOLIDACAO.md</code> §6 ainda descrevem a fase ativa como bloqueada,
          enquanto <code className="font-mono text-xs">scope/roe_scope.yaml</code> e os dois gates registram a
          aprovação com os esclarecimentos de 22/12/2026. Os dois textos permanecem no acervo; a fonte operacional é
          o par escopo + gates.
        </p>
      </Callout>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Segregação aplicada" meta="o que fica fora do versionamento">
          <ul className="space-y-2">
            {segregacao.map((s) => (
              <li key={s.item} className="border-l-2 border-border pl-3">
                <p className="font-mono text-xs text-foreground">{s.item}</p>
                <p className="text-xs text-muted-foreground">{s.regra}</p>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="O que é gravado" meta="minimização de evidência">
          <ul className="space-y-2">
            {gravado.map((g) => (
              <li key={g.arquivo} className="border-l-2 border-border pl-3">
                <p className="font-mono text-xs text-foreground">{g.arquivo}</p>
                <p className="text-xs text-muted-foreground">
                  {g.conteudo} · <span className="text-signal-ok">{g.segredo}</span>
                </p>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="mt-6">
        <SectionCard title="Sinais de parada e incidente" meta="playbook operacional">
          <ul className="grid gap-2 sm:grid-cols-2">
            {parada.map((p) => (
              <li key={p.sinal} className="border border-border bg-background/50 p-3">
                <p className="font-mono text-xs text-signal-danger">{p.sinal}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.acao}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            Contato de urgência NorteSec:{" "}
            <span className="font-mono">{roeScope.communication["nortesec_urgent_phone"]}</span> ·{" "}
            <span className="font-mono">{roeScope.communication["nortesec_email"]}</span>
          </p>
        </SectionCard>
      </div>

      <div className="mt-6">
        <SectionCard title="Índice do acervo" meta="o que a interface cataloga">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard value={summary.endpoints.total} label="endpoints catalogados" />
            <StatCard value={summary.callsites.total} label="callsites" />
            <StatCard value={summary.frontendRoutes.total} label="rotas de frontend" />
            <StatCard value={summary.requests.total} label="requisições no log" />
            <StatCard value={summary.initialRoutes.total} label="rotas candidatas" />
            <StatCard value={summary.hosts.total} label="hosts" />
            <StatCard value={summary.campaign.sondas} label="sondas executadas" />
            <StatCard value={dataFindings.length} label="achados no mapa de dados" />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            O acervo completo tem 543 arquivos. A maior parte é evidência bruta de resposta (
            <code className="font-mono text-xs">.headers</code> e <code className="font-mono text-xs">.body</code>),
            mantida em disco fora do versionamento e indexada aqui apenas por metadado. Os módulos desta interface
            são gerados a partir dos artefatos de análise, nunca da evidência bruta.
          </p>
        </SectionCard>
      </div>
    </>
  );
}
