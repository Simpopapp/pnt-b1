import { createFileRoute } from "@tanstack/react-router";

import { Callout } from "@/components/console/callout";
import { DataTable } from "@/components/console/data-table";
import { FlowStep } from "@/components/console/flow-step";
import { PageHeader } from "@/components/console/page-header";
import { SectionCard } from "@/components/console/section-card";

export const Route = createFileRoute("/protocolo")({
  head: () => ({
    meta: [
      { title: "Protocolo de comunicação · PENTEST-ROE-001" },
      {
        name: "description",
        content:
          "Como o cliente da Alfa Education se comunica com as APIs: wrapper Axios, headers obrigatórios, armazenamento de tokens, refresh em 401, captcha em 429, SSE e uploads pré-assinados.",
      },
      { property: "og:title", content: "Protocolo de comunicação · PENTEST-ROE-001" },
      {
        property: "og:description",
        content:
          "Anatomia do wrapper de requisição, interceptors, tokens e fluxos fora do wrapper, observada estaticamente nos bundles públicos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Protocolo,
});

const armazenamento = [
  { chave: "@token", local: "localStorage", uso: "Authorization; vem de `token` na resposta de login" },
  { chave: "@userAccessToken", local: "localStorage", uso: "header `access-token`; vem de `accessToken`" },
  { chave: "@userRefreshToken", local: "localStorage", uso: "corpo do refresh token" },
  { chave: "@userData", local: "localStorage", uso: "dados do usuário" },
  { chave: "@uuid", local: "localStorage", uso: "header `x-req-iden-key`" },
  { chave: "@trainer_token", local: "sessionStorage", uso: "Authorization alternativo e `x-trainer-auth-token`" },
  { chave: "@rememberData / @googleAccount / @theme", local: "localStorage", uso: "preferências e estado de UI" },
  { chave: "@last-saved-mt / @bannerClosed-*", local: "sessionStorage", uso: "estado de UI e mock" },
];

function Protocolo() {
  return (
    <>
      <PageHeader
        kicker="Análise estática dos bundles públicos"
        title="Protocolo de comunicação"
        description="A estrutura de conversa entre o cliente e as 5 APIs, reconstruída a partir do código público já coletado. Nenhuma requisição nova foi feita para produzi-la."
      />

      <SectionCard title="Ciclo de uma requisição no app SPA" meta="wrapper `vy` sobre uma instância Axios única">
        <ol className="list-none">
          <FlowStep index={1} title="Guard anti-inspeção">
            <code className="font-mono text-xs">await iy()</code> é executado antes da requisição, exceto para{" "}
            <code className="font-mono text-xs">userDetail</code>, <code className="font-mono text-xs">timeZone</code>{" "}
            e <code className="font-mono text-xs">uiPrefs</code>. Pode atrasar ou bloquear chamadas — por isso a
            automação autorizada deve usar cliente HTTP direto, não o navegador.
          </FlowStep>
          <FlowStep index={2} title="URL compartilhada admin/partner">
            Se o pathname casa com <code className="font-mono text-xs">/mock_test/.*/(admin|partner)/</code>, a
            requisição sai sem <code className="font-mono text-xs">Authorization</code> e sem{" "}
            <code className="font-mono text-xs">access-token</code>.
          </FlowStep>
          <FlowStep index={3} title="Montagem de headers">
            <code className="font-mono text-xs">platform: web</code> sempre. Depois{" "}
            <code className="font-mono text-xs">Authorization</code>,{" "}
            <code className="font-mono text-xs">access-token</code>,{" "}
            <code className="font-mono text-xs">x-trainer-auth-token</code> e{" "}
            <code className="font-mono text-xs">x-req-iden-key</code> quando existem. Headers já presentes não são
            sobrescritos.
          </FlowStep>
          <FlowStep index={4} title="Envio pelo wrapper">
            <code className="font-mono text-xs">
              vy(method, payload, url, headers, isMultipart, onUploadProgress, timeout)
            </code>
            . <code className="font-mono text-xs">GET</code> envia payload como query params;{" "}
            <code className="font-mono text-xs">POST</code> com <code className="font-mono text-xs">isMultipart</code>{" "}
            vira <code className="font-mono text-xs">FormData</code>; os demais enviam JSON. O retorno é{" "}
            <code className="font-mono text-xs">response.data</code>.
          </FlowStep>
          <FlowStep index={5} title="Resposta 2xx">
            Zera o contador de refresh e a flag de logout; o envelope é{" "}
            <code className="font-mono text-xs">{"{ isError, message, data }"}</code>.
          </FlowStep>
          <FlowStep index={6} title="Resposta 401 → refresh single-flight">
            Remove <code className="font-mono text-xs">Authorization</code>; se já há refresh em andamento,
            enfileira. Sem refresh token, ou após 3 tentativas, ou em falha, executa logout global. Senão chama{" "}
            <code className="font-mono text-xs">POST /auth/refresh-token</code> via{" "}
            <code className="font-mono text-xs">fetch</code> cru e reenvia a requisição original.
          </FlowStep>
          <FlowStep index={7} title="Resposta 429">
            Com <code className="font-mono text-xs">data.captcha</code>, rejeita{" "}
            <code className="font-mono text-xs">{"{ isCaptcha: true, data }"}</code> e a UI mostra captcha. Sem
            captcha, dispara logout.
          </FlowStep>
          <FlowStep index={8} title="Outros erros">
            Rejeita <code className="font-mono text-xs">response.data.message</code> quando existe;{" "}
            <code className="font-mono text-xs">ECONNABORTED</code> vira mensagem de timeout. Não há retry
            automático para 4xx além do fluxo de 401.
          </FlowStep>
        </ol>
      </SectionCard>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <SectionCard title="Armazenamento de tokens e preferências" meta="chaves observadas nos bundles">
          <DataTable
            columns={[
              {
                key: "chave",
                header: "chave",
                cell: (r) => <span className="font-mono text-xs text-foreground">{r.chave}</span>,
              },
              { key: "local", header: "armazenamento", cell: (r) => <span className="font-mono text-xs">{r.local}</span> },
              { key: "uso", header: "uso", cell: (r) => <span className="text-xs">{r.uso}</span> },
            ]}
            rows={armazenamento}
            rowKey={(r) => r.chave}
          />
        </SectionCard>

        <SectionCard title="Fluxos fora do wrapper" meta="SSE, uploads e o site Next.js">
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">SSE</strong> —{" "}
              <code className="font-mono text-xs">GET /sse/stream</code> por <code className="font-mono text-xs">fetch</code>{" "}
              com <code className="font-mono text-xs">Accept: text/event-stream</code>; reconexão exponencial de 1 s
              a 30 s; <code className="font-mono text-xs">401</code> reconecta,{" "}
              <code className="font-mono text-xs">403</code> encerra.
            </li>
            <li>
              <strong className="text-foreground">Uploads</strong> — a API gera uma URL pré-assinada e o cliente sobe
              direto para storage externo, fora do host da API. Só a geração de URL pertence ao escopo mapeado.
            </li>
            <li>
              <strong className="text-foreground">Site Next.js</strong> — wrapper próprio com{" "}
              <code className="font-mono text-xs">platform: web</code>, cache GET de 60 s,{" "}
              <code className="font-mono text-xs">withCredentials</code> só em{" "}
              <code className="font-mono text-xs">register</code>/<code className="font-mono text-xs">googleLogin</code>/
              <code className="font-mono text-xs">appleLogin</code> e <strong>sem refresh automático</strong> em 401.
            </li>
          </ul>
        </SectionCard>
      </div>

      <Callout tone="info" title="Comportamento não autenticado já verificado" className="mt-4">
        <ul className="list-disc space-y-1 pl-4">
          <li>
            <code className="font-mono text-xs">platform: web</code> é obrigatório: sem ele, as APIs respondem{" "}
            <code className="font-mono text-xs">400 {"{ isError: true, message: \"Platform type is required\" }"}</code>.
          </li>
          <li>
            Endpoints protegidos sem token respondem{" "}
            <code className="font-mono text-xs">401 {"{ isError: true, message: \"No token supplied\" }"}</code>.
          </li>
          <li>
            <code className="font-mono text-xs">GET /home/offer-banners/list</code> responde{" "}
            <code className="font-mono text-xs">200</code> com <code className="font-mono text-xs">data: []</code> —
            é público.
          </li>
          <li>A raiz dos serviços responde <code className="font-mono text-xs">404</code> JSON.</li>
        </ul>
      </Callout>

      <Callout tone="warn" title="Implicações para a fase ativa" className="mt-4">
        <ul className="list-disc space-y-1 pl-4">
          <li>Preferir cliente HTTP direto, sem navegador, para não acionar o guard anti-inspeção.</li>
          <li>Não seguir redirecionamentos nem uploads para hosts fora da allowlist.</li>
          <li>
            <code className="font-mono text-xs">429</code> com captcha é sinal de defesa: não contornar, reduzir taxa
            ou abortar.
          </li>
          <li>Não automatizar refresh com múltiplas sessões; o cliente já usa single-flight e limite de 3.</li>
          <li>Validar em tráfego autorizado os métodos dinâmicos e os 67 endpoints sem callsite.</li>
        </ul>
      </Callout>
    </>
  );
}
