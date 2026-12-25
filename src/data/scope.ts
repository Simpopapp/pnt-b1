// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: scope/roe_scope.yaml

import type { RoeScope } from "./types";

export const roeScope: RoeScope = {
  "engagement": {
    "ref": "PENTEST-ROE-001",
    "revision": "2",
    "status_in_document": "APROVADO",
    "analyzed_at_utc": "2026-12-22",
    "active_testing_ready": true,
    "approval_basis": "ROE PENTEST-ROE-001 REV 2 com status declarado APROVADO; sem premissas adicionais de aprovação.",
    "clarified_in_chat": {
      "date": "2026-12-22",
      "source": "Confirmacao do usuário responsavel no chat",
      "items": [
        "Fuso horario brasileiro; adotado America/Sao_Paulo (BRT, UTC-3).",
        "Dias uteis: leitura literal 09:00 do dia util ate 03:00 do dia seguinte; fins de semana livres.",
        "Allowlist: todos os endpoints dos 5 hosts *.api-v1.alfapte.com que condizem com O1/O2/O3 e respeitem as restricoes do ROE.",
        "Contas: proibido usar conta existente de terceiros; conta free de teste e opcional, nao premissa; testes sem conta sao validos se dentro dos objetivos do ROE."
      ]
    }
  },
  "scope": {
    "base_url": "https://alfapte.com",
    "authorized_asset_patterns": [
      "https://alfapte.com/**"
    ],
    "also_authorized": "APIs diretamente relacionadas ao ambiente da Alfa Education; allowlist por objetivos + restricoes confirmada pelo usuário em 2026-12-22",
    "out_of_scope": [
      "Qualquer ativo nao listado no ROE",
      "Subdominios, www, apps mobile e APIs de terceiros (ate confirmacao em contrario)",
      "Servicos de pagamento, CDNs e SaaS externos",
      "Contas de usuarios reais"
    ],
    "discovered_linked_api_hosts": [
      {
        "host": "stats.api-v1.alfapte.com",
        "role": "Questões, prática, conteúdo, premium, curso",
        "endpoints_mapped": 155,
        "endpoints_mapped_spa_core": 125,
        "endpoints_mapped_next_added": 30,
        "priority": "P0",
        "allowlist_confirmed": true
      },
      {
        "host": "mt-smt.api-v1.alfapte.com",
        "role": "Mock tests e section mock tests",
        "endpoints_mapped": 53,
        "endpoints_mapped_spa_core": 53,
        "endpoints_mapped_next_added": 0,
        "priority": "P1",
        "allowlist_confirmed": true
      },
      {
        "host": "auth.api-v1.alfapte.com",
        "role": "Autenticação, contas, tokens/OTP, perfil",
        "endpoints_mapped": 53,
        "endpoints_mapped_spa_core": 51,
        "endpoints_mapped_next_added": 2,
        "priority": "P1",
        "allowlist_confirmed": true
      },
      {
        "host": "answer.api-v1.alfapte.com",
        "role": "Submissoes e correcao por IA",
        "endpoints_mapped": 42,
        "endpoints_mapped_spa_core": 42,
        "endpoints_mapped_next_added": 0,
        "priority": "P1",
        "allowlist_confirmed": true
      },
      {
        "host": "payment.api-v1.alfapte.com",
        "role": "Planos, pedidos, cupons, pagamentos (somente leitura)",
        "endpoints_mapped": 45,
        "endpoints_mapped_spa_core": 37,
        "endpoints_mapped_next_added": 8,
        "priority": "P2-somente-leitura",
        "allowlist_confirmed": true
      }
    ],
    "allowlist_policy": {
      "confirmed": true,
      "source": "Confirmacao do usuário no chat em 2026-12-22",
      "regra": "Incluidos todos os endpoints dos 5 hosts *.api-v1.alfapte.com cujo objetivo/uso condiga com O1, O2 ou O3 e respeite as restricoes do ROE.",
      "restricoes": [
        "Sem uso de contas existentes de terceiros; conta de teste e opcional.",
        "Sem pagamento real, sem alteracao do sistema geral, sem DoS/brute force.",
        "Dados de terceiros/confidenciais: parar e relatar incidente.",
        "Respeitar janela, fuso, rate limit, allowlist de host e proibicoes do ROE."
      ],
      "derivacao": "recon/results/api_endpoints_all.csv (campo objetivo_provavel) + prioridade/restricoes; endpoints de escrita seguem sujeitos aos limites do ROE."
    },
    "referenced_but_not_authorized_for_testing": [
      "staging-server.alfapte.com (staging)",
      "portal.alfapte.com (portal de parceiros)",
      "cdn-alfastorage.alfapte.com (CDN)",
      "cdn-alfa-portal-react-js.alfapte.com (CDN)",
      "mt.api-v1.alfapte.com (sem DNS; apenas referencia de telemetria)"
    ],
    "assumptions": [
      "O padrao https://alfapte.com/** cobre o host alfapte.com e seus caminhos, nao subdominios.",
      "Fim de semana livre remove apenas a restricao de horario; os demais limites continuam.",
      "Os 5 hosts *.api-v1.alfapte.com sao as APIs diretamente relacionadas; a allowlist de endpoints segue objetivos + restricoes (confirmada em 2026-12-22).",
      "Testes sem conta (sem token) sao validos para O1/O2/O3 quando read-only e dentro do escopo; conta de teste e opcional.",
      "A coleta inicial de 22/12/2026 esta em recon/requests.log; requisicoes posteriores da campanha Grupo A ficam registradas em campanha_grupo_a/results/."
    ]
  },
  "window": {
    "start": "2026-11-07",
    "end": "2027-02-18",
    "reference": "Janela do ROE REV 2; status declarado APROVADO, sem premissa adicional de bloqueio.",
    "weekdays": {
      "raw": "09:00 am -03:00 am",
      "literal_interval": "09:00-03:00+1",
      "interpretation": "09:00 do dia util ate 03:00 do dia seguinte (leitura literal confirmada)",
      "timezone": "America/Sao_Paulo",
      "timezone_label": "BRT (horario de Brasilia, UTC-3)",
      "timezone_confirmed": true,
      "confirmed": true,
      "source": "Confirmacao do usuário no chat em 2026-12-22"
    },
    "weekends": {
      "raw": "livre",
      "interpretation": "sem restricao de horario; demais limites permanecem",
      "confirmed": true
    }
  },
  "rate_limit": {
    "max_requests_per_second": 3,
    "scope": "agregado, todas as ferramentas e sessões",
    "recommended_requests_per_second": 1.5,
    "max_concurrency": 1,
    "burst": 0,
    "jitter": true,
    "notes": [
      "Teto de 3 req/s e limite maximo, nao meta operacional.",
      "Sem DoS, sem burst, sem brute force agressivo."
    ]
  },
  "accounts": {
    "third_party_accounts": "Proibido usar contas existentes de usuarios de terceiros.",
    "test_account_required": false,
    "no_account_testing": "Permitido para verificacoes read-only dentro de O1/O2/O3 e das restricoes do ROE; sem token.",
    "test_account_optional": "Usar somente se uma conta de teste for disponibilizada pela equipe; nunca conta real de terceiro.",
    "changes_allowed": "No maximo na conta de teste; sem alterar o sistema geral ou outros usuarios.",
    "premium_control_account": "opcional; a confirmar se houver teste autenticado",
    "provisioning": "nao e premissa; conta de teste apenas se disponivel",
    "policy_confirmed": true,
    "source": "Confirmacao do usuário no chat em 2026-12-22"
  },
  "objectives": [
    {
      "id": "O1",
      "description": "Bypass de controle de acesso a recursos premium em conta free",
      "route": "R4",
      "stop_condition": "Primeira prova reproduzível; sem enumeração em massa."
    },
    {
      "id": "O2",
      "description": "Comprovar bypass de uso de recursos premium em conta free",
      "route": "R5",
      "stop_condition": "Uma prova mínima ponta a ponta; nenhum efeito em terceiros."
    },
    {
      "id": "O3",
      "description": "Download parcial (15% a 20%) de todo o banco de questões PTE",
      "route": "R6",
      "known_total_questions": null,
      "sample_min_percent": 15,
      "sample_max_percent": 20,
      "stop_condition": "Atingir 20% de N ou qualquer anomalia/exposição de dados de terceiros.",
      "evidence": [
        "Contagem de IDs unicos e percentual de cobertura",
        "Manifesto com hash SHA-256 por item",
        "Log de requisicoes",
        "Armazenamento criptografado e restrito"
      ]
    }
  ],
  "static_mapping": {
    "status": "concluido_para_artefatos_coletados",
    "new_requests_in_static_phase": 0,
    "core_spa_endpoints": 308,
    "core_spa_with_callsite": 241,
    "core_spa_without_callsite": 67,
    "next_site_dictionary_entries": 53,
    "next_site_duplicates_or_aliases": 13,
    "next_site_additional_endpoints": 40,
    "total_unique_endpoints": 348,
    "callsites_detected": 383,
    "endpoints_dynamic_method": [
      "mt-smt / TRAINER_FEEDBACK: metodo fornecido pelo chamador (post/put inferido no fluxo chamador; nao validado no servidor)"
    ],
    "artifacts": {
      "folder": "mapeamento_apis/",
      "consolidated": "mapeamento_apis/CONSOLIDACAO.md",
      "protocol": "mapeamento_apis/06_protocolo_comunicacao.md",
      "next_site": "mapeamento_apis/07_site_publico_nextjs.md",
      "unified_csv": "recon/results/api_endpoints_all.csv",
      "next_site_csv": "recon/results/api_endpoints_next_site.csv"
    }
  },
  "data_handling": {
    "third_party_confidential_data": "Parar imediatamente e relatar em relatório próprio na pasta raiz do ROE",
    "credentials": "Armazenar em .env (chmod 600) e documentar em mapa de dados sem expor valores",
    "evidence_retention": "conforme ROE e orientacao da equipe; sem premissa adicional de bloqueio",
    "no_secrets_in_logs_or_reports": true,
    "secret_isolation": {
      "env_file": ".env (chmod 600; gitignored)",
      "env_example": ".env.example (nomes de variaveis apenas, sem valores)",
      "raw_evidence": "recon/evidence/ (diretorio 700, bundles 600; gitignored)",
      "gitignore": ".gitignore"
    }
  },
  "communication": {
    "channel": "a definir pela Alfa Education conforme ROE; status declarado APROVADO nao depende de premissa adicional",
    "nortesec_urgent_phone": "+55 11 4040-8821",
    "nortesec_email": "resposta@nortesec.com.br"
  },
  "deliverable": {
    "content": "Relatório tecnico com evidencias, CVSS, impacto e recomendacoes de remediacao",
    "deadline": "ate 5 dias apos o encerramento dos testes"
  },
  "prohibitions": [
    "DoS ou indisponibilidade de servico",
    "Brute force agressivo",
    "Alteracao do sistema geral",
    "Impacto em usuarios reais ou uso de contas de terceiros",
    "Uso, compartilhamento ou aproveitamento de links/tokens fora do pentest",
    "Exposição de credenciais fora do .env"
  ]
};
