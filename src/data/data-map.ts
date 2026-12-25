// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: scope/mapa_dados.md

import type { DataFinding } from "./types";

export const dataFindings: DataFinding[] = [
  {"id":"D-001","tipo":"Possível segredo hardcoded (CRYPTO_SECRET_KEY)","origem":"Bundle público da aplicação /v1/assets/helpers-awLzrpPE.js (referenciado por /v1/login/ e /v1/register/)","sensivel":"Sim (a validar uso/validade)","armazenamento":".env → ROE001_CRYPTO_SECRET_KEY (chmod 600)","status":"Coletado em 22/12/2026; não utilizado","observacao":"Constante presente na configuração do cliente. Não repetir o valor em relatórios/logs. Recomenda-se rotação e validação de uso."},
  {"id":"D-002","tipo":"Identificadores públicos de cliente (Firebase API key, reCAPTCHA site key, Razorpay publishable key, Sentry DSN, OpenObserve client token)","origem":"Mesmo bundle público","sensivel":"Não tratados como segredo (configuração client-side)","armazenamento":"Registrados apenas como metadados","status":"Observado","observacao":"Verificar se OPENOBSERVE_CLIENT_TOKEN permite ingestão/abuso; não é credencial de acesso a dados."}
];
