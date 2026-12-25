// Contrato de dados do console PENTEST-ROE-001.
// Autorado à mão: é a interface que os módulos gerados por
// scripts/build-pentest-data.ts devem satisfazer.

export type Servico = "stats" | "mt-smt" | "auth" | "answer" | "payment";
export type Prioridade = "P0" | "P1" | "P2" | "P3";
export type Objetivo = "O1" | "O2" | "O3" | "suporte";
export type Origem = "spa_helpers" | "next_site";

export interface Endpoint {
  servico: Servico;
  baseUrl: string;
  nome: string;
  path: string;
  url: string;
  aliases: string;
  objetivos: Objetivo[];
  prioridade: Prioridade;
  observacao: string;
  metodos: string[];
  metodoVariavel: boolean;
  nCallsites: number;
  nCallsitesNext: number;
  temCallsite: boolean;
  origem: Origem;
}

export interface Callsite {
  arquivo: string;
  offset: number;
  metodo: string;
  metodoVariavel: boolean;
  metodoExpr: string;
  endpoint: string;
  servico: string;
  path: string;
  payloadExpr: string;
  via: string;
  snippet: string;
}

export interface Host {
  host: string;
  baseUrl: string;
  variavelJs: string;
  papel: string;
  prioridade: string;
  situacaoEscopo: string;
  ipDns: string;
  autorizado: boolean;
}

export interface FrontendRoute {
  id: string;
  rota: string;
  area: string;
  apisRelacionadas: string;
  objetivo: string;
  prioridade: string;
  observacao: string;
}

export interface RequestLog {
  ts: string;
  url: string;
  finalUrl: string | null;
  metodo: string | null;
  kind: string;
  purpose: string;
  status: number;
  bytes: number | null;
  contentType: string | null;
  sha256: string | null;
  durationMs: number | null;
  evidence: string | null;
  location: string | null;
}

export interface InitialRoute {
  id: string;
  prioridade: string;
  metodo: string;
  rota: string;
  objetivos: string;
  autenticacao: string;
  origemPermitida: string;
  acao: string;
  observacao: string;
}

export interface EstruturaResumo {
  dataKeys: string[];
  dataLen: number | null;
  dataType: string | null;
  isError: boolean;
  tipoRaiz: string;
  topKeys: string[];
}

export type ClassificacaoSonda =
  | "controle_publico_ok"
  | "negado_sem_token"
  | "indicio_forte"
  | "ambiguo"
  | "parada";

export interface Probe {
  ordem: number;
  id: string;
  endpoint: string;
  path: string;
  metodo: string;
  host: string;
  objetivo: string;
  tipo: string;
  params: Record<string, string | number>;
  status: number;
  bytes: number;
  duracaoMs: number;
  sha256: string;
  contentType: string;
  jsonValido: boolean;
  locationPresente: boolean;
  truncado: boolean;
  mensagemSegura: string | null;
  classificacao: ClassificacaoSonda;
  tsUtc: string;
  tsBrt: string;
  estrutura: EstruturaResumo;
}

export interface PlannedRequest {
  ordem: number;
  id: string;
  endpoint: string;
  path: string;
  url: string;
  host: string;
  metodo: string;
  grupo: string;
  objetivo: string | null;
  finalidade: string;
  params: Record<string, string | number>;
  cabecalhosPrevistos: string[];
}

export interface GateCheck {
  nome: string;
  ok: boolean;
  evidencia: string;
}

export interface Gate {
  id: string;
  modo: "sem_conta" | "autenticado";
  activeTestingReady: boolean;
  checks: GateCheck[];
  registro: string;
  pendenciasFormais: string[];
}

export interface Campaign {
  semConta: {
    campanha: string;
    ref: string;
    executouRede: boolean;
    tokensUsados: boolean;
    cookiesUsados: boolean;
    corposBrutosGravados: boolean;
    cabecalhosEnviados: string[];
    iniciadoEmUtc: string;
    finalizadoEmUtc: string;
    iniciadoEmBrt: string;
    finalizadoEmBrt: string;
    limites: Record<string, string | number | boolean>;
    janelaInicial: Record<string, string | boolean>;
    parada: { motivo: string };
    resumo: Record<string, string | number | boolean | string[]>;
    sondas: Probe[];
  };
  autenticado: {
    campanha: string;
    geradoEmUtc: string;
    nota: string;
    executado: false;
    motivoNaoExecutado: string;
    parametros: Record<string, string | number | null>;
    plano: PlannedRequest[];
  };
  gates: Gate[];
  validacaoSemConta: {
    geradoEmUtc: string;
    erros: string[];
    resumo: Record<string, string | number | boolean>;
    scopeConfirmations: Record<string, boolean>;
  };
}

export interface DataFinding {
  id: string;
  tipo: string;
  origem: string;
  sensivel: string;
  armazenamento: string;
  status: string;
  observacao: string;
}

export interface RoeScope {
  engagement: {
    ref: string;
    revision: string;
    status_in_document: string;
    analyzed_at_utc: string;
    active_testing_ready: boolean;
    approval_basis: string;
    clarified_in_chat: { date: string; source: string; items: string[] };
  };
  scope: {
    base_url: string;
    authorized_asset_patterns: string[];
    also_authorized: string;
    out_of_scope: string[];
    discovered_linked_api_hosts: Array<{
      host: string;
      role: string;
      endpoints_mapped: number;
      endpoints_mapped_spa_core: number;
      endpoints_mapped_next_added: number;
      priority: string;
      allowlist_confirmed: boolean;
    }>;
    allowlist_policy: {
      confirmed: boolean;
      source: string;
      regra: string;
      restricoes: string[];
      derivacao: string;
    };
    referenced_but_not_authorized_for_testing: string[];
    assumptions: string[];
  };
  window: {
    start: string;
    end: string;
    reference: string;
    weekdays: Record<string, string | boolean>;
    weekends: Record<string, string | boolean>;
  };
  rate_limit: {
    max_requests_per_second: number;
    scope: string;
    recommended_requests_per_second: number;
    max_concurrency: number;
    burst: number;
    jitter: boolean;
    notes: string[];
  };
  accounts: Record<string, string | boolean>;
  objectives: Array<{
    id: string;
    description: string;
    route: string;
    stop_condition: string;
    known_total_questions?: number | null;
    sample_min_percent?: number;
    sample_max_percent?: number;
    evidence?: string[];
  }>;
  static_mapping: Record<string, string | number | boolean | string[] | Record<string, string>>;
  data_handling: Record<string, string | boolean | Record<string, string>>;
  communication: Record<string, string>;
  deliverable: Record<string, string>;
  prohibitions: string[];
}

export interface ServicoResumo {
  servico: Servico;
  total: number;
  core: number;
  next: number;
  comCallsite: number;
  semCallsite: number;
  coberturaCore: number;
}

export interface Contagem {
  rotulo: string;
  total: number;
}

export interface Summary {
  geradoEmUtc: string;
  endpoints: {
    total: number;
    comCallsite: number;
    semCallsite: number;
    coreTotal: number;
    coreComCallsite: number;
    coreSemCallsite: number;
    porServico: ServicoResumo[];
    porPrioridade: Contagem[];
    porObjetivo: Contagem[];
    porMetodo: Contagem[];
    porOrigem: Contagem[];
  };
  callsites: {
    total: number;
    porVia: Contagem[];
    porServico: Contagem[];
  };
  hosts: {
    total: number;
    autorizados: number;
    foraDeEscopo: number;
  };
  frontendRoutes: { total: number; porArea: Contagem[] };
  requests: {
    total: number;
    porStatus: Contagem[];
    porTipo: Contagem[];
    janelaUtc: { inicio: string; fim: string };
  };
  initialRoutes: { total: number; porPrioridade: Contagem[] };
  campaign: {
    sondas: number;
    porStatus: Contagem[];
    porClassificacao: Contagem[];
    indiciosFortes: number;
    duracaoS: number;
    planoAutenticado: number;
  };
}
