// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: recon/results/api_hosts.csv

import type { Host } from "./types";

export const hosts: Host[] = [
  {"host":"auth.api-v1.alfapte.com","baseUrl":"https://auth.api-v1.alfapte.com","variavelJs":"BASE_URL_AUTH","papel":"Autenticação, contas, tokens/OTP, perfil","prioridade":"P1","situacaoEscopo":"API vinculada - confirmar allowlist formal","ipDns":"52.63.69.58; 54.252.73.88","autorizado":true},
  {"host":"stats.api-v1.alfapte.com","baseUrl":"https://stats.api-v1.alfapte.com","variavelJs":"BASE_URL_STATS / BASE_URL","papel":"Questões, prática, conteúdo, premium, curso","prioridade":"P0","situacaoEscopo":"API vinculada - confirmar allowlist formal","ipDns":"52.63.69.58; 54.252.73.88","autorizado":true},
  {"host":"answer.api-v1.alfapte.com","baseUrl":"https://answer.api-v1.alfapte.com","variavelJs":"BASE_URL_ANSWER","papel":"Submissoes e correcao por IA","prioridade":"P1","situacaoEscopo":"API vinculada - confirmar allowlist formal","ipDns":"52.63.69.58; 54.252.73.88","autorizado":true},
  {"host":"mt-smt.api-v1.alfapte.com","baseUrl":"https://mt-smt.api-v1.alfapte.com","variavelJs":"BASE_URL_MT","papel":"Mock tests e section mock tests","prioridade":"P1","situacaoEscopo":"API vinculada - confirmar allowlist formal","ipDns":"52.63.69.58; 54.252.73.88","autorizado":true},
  {"host":"payment.api-v1.alfapte.com","baseUrl":"https://payment.api-v1.alfapte.com","variavelJs":"BASE_URL_PAYMENT","papel":"Planos, pedidos, cupons, pagamentos","prioridade":"P2 somente leitura","situacaoEscopo":"API vinculada - confirmar allowlist formal; nao executar pagamentos","ipDns":"52.63.69.58; 54.252.73.88","autorizado":true},
  {"host":"mt.api-v1.alfapte.com","baseUrl":"https://mt.api-v1.alfapte.com","variavelJs":"(Sentry tracePropagationTargets)","papel":"Referenciado apenas em telemetria; sem endpoints no bundle","prioridade":"-","situacaoEscopo":"Sem resolucao DNS no momento; nao testar","ipDns":"-","autorizado":false},
  {"host":"portal.alfapte.com","baseUrl":"https://portal.alfapte.com","variavelJs":"PARTNER_URL","papel":"Portal de parceiros referenciado no bundle","prioridade":"-","situacaoEscopo":"Nao confirmado no escopo; nao testar","ipDns":"13.238.207.128","autorizado":false},
  {"host":"staging-server.alfapte.com","baseUrl":"https://staging-server.alfapte.com","variavelJs":"STAGING_SERVER","papel":"Ambiente de staging referenciado no bundle","prioridade":"-","situacaoEscopo":"Fora do escopo autorizado; nao testar","ipDns":"164.52.197.26","autorizado":false},
  {"host":"cdn-alfastorage.alfapte.com","baseUrl":"https://cdn-alfastorage.alfapte.com","variavelJs":"SITE_CDN","papel":"Armazenamento/CDN de assets","prioridade":"-","situacaoEscopo":"CDN estatico, nao e API; nao testar","ipDns":"104.26.10.204; 104.26.11.204; 172.67.68.47","autorizado":false},
  {"host":"cdn-alfa-portal-react-js.alfapte.com","baseUrl":"https://cdn-alfa-portal-react-js.alfapte.com","variavelJs":"(assets da home)","papel":"CDN de imagens/assets do portal","prioridade":"-","situacaoEscopo":"CDN estatico, nao e API; nao testar","ipDns":"104.26.10.204; 104.26.11.204; 172.67.68.47","autorizado":false}
];
