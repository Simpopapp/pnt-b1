// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: campanha_grupo_a/results + campanha_grupo_a/gate

import type { Campaign } from "./types";

export const campaign: Campaign = {
  "semConta": {
    "campanha": "GRUPO-A-SEM-CONTA",
    "ref": "PENTEST-ROE-001",
    "executouRede": true,
    "tokensUsados": false,
    "cookiesUsados": false,
    "corposBrutosGravados": false,
    "cabecalhosEnviados": [
      "Accept",
      "Origin",
      "Referer",
      "User-Agent",
      "platform"
    ],
    "iniciadoEmUtc": "2026-12-22T04:01:26Z",
    "finalizadoEmUtc": "2026-12-22T04:01:40Z",
    "iniciadoEmBrt": "2026-12-22T01:01:26-03:00",
    "finalizadoEmBrt": "2026-12-22T01:01:40-03:00",
    "limites": {
      "allow_redirects": false,
      "intervalo_minimo_entre_fim_e_inicio_s": 1.2,
      "max_response_bytes": 5000000,
      "retentativas": 0,
      "timeout_s": 20
    },
    "janelaInicial": {
      "aberta": true,
      "agora_brt": "2026-12-22T01:01:25-03:00",
      "dia_semana_brt": "Tuesday",
      "fuso": "America/Sao_Paulo",
      "motivo": "continuacao_da_janela_do_dia_util_anterior",
      "regra": "fins de semana livres; dias uteis 09:00-03:00 do dia seguinte (leitura literal)"
    },
    "parada": {
      "motivo": "fim_do_plano_sem_indicio_forte"
    },
    "resumo": {
      "classificacoes": [
        "controle_publico_ok",
        "negado_sem_token"
      ],
      "requisicoes_realizadas": 11
    },
    "sondas": [
      {
        "ordem": 1,
        "id": "CTRL_offer_banners",
        "endpoint": "getOfferBanners",
        "path": "/home/offer-banners/list",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "controle",
        "tipo": "controle_publico",
        "params": {},
        "status": 200,
        "bytes": 66,
        "duracaoMs": 729,
        "sha256": "e9c03c0d9c91c080ea6265bb6bf1d8be4ef57407ebd75fd78a55383f2761c11c",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": null,
        "classificacao": "controle_publico_ok",
        "tsUtc": "2026-12-22T04:01:26Z",
        "tsBrt": "2026-12-22T01:01:26-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": 0,
          "dataType": "list",
          "isError": false,
          "tipoRaiz": "dict",
          "topKeys": [
            "data",
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 2,
        "id": "A1_strategy_own",
        "endpoint": "getStrategiesVideosOwn",
        "path": "/strategy-video/list/own",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_own",
        "params": {
          "language": 0,
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:28Z",
        "tsBrt": "2026-12-22T01:01:28-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 3,
        "id": "A2_course_lessons",
        "endpoint": "GET_COURSE_LESSONS",
        "path": "/course/lessons",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "licoes_curso",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 204,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:29Z",
        "tsBrt": "2026-12-22T01:01:29-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 4,
        "id": "A3_prediction_own",
        "endpoint": "getPredictionOwnList",
        "path": "/prediction/list/own",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_own",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 202,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:31Z",
        "tsBrt": "2026-12-22T01:01:31-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 5,
        "id": "A4_recorded_classes",
        "endpoint": "getRecordedClasses",
        "path": "/course/live-classes/recorded",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "aulas_gravadas",
        "params": {
          "fromDate": "2026-12-01",
          "pteMode": 1,
          "toDate": "2026-12-22"
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:32Z",
        "tsBrt": "2026-12-22T01:01:32-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 6,
        "id": "G1_grammar_own",
        "endpoint": "getGrammarOwnList",
        "path": "/grammer/list/own",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_own",
        "params": {},
        "status": 401,
        "bytes": 46,
        "duracaoMs": 204,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:33Z",
        "tsBrt": "2026-12-22T01:01:33-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 7,
        "id": "M1_material_own",
        "endpoint": "getMaterialOwn",
        "path": "/material/view/own",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_own",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:35Z",
        "tsBrt": "2026-12-22T01:01:35-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 8,
        "id": "P0_prediction_list",
        "endpoint": "getPredictionList",
        "path": "/prediction/list",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_nao_own",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:36Z",
        "tsBrt": "2026-12-22T01:01:36-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 9,
        "id": "G0_grammar_list",
        "endpoint": "getGrammarList",
        "path": "/grammer/list",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_nao_own",
        "params": {},
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:38Z",
        "tsBrt": "2026-12-22T01:01:38-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 10,
        "id": "M0_material_list",
        "endpoint": "getMaterial",
        "path": "/material/view",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "colecao_nao_own",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 203,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:39Z",
        "tsBrt": "2026-12-22T01:01:39-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      },
      {
        "ordem": 11,
        "id": "H0_home_study_plan",
        "endpoint": "study_plan",
        "path": "/home/study-plan",
        "metodo": "GET",
        "host": "stats.api-v1.alfapte.com",
        "objetivo": "O1",
        "tipo": "generico",
        "params": {
          "pteMode": 1
        },
        "status": 401,
        "bytes": 46,
        "duracaoMs": 204,
        "sha256": "a0f3cacab217ba1eb6604be5b1f6338e91c7ddcb1879377bc3b7c1e142063b5d",
        "contentType": "application/json",
        "jsonValido": true,
        "locationPresente": false,
        "truncado": false,
        "mensagemSegura": "No token supplied",
        "classificacao": "negado_sem_token",
        "tsUtc": "2026-12-22T04:01:40Z",
        "tsBrt": "2026-12-22T01:01:40-03:00",
        "estrutura": {
          "dataKeys": [],
          "dataLen": null,
          "dataType": null,
          "isError": true,
          "tipoRaiz": "dict",
          "topKeys": [
            "isError",
            "message"
          ]
        }
      }
    ]
  },
  "autenticado": {
    "campanha": "GRUPO-A-CONTEUDO-PREMIUM",
    "geradoEmUtc": "2026-12-22T04:35:24Z",
    "nota": "Plano local. Nenhuma requisicao HTTP foi feita. Modo active exige gate pronto e confirmacao explicita.",
    "executado": false,
    "motivoNaoExecutado": "Não executado: não há tokens de conta de teste no ambiente. A conta de teste é opcional; o gate está aprovado e o plano de 7 GETs está pronto.",
    "parametros": {
      "data_referencia_utc": "2026-12-22",
      "prediction_category_id": null,
      "pte_mode": 1
    },
    "plano": [
      {
        "ordem": 1,
        "id": "B1_premium",
        "endpoint": "premiumInfo",
        "path": "/user/premium",
        "url": "https://stats.api-v1.alfapte.com/user/premium",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "baseline",
        "objetivo": null,
        "finalidade": "Confirmar isUserPremium=false e premiumType ausente/insuficiente.",
        "params": {},
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 2,
        "id": "B2_planos_comprados",
        "endpoint": "upcomingPlanInfo",
        "path": "/user/purchased-plans",
        "url": "https://stats.api-v1.alfapte.com/user/purchased-plans",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "baseline",
        "objetivo": null,
        "finalidade": "Confirmar ausencia de plano/curso pago vigente (hasUpcomingCoursePlan=false).",
        "params": {},
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 3,
        "id": "B3_user_settings",
        "endpoint": "userSettings",
        "path": "/user/settings",
        "url": "https://stats.api-v1.alfapte.com/user/settings",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "baseline",
        "objetivo": null,
        "finalidade": "Baseline de permissoes: predictions_own, templates_own, strategy_videos_own, hasUpcomingCoursePlan e afins.",
        "params": {},
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 4,
        "id": "A1_strategy_own",
        "endpoint": "getStrategiesVideosOwn",
        "path": "/strategy-video/list/own",
        "url": "https://stats.api-v1.alfapte.com/strategy-video/list/own?pteMode=1&language=0",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "candidato",
        "objetivo": "O1",
        "finalidade": "",
        "params": {
          "language": 0,
          "pteMode": 1
        },
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 5,
        "id": "A2_course_lessons",
        "endpoint": "GET_COURSE_LESSONS",
        "path": "/course/lessons",
        "url": "https://stats.api-v1.alfapte.com/course/lessons?pteMode=1",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "candidato",
        "objetivo": "O1",
        "finalidade": "",
        "params": {
          "pteMode": 1
        },
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 6,
        "id": "A3_prediction_own",
        "endpoint": "getPredictionOwnList",
        "path": "/prediction/list/own",
        "url": "https://stats.api-v1.alfapte.com/prediction/list/own?pteMode=1",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "candidato",
        "objetivo": "O1",
        "finalidade": "",
        "params": {
          "pteMode": 1
        },
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      },
      {
        "ordem": 7,
        "id": "A4_recorded_classes",
        "endpoint": "getRecordedClasses",
        "path": "/course/live-classes/recorded",
        "url": "https://stats.api-v1.alfapte.com/course/live-classes/recorded?pteMode=1&fromDate=2026-12-01&toDate=2026-12-22",
        "host": "stats.api-v1.alfapte.com",
        "metodo": "GET",
        "grupo": "candidato",
        "objetivo": "O1",
        "finalidade": "",
        "params": {
          "fromDate": "2026-12-01",
          "pteMode": 1,
          "toDate": "2026-12-22"
        },
        "cabecalhosPrevistos": [
          "Accept",
          "Origin",
          "Referer",
          "User-Agent",
          "platform",
          "Authorization",
          "access-token",
          "x-req-iden-key (opcional)"
        ]
      }
    ]
  },
  "gates": [
    {
      "id": "SEM-CONTA-READ-ONLY",
      "modo": "sem_conta",
      "activeTestingReady": true,
      "checks": [
        {
          "nome": "allowlist_por_objetivos_e_restricoes",
          "ok": true,
          "evidencia": "Chat do usuário responsável em 2026-12-22: allowlist são todos os endpoints dos 5 hosts *.api-v1.alfapte.com que condizem com os objetivos do ROE e respeitem suas restrições."
        },
        {
          "nome": "janela_horario_e_fuso_confirmados",
          "ok": true,
          "evidencia": "Chat do usuário responsável em 2026-12-22: fuso brasileiro (America/Sao_Paulo, BRT/UTC-3); dias úteis 09:00–03:00 do dia seguinte (leitura literal); fins de semana livres."
        },
        {
          "nome": "politica_de_contas_sem_conta",
          "ok": true,
          "evidencia": "Chat do usuário responsável em 2026-12-22: conta free não é premissa; proibido usar conta existente de terceiros; conta de teste é opcional; testes sem conta são válidos se read-only e dentro de O1/O2/O3."
        },
        {
          "nome": "somente_get_sem_escrita",
          "ok": true,
          "evidencia": "ROE REV 2 + campanha: somente GET; sem escrita, pagamento, cupom, booking ou upload."
        },
        {
          "nome": "rate_limit_e_parada",
          "ok": true,
          "evidencia": "Campanha: intervalo mínimo 1,2 s, concorrência 1, sem retry, sem redirect, timeout 20 s, máximo 5 MB; parada em anomalia."
        },
        {
          "nome": "sem_tokens_ou_segredos",
          "ok": true,
          "evidencia": "Harness não lê .env, não envia Authorization/cookies e não usa D-001; nenhum valor secreto é gravado."
        }
      ],
      "registro": "O usuário esclareceu no chat (2026-12-22) fuso, janela, allowlist e política de contas. O ROE REV 2 tem status declarado APROVADO; não há premissas adicionais de aprovação. A execução sem conta, somente GET, com taxa reduzida e dentro da janela BRT está autorizada.",
      "pendenciasFormais": [
        "calendario_confirmado",
        "canal_incidentes_definido",
        "interpretacao_silencioso_confirmada",
        "roe_assinado_autoridade_validada"
      ]
    },
    {
      "id": "GATE-AUTENTICADO-GRUPO-A",
      "modo": "autenticado",
      "activeTestingReady": true,
      "checks": [
        {
          "nome": "status_roe_aprovado",
          "ok": true,
          "evidencia": "ROE PENTEST-ROE-001 REV 2, status declarado APROVADO; sem premissas adicionais de aprovação."
        },
        {
          "nome": "allowlist_confirmada",
          "ok": true,
          "evidencia": "Chat do usuário responsavel em 2026-12-22: allowlist = todos os endpoints dos 5 hosts *.api-v1.alfapte.com que condizem com O1/O2/O3 e respeitem as restricoes do ROE."
        },
        {
          "nome": "janela_horario_fuso_confirmados",
          "ok": true,
          "evidencia": "Chat do usuário responsavel em 2026-12-22: fuso America/Sao_Paulo (BRT/UTC-3); dias uteis 09:00-03:00 do dia seguinte (leitura literal); fins de semana livres."
        },
        {
          "nome": "somente_get_sem_escrita",
          "ok": true,
          "evidencia": "ROE + campanha: somente GET; sem escrita, pagamento, cupom, booking ou upload."
        },
        {
          "nome": "rate_limit_e_parada",
          "ok": true,
          "evidencia": "Campanha: intervalo mínimo de 1,2 s, concorrência 1, sem retry, sem redirect, timeout 20 s, maximo 5 MB; parada em anomalia."
        },
        {
          "nome": "sem_tokens_ou_segredos_em_logs",
          "ok": true,
          "evidencia": "Harness autenticado le tokens apenas do ambiente, nao le .env, nao grava tokens/corpos brutos e nao usa D-001."
        }
      ],
      "registro": "conta_teste: Opcional. O modo autenticado exige tokens de teste fornecidos no ambiente; sem eles, usar o modo sem conta read-only. · baseline: Controle de teste do modo autenticado (B1-B3), nao premissa de aprovação. · escrita: Fora do escopo desta campanha; permanece somente GET.",
      "pendenciasFormais": [
        "calendario_confirmado",
        "canal_incidentes_definido",
        "interpretacao_silencioso_confirmada",
        "roe_assinado_autoridade_validada"
      ]
    }
  ],
  "validacaoSemConta": {
    "geradoEmUtc": "2026-12-22T04:35:24Z",
    "erros": [],
    "resumo": {
      "callsites_ok": 11,
      "endpoints_ok": 11,
      "erros": 0,
      "execucao_ativa_ok": true,
      "gate_sem_conta_pronto": true,
      "indicios_fortes": 0,
      "requisicoes_realizadas": 11,
      "sondas_total": 11
    },
    "scopeConfirmations": {
      "allowlist_5_hosts_por_objetivos": true,
      "conta_opcional_sem_terceiros": true,
      "fuso_brt_e_janela_literal": true
    }
  }
};
