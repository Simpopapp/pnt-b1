// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: derivação sobre os módulos acima

import type { Summary } from "./types";

export const summary: Summary = {
  "geradoEmUtc": "2026-12-22T05:01:23Z",
  "endpoints": {
    "total": 348,
    "comCallsite": 242,
    "semCallsite": 106,
    "coreTotal": 308,
    "coreComCallsite": 241,
    "coreSemCallsite": 67,
    "porServico": [
      {
        "servico": "answer",
        "total": 42,
        "core": 42,
        "next": 0,
        "comCallsite": 42,
        "semCallsite": 0,
        "coberturaCore": 100
      },
      {
        "servico": "auth",
        "total": 53,
        "core": 51,
        "next": 2,
        "comCallsite": 41,
        "semCallsite": 12,
        "coberturaCore": 80
      },
      {
        "servico": "mt-smt",
        "total": 53,
        "core": 53,
        "next": 0,
        "comCallsite": 43,
        "semCallsite": 10,
        "coberturaCore": 81
      },
      {
        "servico": "payment",
        "total": 45,
        "core": 37,
        "next": 8,
        "comCallsite": 6,
        "semCallsite": 39,
        "coberturaCore": 16
      },
      {
        "servico": "stats",
        "total": 155,
        "core": 125,
        "next": 30,
        "comCallsite": 110,
        "semCallsite": 45,
        "coberturaCore": 87
      }
    ],
    "porPrioridade": [
      {
        "rotulo": "P1",
        "total": 160
      },
      {
        "rotulo": "P2",
        "total": 91
      },
      {
        "rotulo": "P3",
        "total": 81
      },
      {
        "rotulo": "P0",
        "total": 16
      }
    ],
    "porObjetivo": [
      {
        "rotulo": "O2",
        "total": 231
      },
      {
        "rotulo": "O1",
        "total": 190
      },
      {
        "rotulo": "O3",
        "total": 44
      },
      {
        "rotulo": "suporte",
        "total": 44
      }
    ],
    "porMetodo": [
      {
        "rotulo": "POST",
        "total": 123
      },
      {
        "rotulo": "sem callsite",
        "total": 107
      },
      {
        "rotulo": "GET",
        "total": 102
      },
      {
        "rotulo": "DELETE",
        "total": 20
      },
      {
        "rotulo": "PUT",
        "total": 14
      }
    ],
    "porOrigem": [
      {
        "rotulo": "spa_helpers",
        "total": 308
      },
      {
        "rotulo": "next_site",
        "total": 40
      }
    ]
  },
  "callsites": {
    "total": 383,
    "porVia": [
      {
        "rotulo": "wrapper",
        "total": 381
      },
      {
        "rotulo": "fetch",
        "total": 1
      },
      {
        "rotulo": "sse_fetch",
        "total": 1
      }
    ],
    "porServico": [
      {
        "rotulo": "stats",
        "total": 191
      },
      {
        "rotulo": "answer",
        "total": 79
      },
      {
        "rotulo": "mt-smt",
        "total": 56
      },
      {
        "rotulo": "auth",
        "total": 51
      },
      {
        "rotulo": "payment",
        "total": 6
      }
    ]
  },
  "hosts": {
    "total": 10,
    "autorizados": 5,
    "foraDeEscopo": 5
  },
  "frontendRoutes": {
    "total": 140,
    "porArea": [
      {
        "rotulo": "mock/section test",
        "total": 31
      },
      {
        "rotulo": "pratica",
        "total": 27
      },
      {
        "rotulo": "conta/conteudo",
        "total": 25
      },
      {
        "rotulo": "conteudo premium",
        "total": 20
      },
      {
        "rotulo": "auth",
        "total": 16
      },
      {
        "rotulo": "institucional",
        "total": 10
      },
      {
        "rotulo": "planos/pagamento",
        "total": 9
      },
      {
        "rotulo": "entrada",
        "total": 2
      }
    ]
  },
  "requests": {
    "total": 250,
    "porStatus": [
      {
        "rotulo": "200",
        "total": 218
      },
      {
        "rotulo": "400",
        "total": 23
      },
      {
        "rotulo": "401",
        "total": 4
      },
      {
        "rotulo": "404",
        "total": 4
      },
      {
        "rotulo": "308",
        "total": 1
      }
    ],
    "porTipo": [
      {
        "rotulo": "app_chunk",
        "total": 190
      },
      {
        "rotulo": "js",
        "total": 15
      },
      {
        "rotulo": "api_root",
        "total": 13
      },
      {
        "rotulo": "api_authcheck",
        "total": 9
      },
      {
        "rotulo": "api_public",
        "total": 9
      },
      {
        "rotulo": "app_js",
        "total": 8
      },
      {
        "rotulo": "app_page",
        "total": 2
      },
      {
        "rotulo": "sitemap",
        "total": 2
      },
      {
        "rotulo": "pricing",
        "total": 1
      },
      {
        "rotulo": "robots",
        "total": 1
      }
    ],
    "janelaUtc": {
      "inicio": "2026-12-22T02:32:38Z",
      "fim": "2026-12-22T02:48:05Z"
    }
  },
  "initialRoutes": {
    "total": 29,
    "porPrioridade": [
      {
        "rotulo": "P1",
        "total": 13
      },
      {
        "rotulo": "P0",
        "total": 10
      },
      {
        "rotulo": "P2",
        "total": 6
      }
    ]
  },
  "campaign": {
    "sondas": 11,
    "porStatus": [
      {
        "rotulo": "401",
        "total": 10
      },
      {
        "rotulo": "200",
        "total": 1
      }
    ],
    "porClassificacao": [
      {
        "rotulo": "negado_sem_token",
        "total": 10
      },
      {
        "rotulo": "controle_publico_ok",
        "total": 1
      }
    ],
    "indiciosFortes": 0,
    "duracaoS": 14,
    "planoAutenticado": 7
  }
};
