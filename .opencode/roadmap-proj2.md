# Roadmap — Projeto 2 · Demonstração de evidências

## F0 — Pilares, triagem e segurança
- [x] Confirmar projeto vigente, escopo GET e evidências reais disponíveis.
- [x] Criar PRD com triagem integral e critérios A2/A4/A1/A3.
- [x] Remover senha do planejamento versionado, sem transferi-la ao app.
- **Gates:** 348 endpoints triados; 11 sondas históricas; tokens de sessão ausentes; nenhum teste novo no alvo.

## F1 — Contrato de evidências
- [x] Criar definições de candidatos e interpretação conservadora testável.
- [x] Derivar contagens, baseline pendente e logs sem duplicar o acervo.
- **Gates:** 23 testes de interpretação/rastreabilidade verdes; nenhum histórico 401 classificado como bypass.

## F2 — Demonstração no console
- [x] Criar /demonstracao, seleção de candidato e sessão honesta.
- [x] Exibir logs reais abaixo da sessão e link ao inventário integral.
- **Gates:** quatro seleções exercitadas no navegador; status/hash correspondentes; nenhuma simulação ou chamada ao alvo.

## F3 — Verificação local
- [x] Rodar testes existentes e novos; verificar typecheck.
- [x] Conferir desktop, mobile, seleção, reload e ausência de erros.
- **Gates:** 38 testes verdes em 3 arquivos; build OK em 25/12/2026 03:07:35 UTC; desktop 1280×1800 e mobile 390px; reload/ligação ao inventário verificados; zero erros e zero chamadas ao alvo.

## F4 — Execução autenticada real (dependência externa)
- [ ] Receber tokens de teste e confirmação explícita para o harness GET.
- [ ] Observar B1–B3; interromper se não estiverem limpos.
- [ ] Executar prova mínima, sanitizar artefatos e verificar consumo real separadamente de acesso.
- **Gates:** não concluído; senha não substitui tokens, listagem não prova O2.

**Próximo remix:** F4 aguarda tokens de sessão de teste e confirmação explícita. F0–F3 concluídas; a demonstração autenticada ponta a ponta não está concluída. Novo planejamento pode ser coletado como project3, sem execução até novo gatilho. Não publicar nem ativar monitor.
