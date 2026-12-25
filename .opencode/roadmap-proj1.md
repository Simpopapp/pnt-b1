# Roadmap — PENTEST-ROE-001 · Console de Leitura do Pentest

> **Pilar 3 de 3.** Fases em ordem de dependência. Só avance quando a linha de Gates da fase anterior passar.
> Precedência: escopo em `project1.md` > `prd-project1.md` > este arquivo. No "como", o PRD manda.

## F0 — Fundação do acervo
- [x] Extrair o zip para `pentest/` e proteger `.env`, evidência bruta, `*.log` e `*.zip` no `.gitignore`
- [x] Criar `.env` (600, valor vazio) + `.env.example`, e registrar a regra de segredos em `AGENTS.md`
- **Gates:** 543 arquivos em disco ✓ · zip presente ✓ · `git status` sem evidência bruta nem `.env` ✓

## F1 — Camada de dados
- [x] Escrever `scripts/build-pentest-data.ts` e gerar os 9 módulos de `src/data/`
- [x] Testes de contagem, classificação de sonda e varredura de segredo
- **Gates:** 348 endpoints ✓ · 383 callsites ✓ · 10 hosts (5 autorizados) ✓ · 140 rotas ✓ · 250 requisições ✓ · 29 rotas iniciais ✓ · soma por serviço correta ✓ · 241 com callsite / 67 sem ✓ · 11 sondas (1×200, 10×401, 0 fortes) ✓ · zero segredo na saída ✓ · 15 testes verdes ✓

## F2 — Casca e design system
- [x] Paleta de sala de situação em `styles.css`, fontes por `<link>` no `head()`, `__root.tsx` com `class="dark"`
- [x] Primitivos: `SideNav`, `PageHeader`, `StatCard`, `StatusPill`, `DataTable`, `FilterBar`, `SectionCard`, `Callout`, `FlowStep`
- **Gates:** `/` sem placeholder ✓ · fontes por `<link>` ✓ · sem cor hardcoded ✓ · navegação em todas as 7 rotas ✓

## F3 — Sala de situação (`/`)
- [x] Faixa de status, callout de contradição, 3 cartões de objetivo, números-chave
- [x] Mapa dos 5 serviços e resumo das 11 sondas
- **Gates:** todo número deriva de `src/data/` ✓ · contradição visível com as duas fontes nomeadas ✓ · `head()` próprio ✓

## F4 — Escopo (`/escopo`)
- [x] Objetivos com condição de parada, janela/fuso, taxa e limites
- [x] Allowlist (5) e fora de escopo (5), política de contas, proibições, entregável e contato
- **Gates:** 5+5 hosts corretos ✓ · regra literal da janela explícita ✓ · `head()` próprio ✓

## F5 — Superfície (`/superficie`)
- [x] Explorador dos 348 endpoints com busca e 5 facetas, com detalhe de callsites
- [x] Tabelas de hosts e de 140 rotas de frontend
- **Gates:** filtro nunca some dado sem declarar o recorte ✓ · contador vivo (18 de 348 em "course") ✓ · detalhe abre com callsites ✓ · `head()` próprio ✓

## F6 — Protocolo (`/protocolo`)
- [x] Fluxo do wrapper `vy`, interceptores de requisição e de resposta, tabela de tokens
- [x] 401/refresh, 429/captcha, SSE, uploads e diferenças do site Next.js
- **Gates:** nenhuma credencial renderizada ✓ · implicações para a fase ativa presentes ✓ · `head()` próprio ✓

## F7 — Campanha (`/campanha`)
- [x] Cartões A1–A4, sequência das 11 sondas e leitura de `401` como controle negativo
- [x] Critérios de prova/contraprova, baseline B1–B3, plano autenticado e os dois gates
- **Gates:** 11 sondas em ordem com classificação ✓ · modo autenticado marcado "não executado" ✓ · `head()` próprio ✓

## F8 — Hipóteses (`/hipoteses`)
- [x] H1.1–H1.4, H2.1–H2.3, H3.1–H3.3 com o que exigem e seu estado
- [x] Fluxo macro R0–R7 e dependências operacionais de O3
- **Gates:** O3 sem `N` exibe "baseline não informado", nunca 0% ✓ · `head()` próprio ✓

## F9 — Dados (`/dados`)
- [x] Cartões D-001/D-002, regras de segregação, o que é gravado e sinais de parada
- [x] Índice do acervo por tipo e por núcleo
- **Gates:** nenhum valor de segredo ✓ · contradição listada ✓ · markdown cru removido dos valores ✓ · `head()` próprio ✓

## F10 — Verificação final
- [x] `build:data` determinístico, testes verdes e build sem erros
- [x] 7 rotas navegáveis sem erro de console e varredura de segredo em `src/`
- **Gates:** build OK ✓ · 15 testes verdes ✓ · 7 rotas limpas, zero erro de console ✓ · zero segredo em `src/` ✓ · mobile 390px sem transbordo de página ✓ · roadmap com todos os gates marcados ✓
- [x] Remix 2026-12-22: `build:data` estava quebrado. O gerador lia `recon/requests.log`, um `*.log` ignorado pelo git que não sobrevive ao remix, então `src/data/` ficou órfão da sua única fonte. A transcrição das 250 requisições foi regravada como artefato versionado em `recon/results/requests.jsonl`, o gerador passou a preferi-la (com fallback ao log original) e o script `build:data` foi ligado no `package.json`.
- **Gates do remix:** `bun run build:data` verde ✓ · 348 endpoints / 383 callsites / 10 hosts / 140 rotas / 250 requisições / 29 rotas iniciais / 11 sondas / 2 achados ✓ · saída idêntica ao `src/data/` exceto o carimbo `geradoEmUtc` e a linha de fonte ✓ · 15 testes verdes ✓ · 7 rotas com conteúdo e zero erro de console ✓

---

**Próximo remix:** N=1 concluído e re-verificado neste remix. O vigente passa a ser `project2.md`, ainda inexistente — coletar seu conteúdo com o usuário antes de planejar os outros dois pilares.
