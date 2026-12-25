import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, FileCheck2, LockKeyhole } from "lucide-react";

import { Callout } from "@/components/console/callout";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";
import { StatusPill } from "@/components/console/status-pill";
import { campaign } from "@/data/campaign";
import { baselineRequirements, demonstrationCandidates, demonstrationInventory, demonstrationSource, getDemonstrationEvidence } from "@/data/demonstration";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/demonstracao")({
  head: () => ({
    meta: [
      { title: "Demonstração de evidências · PENTEST-ROE-001" },
      { name: "description", content: "Triagem de candidatos, critérios de prova e logs reais da campanha. Sessão autenticada pendente, sem simulação de acesso premium." },
      { property: "og:title", content: "Demonstração de evidências · PENTEST-ROE-001" },
      { property: "og:description", content: "A2 e A4 priorizados por marcador pago explícito; evidência histórica de acesso negado, não bypass comprovado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Demonstracao,
});

function Demonstracao() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [selectedId, setSelectedId] = useState("A2");
  const selected = demonstrationCandidates.find((candidate) => candidate.id === selectedId);
  if (!selected) return null;
  const { probe, plan } = getDemonstrationEvidence(selected);
  const control = campaign.semConta.sondas.find((item) => item.tipo === "controle_publico");

  return (
    <>
      <PageHeader kicker="Projeto 2 · evidência, não simulação" title="Demonstração de evidências"
        description="Prioridade de investigação não é comprovação. Aqui você compara os candidatos, vê o que falta para uma prova limpa e confere os registros reais abaixo da sessão." />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Superfície preservada", value: demonstrationInventory.total, detail: "endpoints no inventário completo" },
          { label: "Recorte Grupo A", value: demonstrationInventory.groupA, detail: "candidatos de acesso a conteúdo" },
          { label: "Sessão autenticada", value: demonstrationInventory.authenticatedRequests, detail: "requisições executadas · pendente" },
        ].map((stat) => (
          <div key={stat.label} className="border border-border bg-card/50 p-4">
            <p className="font-mono text-xs text-muted-foreground">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-foreground">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p>
          </div>
        ))}
      </div>

      <Callout tone="warn" title="Ainda não há demonstração autenticada de bypass">
        <p>O acervo contém respostas reais sem conta, mas não contém baseline free nem uma sessão autenticada executada. Não há vídeo, download ou uso premium comprovado para reproduzir. Uma senha de conta não substitui os tokens exigidos pelo plano GET.</p>
      </Callout>

      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
        <SectionCard title="Prioridade dos candidatos" meta="A2/A4: marcador pago explícito; A1/A3: entitlement próprio">
          <div className="space-y-2" role="group" aria-label="Selecionar candidato">
            {demonstrationCandidates.map((candidate, index) => (
              <button key={candidate.id} type="button" disabled={!ready} aria-pressed={candidate.id === selectedId}
                onClick={() => setSelectedId(candidate.id)}
                className={cn("w-full border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  candidate.id === selectedId ? "border-primary/60 bg-primary/10" : "border-border bg-background/40 hover:bg-accent/50")}>
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-primary">{index + 1} · {candidate.id}</span>
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                </span>
                <span className="mt-2 block font-display text-base font-semibold text-foreground">{candidate.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{candidate.marker === "paid" ? "Marcador pago explícito" : "Exige excluir entitlement e conteúdo público"}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">O recorte não descarta o restante da superfície. Escrita, pagamentos, operações administrativas e outros hosts não entram nesta campanha GET.</p>
          <Link to="/superficie" className="mt-3 inline-flex items-center gap-2 text-sm text-primary underline underline-offset-4">Ver todos os endpoints <ArrowRight aria-hidden className="size-3" /></Link>
        </SectionCard>

        <div className="min-w-0 space-y-4" aria-live="polite">
          <SectionCard title={`${selected.id} · ${selected.title}`} meta={plan ? `${plan.metodo} ${plan.path}` : "Plano indisponível"}>
            <p className="text-sm leading-relaxed text-foreground">{selected.value}</p>
            <div className="mt-4 border-l-2 border-signal-ok/60 pl-3">
              <p className="font-mono text-xs text-signal-ok">O que tornaria o acesso significativo</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{selected.requirement}</p>
            </div>
            <div className="mt-4 border-l-2 border-signal-warn/60 pl-3">
              <p className="font-mono text-xs text-signal-warn">O que impede confundir com uso gratuito</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{selected.counterEvidence}</p>
            </div>
            <p className="mt-4 break-words font-mono text-[11px] text-muted-foreground">Base estática: {selected.source}</p>
          </SectionCard>

          <SectionCard title="Sessão de uso do recurso" meta="Modo autenticado · não executado"
            action={<StatusPill tone="warn">Aguarda evidência real</StatusPill>}>
            <div className="flex items-start gap-3 border border-dashed border-border bg-background/40 p-4">
              <LockKeyhole aria-hidden className="mt-0.5 size-5 shrink-0 text-signal-warn" />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-foreground">Nenhum acesso premium foi demonstrado</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A sessão de teste precisa dos tokens de autorização e de acesso, confirmação de execução e baseline B1–B3 observado. Não há player simulado nem resultado presumido.</p>
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {baselineRequirements.map((baseline) => (
                <li key={baseline.id} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <p className="break-words font-mono text-xs text-foreground">{baseline.id} · GET {baseline.path}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{baseline.requirement}</p>
                  <p className="mt-1 font-mono text-[11px] text-signal-warn">Não observado no acervo</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">O1: acesso não comprovado. O2: uso efetivo não comprovado; uma listagem não demonstra consumo do benefício.</p>
          </SectionCard>
        </div>
      </div>

      <div className="mt-6">
        <SectionCard title="Logs reais abaixo da sessão" meta="Registro histórico · sem conta · 22/12/2026"
          action={<StatusPill tone="neutral">Não é uma nova execução</StatusPill>}>
          {probe ? (
            <div data-testid="selected-evidence" className="border border-border bg-background/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="break-all font-mono text-xs text-primary">{probe.id} · {probe.metodo} {probe.path}</p>
                <StatusPill tone="danger">HTTP {probe.status} · acesso negado</StatusPill>
              </div>
              <p className="mt-3 text-sm text-foreground">{probe.mensagemSegura ?? "Sem mensagem registrada"}. A negação de acesso é controle negativo, não evidência de bypass.</p>
              <dl className="mt-4 grid gap-4 text-xs sm:grid-cols-2">
                {[
                  ["Host", probe.host], ["Horário UTC", probe.tsUtc], ["Horário BRT", probe.tsBrt],
                  ["Resposta", `${probe.bytes} bytes · ${probe.duracaoMs} ms`],
                  ["Classificação registrada", probe.classificacao], ["Parâmetros", JSON.stringify(probe.params)],
                ].map(([label, value]) => (
                  <div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="mt-1 break-all font-mono text-foreground">{value}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-muted-foreground">SHA-256 da resposta registrada</p>
              <code className="mt-1 block break-all font-mono text-xs text-foreground">{probe.sha256}</code>
            </div>
          ) : <p className="text-sm text-signal-warn">Não há log real para este candidato. Nenhum resultado foi criado.</p>}
          {control ? (
            <div className="mt-3 flex items-start gap-3 border border-border p-4">
              <FileCheck2 aria-hidden className="size-4 shrink-0 text-signal-info" />
              <div className="min-w-0"><p className="break-all font-mono text-xs text-foreground">Controle público · HTTP {control.status} · {control.path}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Coleção com {control.estrutura.dataLen ?? "quantidade não informada"} itens. Valida a rota e os cabeçalhos, não o acesso premium.</p></div>
            </div>
          ) : null}
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Execução histórica: {demonstrationInventory.historicalRequests} requisições, {demonstrationInventory.deniedRequests} negações e {demonstrationInventory.publicControls} controle público. Tokens e cookies não foram usados.</p>
          <div className="mt-4 border-t border-border pt-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
            <p className="break-all">Resultado: {demonstrationSource.execution}</p>
            <p className="break-all">Log: {demonstrationSource.log}</p>
            <p className="break-all">Critérios: {demonstrationSource.criteria}</p>
          </div>
          <Link to="/campanha" className="mt-4 inline-block text-sm text-primary underline underline-offset-4">Conferir toda a campanha</Link>
        </SectionCard>
      </div>
    </>
  );
}