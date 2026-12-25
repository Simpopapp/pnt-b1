# PRD — PENTEST-ROE-001 · Console de Leitura do Pentest

> **Pilar 2 de 3 (o COMO).** Derivado de `project1.md` (o QUÊ/POR QUÊ).
> Projeto: `project1` · Data: 2026-12-22 (UTC) · Stack: TanStack Start v1 + React 19 + Tailwind v4.
> Este arquivo decide a técnica, o escopo por fase e os critérios de aceite. Ele não repete o planejamento: confirma no código e no acervo o que o planejamento afirma.

---

## 0. Fonte de verdade e precedência

| Nível | Fonte | O que decide |
|---|---|---|
| 1 | `project1.md` | Escopo: extrair o zip, manter a pasta no projeto, segredos em `.env`, estudar a fundo, reescrever em linguagem visual e intuitiva, não descartar nem camuflar dado útil |
| 2 | Este PRD | Técnica, arquitetura de informação, modelo de dados, sistema de design, escopo por fase, critérios de aceite |
| 3 | `roadmap-proj1.md` | Ordem de execução, checkboxes, gates |

O acervo bruto (`pte-PENTEST-ROE-001_backup/`) é a fonte dos **dados**. Os documentos do acervo são a fonte das **afirmações** — e afirmações contraditórias são registradas como contradição, não resolvidas em silêncio (seção 9).

---

## 1. O que o acervo realmente contém (verificado no disco)

Inventário conferido em 2026-12-22 sobre o zip `pte-PENTEST-ROE-001_backup_completo_2026-12-22.zip` (3.318.728 bytes, 543 arquivos).

### 1.1 Composição por tipo

| Extensão | Quantidade | Natureza |
|---|---:|---|
| `.headers` | 239 | Evidência bruta (cabeçalhos de resposta) |
| `.body` | 238 | Evidência bruta (corpos de resposta / bundles JS) |
| `.md` | 19 | Análise escrita — o material de leitura |
| `.json` | 17 | Dados estruturados e resultados de execução |
| `.py` | 11 | Harnesses e scripts de validação |
| `.csv` | 7 | Inventários tabulares |
| `.yaml` | 5 | Escopo, campanhas e gates |
| `.log` | 2 | Log de requisições e log de coleta |
| `.gitignore` | 2 | Segregação de segredos |
| `.jsonl` | 1 | Log de requisições da campanha |
| `.example` | 1 | Modelo de variáveis de ambiente |
| `.docx` | 1 | Termo de autorização (ROE) |

Conclusão: **477 dos 543 arquivos são evidência bruta** e só 66 carregam análise ou dados estruturados. O console lê os 66; os 477 permanecem no disco como prova, indexados e acessíveis por metadado, nunca transcritos na interface.

### 1.2 Núcleos de conteúdo

| Núcleo | Caminho no acervo | Conteúdo |
|---|---|---|
| Verificação do ROE | `ROE-001_verificacao_e_rotas_iniciais.md` | Limites, horários, premissas, gate, rotas R0–R7, hipóteses, controles |
| Escopo máquina | `scope/roe_scope.yaml` | Engajamento, escopo, janela, taxa, contas, objetivos, mapeamento estático, tratamento de dados, proibições |
| Mapa de dados | `scope/mapa_dados.md` | D-001, D-002, regras de segregação |
| Rotas candidatas | `scope/rotas_iniciais.csv` | 29 rotas P0/P1/P2 com objetivo, auth e origem permitida |
| Mapeamento de APIs | `mapeamento_apis/` (10 `.md`) | Visão geral, 5 serviços, protocolo, site Next.js, consolidação |
| Inventário de endpoints | `recon/results/api_endpoints_all.csv` | 348 endpoints consolidados |
| Inventário core | `recon/results/api_endpoints.csv` | 308 endpoints do app SPA |
| Inventário Next.js | `recon/results/api_endpoints_next_site.csv` | 53 entradas do dicionário público |
| Métodos e callsites | `recon/results/api_methods.csv` | Métodos observados por endpoint |
| Callsites | `recon/results/api_callsites.json` | 383 chamadas estáticas com arquivo, método, trecho |
| Rotas de frontend | `recon/results/frontend_routes.csv` | 140 rotas com área e APIs relacionadas |
| Hosts | `recon/results/api_hosts.csv` | 10 hosts: 5 autorizados, 5 não autorizados |
| Resumo | `recon/results/api_map_summary.json` | Contagens consolidadas |
| Log de coleta | `recon/requests.log` | 250 requisições GET registradas |
| Campanha Grupo A | `campanha_grupo_a/` | 2 campanhas YAML, 2 gates, 4 scripts, 8 fixtures, 7 resultados, 5 docs |
| Autorização | `pte-Termo_Autorizacao_Pentest_ROE_001 (2) - Copia (1).docx` | Termo original REV 2 |

### 1.3 Números confirmados (os que a interface exibe)

**Superfície**
- 5 serviços de API sob `*.api-v1.alfapte.com`
- 308 endpoints no dicionário do app SPA + 40 adicionais do site Next.js = **348 únicos**
- 53 entradas no dicionário Next.js, das quais 13 são aliases/duplicados do core
- **241/308** endpoints do core têm callsite estático observado; **67** não têm
- **383 callsites** detectados (381 via wrapper Axios, 1 `fetch` cru de refresh, 1 SSE via `fetch`)

**Distribuição por serviço (core / +Next / total / com callsite)**
| Serviço | Core | +Next | Total | Com callsite |
|---|---:|---:|---:|---:|
| stats | 125 | 30 | 155 | 109/125 |
| mt-smt | 53 | 0 | 53 | 43/53 |
| auth | 51 | 2 | 53 | 41/51 |
| answer | 42 | 0 | 42 | 42/42 |
| payment | 37 | 8 | 45 | 6/37 |

**Distribuição consolidada (348)**
- Prioridade: P0=16 · P1=160 · P2=91 · P3=81
- Objetivo provável: O1=52 · O2=70 · O3=21 · O1/O2=138 · O2/O3=23 · suporte=44
- Métodos: POST=194 · GET=143 · DELETE=21 · PUT=18 · `DELETE;POST`=5 · `POST;PUT`=1 · `?`=1

**Coleta (250 requisições em `recon/requests.log`)**
- Status: 200×218 · 400×23 · 404×4 · 401×4 · 308×1
- Tipos: `app_chunk`×190 · `js`×15 · `api_root`×13 · `api_public`×9 · `api_authcheck`×9 · `app_js`×8 · `sitemap`×2 · `app_page`×2 · `robots`×1 · `pricing`×1

**Campanha Grupo A sem conta (executada 2026-12-22, 01:01:26–01:01:40 BRT)**
- 11 GETs em `stats.api-v1.alfapte.com`, sem token, sem cookie, sem `.env`
- 1 controle público `200` (`/home/offer-banners/list`, `data: []`) + 10 sondas `401` (`No token supplied`)
- Parada: `fim_do_plano_sem_indicio_forte` · **0 indícios fortes**
- O1 e O2 **não comprovados** por este caminho

**Modo autenticado**
- Gate aprovado (`active_testing_ready: true`, 6 checks com evidência)
- Plano de 7 GETs (B1–B3 baseline + A1–A4 candidatos) pronto em `results/dry_run_plan.json`
- **Não executado**: sem tokens de conta de teste no ambiente

**Segredos**
- D-001: `CRYPTO_SECRET_KEY` em bundle público → valor somente em `.env` (`ROE001_CRYPTO_SECRET_KEY`, chmod 600), não utilizado
- D-002: identificadores públicos de cliente (Firebase, reCAPTCHA, Razorpay publishable, Sentry DSN, OpenObserve) — metadados

---

## 2. Decisões técnicas e justificativa

| # | Decisão | Justificativa |
|---|---|---|
| D1 | O acervo bruto é extraído para `pentest/pte-PENTEST-ROE-001_backup/` na raiz do projeto e **permanece lá** | O planejamento exige "manter a pasta sempre salva no projeto". O zip de origem também fica preservado como artefato de proveniência |
| D2 | `.env`, `recon/evidence/`, `*.log` e `*.zip` entram no `.gitignore` do projeto | Reproduz a segregação que o próprio acervo já aplica. Segredos e evidência bruta ficam em disco, fora do versionamento |
| D3 | Nenhum valor de segredo é lido, importado ou renderizado pela aplicação | O acervo não contém `.env` real (só `.env.example`). A interface mostra **metadados** de D-001/D-002, nunca o valor |
| D4 | Os dados estruturados são convertidos em módulos TypeScript sob `src/data/` por um script gerador, e não lidos em runtime | O app é SSR/pré-renderizado. Importar JSON/TS no build elimina parsing em runtime, mantém o bundle previsível e torna os números verificáveis por teste |
| D5 | O script gerador é determinístico e re-executável (`bun run build:data`) | Se o acervo mudar, regenera-se a camada de dados sem reescrever a interface |
| D6 | Trechos de código dos callsites são truncados a 160 caracteres na geração | O `api_callsites.json` tem 178 KB; o truncamento preserva o sinal (método, endpoint, expressão) e corta peso |
| D7 | Uma rota por seção de leitura; nenhuma seção é âncora de hash | O planejamento pede compreensão visual, não um leitor de arquivos. Rotas distintas dão navegação real e títulos próprios |
| D8 | Dark console como único tema, aplicado por `class="dark"` no `<html>` | É uma ferramenta interna de análise técnica, lida em sessões longas. Um tema remove a variável de design sem perder acessibilidade |
| D9 | Fonte web via `<link>` no `head()` de `__root.tsx`, nunca via `@import` remoto em `styles.css` | O Lightning CSS do Tailwind v4 resolve `@import` pelo sistema de arquivos; um `@import` remoto quebra o build |
| D10 | Sem backend, sem banco, sem autenticação | O acervo é estático e o uso é local e privado. Adicionar Lovable Cloud seria complexidade sem função |
| D11 | Filtros da superfície em estado local (`useState`/`useMemo`), não em URL | 348 linhas cabem em filtro client-side instantâneo; não há necessidade de shareability de estado |
| D12 | Testes unitários sobre a camada de dados e as regras de classificação | É onde um erro muda o significado de um achado. Renderização não é testada |
| D13 | A fonte canônica das 250 requisições é `recon/results/requests.jsonl`, artefato versionado do acervo; `recon/requests.log` passa a ser fallback opcional | O `*.log` original é ignorado pelo git (D2) e por isso não sobrevive a um remix: o gerador quebrava e `src/data/` ficava órfão da sua única fonte. A transcrição em `recon/results/` devolve auto-suficiência ao acervo sem expor evidência bruta — são URLs, status, hashes e caminhos de evidência, nunca corpos nem credenciais |

---

## 3. Arquitetura de informação

Sete rotas, uma por pergunta que o analista faz ao entrar.

| Rota | Pergunta que responde | Conteúdo |
|---|---|---|
| `/` | *Onde estamos?* | Faixa de status do ROE, janela viva, três objetivos com estado, números-chave da superfície, mapa dos 5 serviços, resumo da última execução, aviso de contradição documental |
| `/escopo` | *O que podemos fazer?* | Objetivos O1/O2/O3, janela e fuso, taxa e limites, allowlist dos 5 hosts, hosts fora de escopo, política de contas, proibições, entregável e contato de urgência |
| `/superficie` | *O que existe do outro lado?* | Explorador dos 348 endpoints com busca e filtros por serviço, prioridade, objetivo, método e cobertura de callsite; tabela de hosts; tabela de 140 rotas de frontend |
| `/protocolo` | *Como o cliente fala com as APIs?* | Anatomia do wrapper `vy`, interceptor de requisição, headers e armazenamento de tokens, interceptor de resposta (401/refresh, 429/captcha), SSE, uploads pré-assinados, diferenças do site Next.js |
| `/campanha` | *O que já foi testado e o que deu?* | Candidatos A1–A4, as 11 sondas executadas com resultado, critérios de prova/contraprova/ambiguidade, baseline B1–B3, plano autenticado de 7 GETs, estado dos dois gates |
| `/hipoteses` | *O que ainda falta provar?* | Hipóteses H1.1–H1.4, H2.1–H2.3, H3.1–H3.3 com estado, fluxo macro R0–R7, dependências operacionais de O3, próximos passos por modo |
| `/dados` | *O que é sensível e como está guardado?* | D-001 e D-002 como cartões de achado, regras de segregação, o que cada artefato grava, sinais de parada e incidente, índice do acervo com contagens |

Regra de navegação: a barra lateral está presente em todas as rotas; a ordem das rotas é fixa e reflete a sequência de leitura de um pentest (status → regras → superfície → protocolo → execução → hipóteses → dados).

---

## 4. Modelo de dados

### 4.1 Geração

`scripts/build-pentest-data.ts` lê o acervo em `pentest/pte-PENTEST-ROE-001_backup/` e escreve:

| Arquivo de saída | Fonte | Regras de transformação |
|---|---|---|
| `src/data/endpoints.ts` | `api_endpoints_all.csv` | 348 registros; `metodos_observados` dividido em lista; `n_callsites`/`n_callsites_next` numéricos; `origem` preservada |
| `src/data/callsites.ts` | `api_callsites.json` | 383 registros; `snippet` truncado a 160 caracteres com elipse; `extra_args` descartado |
| `src/data/hosts.ts` | `api_hosts.csv` | 10 registros; `autorizado` derivado de `situacao_escopo` conter "API vinculada" |
| `src/data/frontend-routes.ts` | `frontend_routes.csv` | 140 registros |
| `src/data/requests.ts` | `recon/results/requests.jsonl` (fallback: `recon/requests.log`) | 250 registros; campos ausentes normalizados para `null` |
| `src/data/initial-routes.ts` | `scope/rotas_iniciais.csv` | 29 registros |
| `src/data/campaign.ts` | `active_sem_conta_*.json`, `validacao_sem_conta_estatica.json`, `dry_run_plan.json`, `gate_sem_conta.yaml`, `gate_state.yaml` | Estrutura única com execução, validação, plano autenticado e os dois gates |
| `src/data/scope.ts` | `roe_scope.yaml` | Objeto tipado com engajamento, janela, taxa, contas, objetivos, proibições, comunicação, entregável |
| `src/data/data-map.ts` | `scope/mapa_dados.md` | D-001/D-002 como registros tipados + regras de segregação |

O script é idempotente: re-executar produz bytes idênticos, exceto pelo carimbo `geradoEmUtc` em `summary.ts`.

### 4.2 Tipos centrais

```ts
type Servico = "stats" | "mt-smt" | "auth" | "answer" | "payment";
type Prioridade = "P0" | "P1" | "P2" | "P3";
type Objetivo = "O1" | "O2" | "O3" | "O1/O2" | "O2/O3" | "suporte";
type Origem = "spa_helpers" | "next_site";

interface Endpoint {
  servico: Servico;
  nome: string;
  path: string;
  url: string;
  objetivos: Objetivo[];      // "O1/O2" → ["O1","O2"]
  prioridade: Prioridade;
  metodos: string[];          // "DELETE;POST" → ["DELETE","POST"]
  metodoVariavel: boolean;    // true quando o método vem do chamador
  nCallsites: number;
  nCallsitesNext: number;
  temCallsite: boolean;       // nCallsites + nCallsitesNext > 0
  origem: Origem;
  observacao: string;
}

type ClassificacaoSonda =
  | "controle_publico_ok"     // 200 em endpoint público conhecido
  | "negado_sem_token"        // 401/403 sem token — controle negativo
  | "indicio_forte"           // 200 com localizador de conteúdo — PARAR
  | "ambiguo"                 // 200 sem marcador pago — revisar
  | "parada";                 // 3xx/429/5xx/não-JSON/erro

interface Sonda {
  ordem: number;
  id: string;
  endpoint: string;
  path: string;
  metodo: "GET";
  parametros: Record<string, string | number>;
  papel: "controle" | "candidato" | "comparacao";
  status: number;
  bytes: number;
  sha256: string;
  duracaoMs: number;
  classificacao: ClassificacaoSonda;
  mensagem: string;           // ex.: "No token supplied"
}
```

### 4.3 Derivações que a interface calcula (não copia)

- **Cobertura de callsite por serviço** = endpoints com callsite / endpoints do serviço
- **Densidade por objetivo** = contagem de endpoints por objetivo, sobre 348
- **Taxa efetiva da campanha** = 11 requisições / duração total da janela de execução
- **Progresso de O3** = `null` enquanto `known_total_questions` for `null` — a interface exibe "baseline `N` não informado", nunca 0%

Regra: nenhum número é digitado à mão em componente. Todo número vem de `src/data/` ou de derivação sobre ele.

---

## 5. Sistema de design

### 5.1 Direção visual

**Sala de situação.** Uma superfície de leitura técnica, não um site institucional. Densidade informacional, hierarquia por contraste tipográfico, cor apenas como sinal.

Rejeições explícitas: gradiente roxo/índigo sobre branco, cards iguais em grade de três, hero centralizado com CTA, fonte default (Inter, Poppins), sombras pesadas, cantos muito arredondados.

### 5.2 Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| Display | Bricolage Grotesque | Títulos de página e números grandes |
| Corpo | IBM Plex Sans | Texto corrido, descrições, rótulos |
| Dados | IBM Plex Mono | Paths, IDs, endpoints, hashes, contagens, timestamps |

Carregadas por `<link>` no `head()` de `__root.tsx`. Numerais tabulares (`font-variant-numeric: tabular-nums`) em todas as contagens.

### 5.3 Paleta (tokens semânticos em `styles.css`, formato oklch)

| Token | Papel | Valor aproximado |
|---|---|---|
| `--background` | Fundo da sala | tinta azul-profunda |
| `--surface` / `--card` | Painéis elevados | um degrime acima do fundo |
| `--foreground` | Texto principal | branco-quente de baixa saturação |
| `--muted-foreground` | Texto secundário | cinza-azulado |
| `--border` | Linhas de grade | branco a ~10% |
| `--primary` | Acento único (âmbar) | ouro de sinalização |
| `--signal-ok` | Controle positivo / aprovado | verde |
| `--signal-danger` | Negado / bloqueado / fora de escopo | vermelho |
| `--signal-warn` | Pendente / ambíguo / contradição | âmbar |
| `--signal-info` | Neutro técnico | ciano |

Regras de cor:
- Vermelho **só** para negação, bloqueio ou fora de escopo — nunca para decoração
- Verde **só** para controle positivo ou gate aprovado
- Âmbar para o que exige decisão humana
- Nenhum componente hardcodea utilitários de cor (`text-white`, `bg-[#...]`); todos passam pelos tokens

### 5.4 Componentes primitivos

| Componente | Papel |
|---|---|
| `PageHeader` | Título, subtítulo e contexto da rota |
| `StatCard` | Número + rótulo + qualificador; aceito apenas com valor derivado de `src/data/` |
| `StatusPill` | Estado semântico (ok / perigo / alerta / info / neutro) |
| `DataTable` | Tabela densa, cabeçalho fixo, numerais tabulares, zebra sutil |
| `FilterBar` | Busca + chips de faceta |
| `SectionCard` | Painel com título, metadado e corpo |
| `Callout` | Aviso com nível semântico (usado na contradição documental) |
| `FlowStep` | Etapa numerada de um fluxo (protocolo, R0–R7) |
| `SideNav` | Navegação fixa entre as 7 rotas |

### 5.5 Comportamento

- Layout de duas colunas em telas largas (navegação fixa + conteúdo); coluna única empilhada em telas estreitas
- Conteúdo rolável; a navegação não some
- Sem animação de entrada; transição de cor em hover, 120 ms
- Foco visível em todos os elementos interativos
- Tabela da superfície virtualizada apenas se o DOM passar de ~400 linhas renderizadas; com 348 linhas filtráveis, a renderização direta é aceitável

---

## 6. Escopo por fase

### F0 — Fundação do acervo
- Extrair o zip para `pentest/pte-PENTEST-ROE-001_backup/`
- Manter o zip de origem na raiz
- Estender `.gitignore` para `.env`, `.env.*` (exceto `.env.example`), `pentest/**/recon/evidence/`, `*.log`, `*.zip`
- Criar `.env` com `ROE001_CRYPTO_SECRET_KEY=` vazio e permissão 600, e `.env.example` com o mesmo nome
- Registrar em `AGENTS.md` a regra de que segredos do acervo nunca entram no app

### F1 — Camada de dados
- Escrever `scripts/build-pentest-data.ts`
- Gerar os 9 módulos de `src/data/`
- Tipar tudo e satisfazer `noUncheckedIndexedAccess`
- Testes: contagens batem com o acervo; classificação de sonda correta; nenhum valor de segredo presente na saída

### F2 — Casca e design system
- `styles.css`: paleta de sala de situação, fontes, utilitários de numerais tabulares
- `__root.tsx`: `<html class="dark">`, `<link>` das fontes, `head()` com título/descrição/og próprios, `<Toaster />` se usado
- `SideNav` + `PageHeader` + primitivos da seção 5.4
- `index.tsx` deixa de ser placeholder

### F3 — Sala de situação (`/`)
- Faixa de status: ROE REV 2 APROVADO, janela ativa, modo sem conta executado, modo autenticado aguardando tokens
- Três cartões de objetivo com estado honesto (O1/O2 não comprovados; O3 sem baseline)
- Números-chave derivadas
- Mapa dos 5 serviços com cobertura de callsite
- Resumo das 11 sondas
- `Callout` de contradição documental (seção 9)

### F4 — Escopo (`/escopo`)
- Objetivos O1/O2/O3 com condição de parada
- Janela e fuso com a regra literal explicitada
- Taxa e limites operacionais
- Allowlist dos 5 hosts e lista dos 5 fora de escopo, com o motivo
- Política de contas
- Proibições
- Entregável e contato de urgência

### F5 — Superfície (`/superficie`)
- Explorador dos 348 endpoints: busca por path/nome, filtros por serviço, prioridade, objetivo, método e cobertura
- Contador de resultados vivo
- Detalhe de endpoint com callsites associados
- Tabela de hosts com autorização
- Tabela de 140 rotas de frontend

### F6 — Protocolo (`/protocolo`)
- Fluxo do wrapper `vy` passo a passo
- Interceptor de requisição: guard anti-devtools, URL admin/partner, montagem de headers
- Tabela de armazenamento de tokens
- Interceptor de resposta: 401 → refresh single-flight (máx. 3), 429 → captcha ou logout
- SSE e uploads pré-assinados
- Bloco de diferenças do site Next.js
- Implicações para a fase ativa

### F7 — Campanha (`/campanha`)
- Candidatos A1–A4 com payload e sinal forte esperado
- As 11 sondas executadas, em ordem, com status, bytes, hash e classificação
- Leitura: 401 é controle negativo, não prova
- Critérios de prova / contraprova / ambiguidade por candidato
- Baseline B1–B3
- Plano autenticado de 7 GETs e o que falta para executá-lo
- Estado dos dois gates com os 6 checks cada

### F8 — Hipóteses (`/hipoteses`)
- H1.1–H1.4, H2.1–H2.3, H3.1–H3.3 com o que cada uma exige e seu estado
- Fluxo macro R0–R7
- Dependências operacionais de O3 (`N`, retenção/descarte)
- Próximos passos por modo: sem conta / autenticado / O3

### F9 — Dados (`/dados`)
- Cartões D-001 e D-002
- Regras de segregação aplicadas
- Tabela "o que é gravado" por artefato
- Sinais de parada e incidente
- Índice do acervo: contagens por tipo e por núcleo

### F10 — Verificação final
- `build:data` determinístico
- Testes da camada de dados verdes
- Build sem erros (`/tmp/observability/build-errors.log`)
- Navegação pelas 7 rotas no browser, sem erro de console
- Nenhum valor de segredo em qualquer arquivo de `src/`
- Roadmap com todos os gates marcados

---

## 7. Critérios de aceite

### Gate G0 — Acervo
- [ ] `pentest/pte-PENTEST-ROE-001_backup/` existe com 543 arquivos
- [ ] Zip de origem presente
- [ ] `.gitignore` cobre `.env`, evidência bruta, `*.log`, `*.zip`
- [ ] `git status` não lista evidência bruta nem `.env`

### Gate G1 — Dados
- [ ] `endpoints.ts` tem 348 registros
- [ ] `callsites.ts` tem 383 registros
- [ ] `hosts.ts` tem 10 registros, 5 com `autorizado: true`
- [ ] `frontend-routes.ts` tem 140 registros
- [ ] `requests.ts` tem 250 registros
- [ ] `initial-routes.ts` tem 29 registros
- [ ] Soma por serviço: stats 155 · mt-smt 53 · auth 53 · answer 42 · payment 45
- [ ] 241 endpoints com callsite, 67 sem
- [ ] Execução sem conta: 11 sondas, 1×200, 10×401, 0 indícios fortes
- [ ] Nenhum arquivo de `src/data/` contém string que pareça valor de segredo
- [ ] Testes passando

### Gate G2 — Casca
- [ ] `/` não renderiza o placeholder
- [ ] Fontes carregam por `<link>`
- [ ] Paleta aplicada sem utilitário de cor hardcoded
- [ ] Navegação presente em todas as rotas

### Gate G3–G9 — Rotas
- [ ] Cada rota tem `head()` com título e descrição próprios
- [ ] Todo número exibido rastrea a `src/data/`
- [ ] Nenhuma rota mostra conteúdo premium, token ou valor de segredo
- [ ] Contradição documental visível em `/` e em `/escopo`

### Gate G10 — Final
- [ ] Build OK
- [ ] Testes OK
- [ ] 7 rotas navegáveis sem erro de console
- [ ] Roadmap com checkboxes e linhas de Gates atualizados

---

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Evidência bruta (477 arquivos, ~11 MB) entrar no versionamento | `.gitignore` antes da extração; verificação no Gate G0 |
| Um número da interface divergir do acervo | Derivação em `src/data/` + testes que comparam com as contagens do acervo |
| O achado D-001 vazar para a interface | A camada de dados não lê `.env`; teste de varredura por padrão de segredo |
| A contradição documental ser "resolvida" silenciosamente | Seção 9 define o tratamento: exibir as duas afirmações com data e fonte |
| 348 linhas deixarem a tabela ilegível | Filtros por faceta + busca + contador vivo; nenhum filtro oculta dado, só muda o recorte |
| O3 aparecer como "0%" e sugerir progresso inexistente | Estado explícito `baseline N não informado` |
| O modo autenticado parecer executado | Estado `não executado — sem tokens no ambiente` ao lado do gate aprovado |

---

## 9. Contradição documental registrada (não resolvida em silêncio)

Duas afirmações incompatíveis coexistem no acervo, ambas com data 2026-12-22:

| Fonte | Afirmação |
|---|---|
| `mapeamento_apis/README.md` · "Situação operacional" e `mapeamento_apis/CONSOLIDACAO.md` §6 "Bloqueios atuais (gate do ROE)" | "Testes ativos/autenticados: **bloqueados** até confirmação escrita dos itens do gate" |
| `scope/roe_scope.yaml` (`active_testing_ready: true`), `ROE-001_verificacao_e_rotas_iniciais.md` (seção 3 "Gate operacional"), `campanha_grupo_a/gate/gate_state.yaml` e `gate_sem_conta.yaml` (6 checks `ok: true`), `campanha_grupo_a/README.md` | ROE REV 2 com status declarado **APROVADO**; esclarecimentos de fuso, allowlist e política de contas dados pelo usuário no chat em 22/12/2026; **sem premissas adicionais de bloqueio** |

Leitura adotada: os documentos de `mapeamento_apis/` foram escritos antes dos esclarecimentos de 22/12/2026 e não foram atualizados. A fonte de verdade operacional é o par `roe_scope.yaml` + gates.

Tratamento na interface:
- Um `Callout` de nível `warn` em `/` e em `/escopo` enuncia a contradição, cita as duas fontes por nome e declara qual prevalece e por quê
- Nenhum dos dois textos é removido do acervo
- A contradição é listada em `/dados` como observação de consistência documental

---

## 10. Segregação de segredos

| Item | Regra |
|---|---|
| `.env` | Criado com `ROE001_CRYPTO_SECRET_KEY=` vazio, permissão 600, ignorado pelo git. O valor real não está no acervo |
| `.env.example` | Só o nome da variável, versionável |
| `recon/evidence/` | Fica em disco, ignorado pelo git; a interface indexa por metadado (nome, hash, tamanho), nunca transcreve conteúdo |
| `*.log` | Ignorado pelo git; o conteúdo do `requests.log` é convertido em dados estruturados sem cabeçalhos nem tokens |
| Interface | Exibe metadados de D-001/D-002; nunca um valor |
| Testes | Varredura por padrão de segredo em todos os arquivos gerados |

---

## 11. Fora de escopo desta iteração

- Executar qualquer requisição nova contra `alfapte.com` — o acervo é o objeto de leitura, não o alvo
- Publicar a aplicação
- Autenticação de usuários, banco de dados ou API
- Tradução para outros idiomas
- Edição ou anotação persistente de achados
- Renderizar o `.docx` do ROE no browser (o conteúdo já está transcrito em `ROE-001_verificacao_e_rotas_iniciais.md`)

---

## 12. Definição de pronto

O remix está concluído quando um analista que nunca abriu o zip consegue, só pela interface:

1. Dizer se pode testar agora, sob quais limites e até quando
2. Entender o que são O1, O2 e O3 e em que pé cada um está
3. Ver os 348 endpoints e filtrar até o que interessa sem abrir um CSV
4. Explicar como o cliente se comunica com as APIs e onde estão as defesas
5. Ler o que a campanha Grupo A fez, o que retornou e o que isso significa
6. Saber o que falta provar e o que bloqueia cada passo
7. Localizar o que é sensível e como está guardado

E quando nenhum dado útil do acervo tiver sido descartado, camuflado ou escondido atrás de um leitor de arquivos.

---

## 13. Composição visual por rota

Descrição de nível de leiaute. Serve de contrato para a construção: o que aparece, em que ordem e com que hierarquia.

### 13.1 `/` — Sala de situação

```text
┌──────────────────────────────────────────────────────────────┐
│  FAIXA DE STATUS (linha única, fundo surface)                │
│  ROE REV 2 · APROVADO   |   Janela 07/11/26 → 18/02/27       │
│  Fuso BRT   |   Sem conta: executado   |   Autenticado: aguarda tokens │
├──────────────────────────────────────────────────────────────┤
│  [Callout warn] Contradição documental — 2 fontes, 1 prevalece │
├──────────────────────────────────────────────────────────────┤
│  OBJETIVOS (3 cartões, largura igual, estado no topo)        │
│  O1 não comprovado   O2 não comprovado   O3 sem baseline N    │
├──────────────────────────────────────────────────────────────┤
│  NÚMEROS-CHAVE (faixa densa, monoespaçada, tabular)          │
│  348 endpoints · 5 serviços · 383 callsites · 241 cobertos   │
│  140 rotas frontend · 250 requisições · 11 sondas            │
├──────────────────────────────────────────────────────────────┤
│  MAPA DOS SERVIÇOS (5 linhas)                                │
│  stats  ▓▓▓▓▓▓▓▓▓░ 109/125   155 total                       │
│  ...                                                         │
├──────────────────────────────────────────────────────────────┤
│  ÚLTIMA EXECUÇÃO (resumo das 11 sondas + leitura)            │
└──────────────────────────────────────────────────────────────┘
```

### 13.2 `/escopo`

Blocos empilhados, cada um com título e corpo curto: objetivos com condição de parada; janela e fuso com a regra literal; taxa e limites; allowlist (5 hosts verdes) e fora de escopo (5 hosts vermelhos) lado a lado; política de contas; proibições em lista; entregável e contato de urgência em rodapé.

### 13.3 `/superficie`

```text
[ busca........................ ]  [serviço ▾] [prioridade ▾] [objetivo ▾] [método ▾] [cobertura ▾]
348 de 348 endpoints
────────────────────────────────────────────────────────────────
serviço  path                        métodos      prior  obj    callsite
stats    /course/lessons             GET          P1     O1/O2  ● 2
...
────────────────────────────────────────────────────────────────
[ hosts autorizados e fora de escopo ]   [ 140 rotas de frontend ]
```

A linha de endpoint é clicável e abre o detalhe com os callsites associados (arquivo, método, trecho truncado).

### 13.4 `/protocolo`

Fluxo vertical numerado (guard → admin/partner → headers → wrapper → resposta), cada etapa um `FlowStep` com o comportamento e a consequência operacional. Abaixo: tabela de armazenamento de tokens, bloco de 401/refresh, bloco de 429/captcha, SSE, uploads, e um bloco final "diferenças do site Next.js".

### 13.5 `/campanha`

Candidatos A1–A4 em cartões (endpoint, payload, sinal forte, contraprova). Em seguida a sequência das 11 sondas em tabela ordenada, com status colorido por classificação e a leitura abaixo: `401 é controle negativo, não prova`. Depois: baseline B1–B3, plano autenticado de 7 GETs, e os dois gates com seus 6 checks.

### 13.6 `/hipoteses`

Três grupos (O1, O2, O3), cada um com suas hipóteses em linha: ID, enunciado, o que exige para provar, estado. Abaixo o fluxo macro R0–R7 em `FlowStep`, e as dependências operacionais de O3 em destaque.

### 13.7 `/dados`

Cartões D-001 e D-002 no topo. Depois: regras de segregação, tabela "o que é gravado" por artefato, sinais de parada e incidente, e o índice do acervo com contagens por tipo e por núcleo.
