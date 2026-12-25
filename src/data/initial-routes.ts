// AUTO-GERADO por scripts/build-pentest-data.ts — não editar à mão.
// Fonte no acervo: scope/rotas_iniciais.csv

import type { InitialRoute } from "./types";

export const initialRoutes: InitialRoute[] = [
  {"id":"P0-01","prioridade":"P0","metodo":"GET","rota":"/","objetivos":"O1;O2;O3","autenticacao":"nao","origemPermitida":"link publico","acao":"Mapear home e links internos","observacao":"1 requisicao; seguir apenas links observados"},
  {"id":"P0-02","prioridade":"P0","metodo":"GET","rota":"/robots.txt","objetivos":"O1;O2;O3","autenticacao":"nao","origemPermitida":"rota declarada","acao":"Mapear areas declaradas","observacao":"nao usar como wordlist"},
  {"id":"P0-03","prioridade":"P0","metodo":"GET","rota":"/sitemap.xml","objetivos":"O1;O2;O3","autenticacao":"nao","origemPermitida":"rota declarada","acao":"Inventariar URLs publicas","observacao":""},
  {"id":"P0-04","prioridade":"P0","metodo":"GET","rota":"/login","objetivos":"O1;O2","autenticacao":"nao","origemPermitida":"link publico","acao":"Mapear fluxo e campos de autenticação","observacao":""},
  {"id":"P0-05","prioridade":"P0","metodo":"GET","rota":"/register","objetivos":"O1;O2","autenticacao":"nao","origemPermitida":"link publico","acao":"Mapear cadastro","observacao":"So criar conta teste apos o gate"},
  {"id":"P0-06","prioridade":"P0","metodo":"GET","rota":"/signup","objetivos":"O1;O2","autenticacao":"nao","origemPermitida":"link publico","acao":"Alias de cadastro se existir","observacao":""},
  {"id":"P0-07","prioridade":"P0","metodo":"GET","rota":"/forgot-password","objetivos":"O1","autenticacao":"nao","origemPermitida":"link publico","acao":"Mapear fluxo de recuperacao e formato do token","observacao":"Usar apenas conta teste"},
  {"id":"P0-08","prioridade":"P0","metodo":"GET","rota":"/reset-password","objetivos":"O1","autenticacao":"nao","origemPermitida":"link do e-mail da conta teste","acao":"Observar parametros do link de reset","observacao":"Nunca usar token de terceiros"},
  {"id":"P0-09","prioridade":"P0","metodo":"GET","rota":"/pricing","objetivos":"O1;O2","autenticacao":"nao","origemPermitida":"link publico","acao":"Mapear planos e CTAs premium","observacao":""},
  {"id":"P0-10","prioridade":"P0","metodo":"GET","rota":"/plans","objetivos":"O1;O2","autenticacao":"nao","origemPermitida":"link publico","acao":"Alias de pricing se existir","observacao":""},
  {"id":"P1-01","prioridade":"P1","metodo":"GET","rota":"/dashboard","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"menu pos-login","acao":"Mapear area autenticada free","observacao":""},
  {"id":"P1-02","prioridade":"P1","metodo":"GET","rota":"/account","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"menu pos-login","acao":"Mapear dados da conta e plano","observacao":""},
  {"id":"P1-03","prioridade":"P1","metodo":"GET","rota":"/profile","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"menu pos-login","acao":"Mapear perfil e campos editaveis","observacao":"Alteracoes somente na conta teste"},
  {"id":"P1-04","prioridade":"P1","metodo":"GET","rota":"/subscription","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"menu pos-login","acao":"Mapear assinatura e status","observacao":""},
  {"id":"P1-05","prioridade":"P1","metodo":"GET","rota":"/billing","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"menu pos-login","acao":"Observar UI de cobranca","observacao":"Somente leitura; nao acionar pagamento"},
  {"id":"P1-06","prioridade":"P1","metodo":"GET","rota":"/practice","objetivos":"O1;O2;O3","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear prática e chamadas de questões","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-07","prioridade":"P1","metodo":"GET","rota":"/question-bank","objetivos":"O1;O2;O3","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear banco de questões","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-08","prioridade":"P1","metodo":"GET","rota":"/questions","objetivos":"O1;O2;O3","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear listagem e paginacao","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-09","prioridade":"P1","metodo":"GET","rota":"/mock-tests","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear simulados e recursos premium","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-10","prioridade":"P1","metodo":"GET","rota":"/exams","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear exames e recursos premium","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-11","prioridade":"P1","metodo":"GET","rota":"/study-plan","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear plano de estudos premium","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-12","prioridade":"P1","metodo":"GET","rota":"/redeem","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear resgate de cupom/voucher","observacao":"Hipotese de nome; so se observado"},
  {"id":"P1-13","prioridade":"P1","metodo":"GET","rota":"/coupon","objetivos":"O1;O2","autenticacao":"sim (conta teste)","origemPermitida":"UI/JS da conta teste","acao":"Mapear cupons e identificadores","observacao":"Hipotese de nome; so se observado"},
  {"id":"P2-01","prioridade":"P2","metodo":"GET","rota":"/api/**","objetivos":"O1;O2;O3","autenticacao":"variavel","origemPermitida":"JS/trafego da conta teste","acao":"Inventariar endpoints observados","observacao":"Sem fuzzing; 1-2 req/s; apenas IDs da conta teste"},
  {"id":"P2-02","prioridade":"P2","metodo":"GET","rota":"/swagger","objetivos":"O1;O2;O3","autenticacao":"variavel","origemPermitida":"somente se linkado","acao":"Mapear documentacao de API","observacao":""},
  {"id":"P2-03","prioridade":"P2","metodo":"GET","rota":"/api/docs","objetivos":"O1;O2;O3","autenticacao":"variavel","origemPermitida":"somente se linkado","acao":"Mapear documentacao de API","observacao":""},
  {"id":"P2-04","prioridade":"P2","metodo":"GET","rota":"/openapi.json","objetivos":"O1;O2;O3","autenticacao":"variavel","origemPermitida":"somente se linkado/JS","acao":"Mapear especificacao de API","observacao":""},
  {"id":"P2-05","prioridade":"P2","metodo":"GET","rota":"/graphql","objetivos":"O1;O2;O3","autenticacao":"variavel","origemPermitida":"somente se referenciado","acao":"Mapear endpoint GraphQL","observacao":"Sem introspection nao autorizada; seguir limite"},
  {"id":"P2-06","prioridade":"P2","metodo":"GET","rota":"/api/questions","objetivos":"O1;O2;O3","autenticacao":"sim (conta teste)","origemPermitida":"somente se observado em JS/trafego","acao":"Amostrar endpoint de questões","observacao":"Hipotese; nunca por wordlist"}
];
