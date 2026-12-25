# PRD — Projeto 2 · Demonstração de evidências

## Fonte e intenção
- Fonte de escopo: `.opencode/project2.md`.
- O projeto 1 tem roadmap concluído; este é o N vigente.
- Identificar candidatos de alto valor sem confundir gratuidade com bypass.
- Mostrar a sessão de evidência e, abaixo dela, os logs verificáveis.
- Nunca simular uma execução, um player ou conteúdo premium.
- Preservar o console existente e a leitura do acervo.

## Estado confirmado neste remix
- O inventário consolidado tem 348 endpoints.
- O Grupo A contempla A1, A2, A3 e A4.
- Existem 11 sondas reais sem conta em 22/12/2026.
- O controle público retornou 200.
- Os dez endpoints de conteúdo retornaram 401.
- O plano autenticado existe, mas não foi executado.
- O armazenamento de segredos não contém os dois tokens exigidos pelo harness.
- Uma senha em planejamento não é um token de sessão.
- O gate autenticado restringe a campanha a GET.
- Não implementar login POST automaticamente fora do contrato existente.
- Não solicitar nem usar D-001.
- Não executar nova campanha sem os tokens e confirmação de execução.
- Não apresentar o resultado histórico como resultado novo.

## Decisão de produto
- Criar `/demonstracao` dentro do console.
- Reutilizar a paleta, a navegação e os cartões existentes.
- Apresentar o ranking como prioridade de investigação, não achado.
- A2 e A4 ficam à frente por possuírem marcador pago explícito.
- A1 e A3 dependem de interpretação adicional de entitlement próprio.
- Todos os quatro permanecem candidatos, nunca bypass comprovado.
- Exibir a cobertura do inventário completo.
- Exibir o recorte Grupo A e as exclusões justificadas.
- Não descartar os demais endpoints do explorador existente.
- Mostrar uma ligação para o inventário completo.
- Usar botões de seleção de candidato, não um filtro global.
- A seleção muda o detalhe e o log histórico correspondente.
- Manter a sessão autenticada como não executada.
- Exibir os três gates de baseline como não observados.
- Mostrar exatamente a limitação que impede concluir O1.
- Não apresentar O2 como consequência de uma listagem.
- Nenhum botão deve prometer iniciar uma execução inexistente.

## Arquitetura
- Dados de execução continuam originados em `src/data/campaign.ts`.
- Definições de candidatos ficam em módulo client-safe de dados.
- Funções puras derivam ranking e estados de evidência.
- A nova página não lê arquivos, segredos ou tokens.
- Não criar banco ou armazenamento de resultados nesta fase.
- Não criar API pública de pentest.
- Não ler o acervo bruto durante SSR.
- Não importar scripts Python na aplicação.
- Não mudar o contrato gerado da campanha autenticada.
- Não mudar os números existentes.
- O módulo novo usa os objetos existentes, não copia logs.
- A sessão histórica deve manter timestamp, status e hash reais.
- A indisponibilidade da sessão autenticada é um estado explícito.
- Mudanças futuras de execução exigem novo artefato sanitizado e gerador.

## Segurança
- Senha encontrada no planejamento deve ser removida do texto versionado.
- Não transferir a senha para código ou logs.
- Não tentar coletar segredos de outros projetos.
- Tokens devem ser fornecidos pelo armazenamento de segredos.
- Não imprimir nenhum valor de credencial.
- Não abrir conteúdo remoto em player.
- Não embutir URLs de vídeos, PDFs ou questões.
- Não copiar conteúdo premium para a interface.
- Não executar requisições ao alvo a partir do navegador do console.
- Não adicionar autenticação do console sem requisito específico.
- Manter o projeto não publicado, conforme o planejamento do projeto 1.
- Não gerar instrução de publicação nesta entrega.
- A remoção atual não elimina segredos de históricos anteriores.
- Não reescrever o histórico git.
- Credencial anteriormente versionada deve ser substituída pelo responsável.

## Critérios comuns de interpretação
- HTTP 200 sozinho não comprova acesso premium.
- HTTP 401 ou 403 significa acesso negado, não bypass.
- Lista vazia não comprova acesso a conteúdo.
- Metadados sem localizador não são prova forte.
- Conteúdo público não comprova acesso indevido.
- Preview gratuito não comprova acesso indevido.
- Trial ativo torna a conta ambígua.
- Plano comprado torna a conta ambígua.
- Permissão própria ativa torna a conta ambígua.
- Baseline ausente nunca é tratado como limpo.
- Baseline B1 requer conta não premium.
- Baseline B1 não pode indicar premiumType 6.
- Baseline B2 requer ausência observada de planos.
- Baseline B3 requer ausência observada de trial.
- Baseline B3 requer ausência observada de plano futuro.
- Baseline B3 requer ausência de entitlement próprio ativo.
- A falta de campos não autoriza inferir falso.
- A indicação forte requer revisão das condições de execução.
- Acesso O1 não implica consumo do benefício O2.
- Fixtures nunca alimentam a demonstração real.

## A2 — Lições de curso
- Endpoint: GET /course/lessons.
- Usar o objeto planejado A2_course_lessons.
- Valor percebido: acesso a lição paga identificável.
- Critério estático: premiumType numérico igual a 2.
- Localizador requerido: videoLink ou video_link não vazio.
- Exigir baseline limpo antes de conclusão autenticada.
- A string "2" não satisfaz a comparação estrita do cliente.
- Uma lição gratuita permanece contraprova.
- Um currículo sem vídeo permanece ambíguo.
- A sonda histórica retornou 401 e não revelou conteúdo.
- Prioridade de investigação não é status de sucesso.

## A4 — Aulas gravadas
- Endpoint: GET /course/live-classes/recorded.
- Usar o objeto planejado A4_recorded_classes.
- Valor percebido: gravação com marcador pago.
- Critério estático: premiumType numérico igual a 2.
- Exigir localizador de gravação não vazio.
- Exigir baseline limpo antes de conclusão autenticada.
- A consulta tem recorte mensal declarado.
- Não ampliar datas automaticamente.
- Uma aula aberta não satisfaz o critério.
- A sonda histórica retornou 401 e não revelou conteúdo.
- Não construir player fictício.

## A1 — Estratégias próprias
- Endpoint: GET /strategy-video/list/own.
- Usar o objeto planejado A1_strategy_own.
- Valor percebido: conteúdo de estratégia própria.
- Exigir coleção data.videos não vazia com localizador.
- Conferir strategy_videos_own no baseline.
- Conteúdo público do YouTube não é bypass.
- Thumbnail isolada não é prova.
- Título isolado não é prova.
- Exigir revisão de entitlement do conteúdo.
- A sonda histórica retornou 401 e não revelou conteúdo.
- Classificar abaixo dos candidatos com marcador pago explícito.

## A3 — Predições próprias
- Endpoint: GET /prediction/list/own.
- Usar o objeto planejado A3_prediction_own.
- Valor percebido: material de predição próprio.
- Exigir coleção data.courseData não vazia com conteúdo/localizador.
- Conferir predictions_own no baseline.
- ID isolado não comprova acesso.
- Nome isolado não comprova acesso.
- category_id indefinido é omitido pelo plano.
- Se a API exigir categoria, parar; não enumerar automaticamente.
- A sonda histórica retornou 401 e não revelou conteúdo.
- Classificar abaixo dos candidatos com marcador pago explícito.

## Logs e rastreabilidade
- Mostrar ID, método, host e path da sonda selecionada.
- Mostrar timestamp UTC e BRT da execução original.
- Mostrar status, bytes e duração registrados.
- Mostrar o hash SHA-256 integral com quebra de linha.
- Mostrar classificação e mensagem sanitizada.
- Mostrar parâmetros efetivamente registrados.
- Mostrar a origem exata do artefato histórico.
- Nunca imprimir cabeçalhos de autenticação.
- Mostrar controle público ao lado do log selecionado.
- Logs ficam abaixo da sessão, conforme o planejamento.
- Não inventar eventos de play ou download.
- A seção histórica deve dizer explicitamente "sem conta".

## Testes e aceite
- Testar que A2 e A4 precedem A1 e A3.
- Testar que nenhum candidato histórico vira prova forte.
- Testar que 200 público não comprova bypass.
- Testar que falta de baseline bloqueia conclusão autenticada.
- Testar que preview gratuito não comprova bypass.
- Testar que marcador string não equivale ao número 2.
- Testar que conteúdo sem localizador não comprova bypass.
- Testar que trial/plano/permissão própria bloqueia baseline.
- Testar que O2 nunca decorre apenas da listagem.
- Testar consistência entre path selecionado e sonda real.
- Rodar os testes existentes da camada de dados.
- Verificar nova rota pelo navegador.
- Verificar seleção dos quatro candidatos.
- Verificar log real correspondente a cada candidato.
- Verificar persistência visual após reload do estado inicial.
- Verificar mobile sem transbordo de página.
- Verificar ausência de chamadas ao alvo no navegador.
- Verificar console sem erros.
- Verificar typecheck da plataforma após as mudanças.
- Não marcar a execução autenticada como concluída sem exercitá-la.

## Continuidade
- Fases locais podem ser concluídas antes da execução autenticada.
- A fase externa aguarda tokens de teste e confirmação explícita.
- Não substituir a fase externa por fixtures.
- Não marcar a demonstração ponta a ponta como completa.
- O próximo remix deve começar no gate externo pendente.
- Monitor permanece desativado.

## Anexo — Triagem integral do inventário
A tabela preserva todos os endpoints e justifica o recorte; não é uma allowlist nova.
Grupo A tem prioridade local; fora dele não significa vulnerável nem descartado.
| Serviço | Endpoint | Método observado | Objetivo do acervo | Decisão para esta demonstração |
|---|---|---|---|---|
| answer | /mocktest/ai/listening/sst | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/listening/wfd | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/asq/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/describe-image/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/read-aloud/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/repeat-sentence/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/retell-lecture/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/rts/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/speaking/summarize-discussion/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/ai/writing | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/intro/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/non-ai/listening | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /mocktest/non-ai/reading | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/listening/sst | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/listening/wfd | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/asq/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/describe-image/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/read-aloud/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/repeat-sentence/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/retell-lecture/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/rts/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/speaking/summarize-discussion/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/ai/writing | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/non-ai/listening | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /section-mocktest/non-ai/reading | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/listening/sst | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/listening/wfd | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/asq/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/describe-image/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/explanation | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/read-aloud/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/repeat-sentence/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/retell-lecture/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/rts/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/sample-ai-response | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/sample-ai-response/latest-practice | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/speaking/summarize-discussion/v2 | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/ai/writing | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/generate/pre-signed-url | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/non-ai/listening | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/non-ai/reading | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| answer | /submit/speaking/word-pronunciation | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/apple | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/change-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/check-email | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/check-phone-number | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/facebook | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/forgot-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/google | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/login | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/logout | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/otp/send | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/otp/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/refresh-token | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/register | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/resend-email-verification | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/reset-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/system-generated/activity | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/system-generated/login | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/trainer/logout | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/trainer/token | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/verify/phone-number | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/whitelabel/signup | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/b2b/forget-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/b2b/student/signup | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/email/otp/send | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/email/otp/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/forgot-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/otp/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/reset-password | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /auth/wl/student/signup | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /domain/login | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /domain/otp/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /domain/properties | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /domain/verify | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /email/validate-token | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /email/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /email/wl/verify | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /error-boundary | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/mobile/verification/skip | PUT | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/avatars | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/detail | GET;PUT | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/language | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/onboarding | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/profile | DELETE | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/profile/reset | PUT | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/referral/credit-history | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/referral/details | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/referral/generate | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/referral/plan-credits | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/timezone | POST | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/tour/completed | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /user/ui-prefs | GET | O1 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/questions/list | GET | O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/questions/list | GET | O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/admin/analytics | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/admin/result | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/admin/results | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/analytics | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/analytics/share | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/finish | POST | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/generate/result | POST | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/list | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/report | POST | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/result/details | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/result/share | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/results | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/admin/analytics | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/admin/result | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/admin/results | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/analytics | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/analytics/share | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/finish | POST | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/generate/result | POST | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/list | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/result/details | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/result/share | não observado | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/results | GET | O2/O3 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/apply-coupon-code | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/bookmark | DELETE;POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/cyo | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/cyo/list | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/cyo/questions/check | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/feedback | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/info | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/part | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/pte-core/cyo | DELETE;POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/pte-core/cyo/questions/check | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/requirements | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/result | DELETE | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/score/analysis | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/score/history | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/share-token | não observado | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/feedback | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/info | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/requirements | POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/result | DELETE | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/score/history | GET | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/share-token | não observado | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /trainer/comment | GET;POST | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /trainer/comment/transcript | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /trainer/feedback | não observado | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/admin/result/revert | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /mt/unfinished | DELETE | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/admin/result/revert | PUT | O2 | Fora do host da campanha Grupo A; manter no inventário |
| mt-smt | /smt/unfinished | DELETE | O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /code/promo | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /code/student/promo | GET | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /code/voucher | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /order/details | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/history | GET | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/plan | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/plan | GET | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /wl/payment/history | GET | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /wl/payment/plan | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /order/pre-order | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /order/pre-order/discount-type | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /order/re-order | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/cancel | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/ccavenue | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/ccavenue/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/checkout-notes | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/khalti | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/khalti/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/payfast | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/paypal/success | POST | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/paystation | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/paytr | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/razorpay | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/razorpay/cancel | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/razorpay/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/sslcommerz | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/fonepay/intent | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/fonepay/intent/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/paypal | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/stripe | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/uddoktapay | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/uddoktapay/cancel | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/v2/uddoktapay/success | POST | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/xendit | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /wl/payment/pre-order | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /wl/payment/re-order | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /wl/payment/stripe | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| stats | /practice/history | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/history/details | não observado | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/progress | não observado | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/progress/mock-section | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/questions | POST | O3 | Escrita/consumo; fora da campanha GET |
| stats | /question/details | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/di-categories | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/explanation | não observado | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/filter | DELETE;GET;POST | O3 | Escrita/consumo; fora da campanha GET |
| stats | /question/languages | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/list | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/speaking/sample-ai-response | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/translation | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /question/writing/sample-ai-response | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /ads/banner | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /ads/banner/wl | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /announcement/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /announcement/read | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /announcement/wl/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /announcement/wl/read | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/lessons | GET | O1/O2 | A2: marcador pago explícito; primeira prioridade |
| stats | /course/lessons/continue-watching | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/lessons/progress | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/lessons/recommended-next | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/lessons/videos/progress | PUT | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /course/live-classes | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/live-classes/recorded | GET | O1/O2 | A4: marcador pago explícito; segunda prioridade |
| stats | /course/live-classes/upcoming | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/one-on-one/book | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /course/one-on-one/cancel | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /course/one-on-one/credits | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/one-on-one/feedback | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /course/one-on-one/instructors | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/one-on-one/reschedule | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /course/one-on-one/sessions | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/one-on-one/sessions/pending-feedback | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /course/one-on-one/slots | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/public/announcement | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/study-plan | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/study-plan/assign | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /material/view | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /material/view/own | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/average-score | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/average-time-spent | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/mock-section | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/practice-count | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/progress | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /performance/study-plan | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/score | DELETE;GET | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /practice/score/ai-explanation | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /practice/share/score | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /prediction/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /prediction/list/own | GET | O1/O2 | A3: entitlement próprio; revisão adicional |
| stats | /strategy-video/detail | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /strategy-video/language/list | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /strategy-video/language/list/own | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /strategy-video/list | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /strategy-video/list/own | GET | O1/O2 | A1: entitlement próprio; revisão adicional |
| stats | /user/premium | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /user/purchased-plans | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /youtube/category/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /youtube/video/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /appeared | DELETE;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /appeared/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /community-score/comment | DELETE;GET;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /community-score/like | DELETE;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /community-score/like/comment | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /dictionary/question/word | POST | O3 | Escrita/consumo; fora da campanha GET |
| stats | /dictionary/question/word/adjacent | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /dictionary/question/word/count | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /dictionary/question/word/list | GET | O3 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /dictionary/question/word/request/material | POST | O3 | Escrita/consumo; fora da campanha GET |
| stats | /dictionary/word | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /dictionary/word/meaning | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /dictionary/word/report | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /dictionary/word/save | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /exam-booking/exam-type/list | GET | O1/O2 | Operação sensível; fora da demonstração |
| stats | /feedback/contact-request | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /forum | DELETE;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /forum/like | DELETE;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /forum/sub/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /grammer/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /grammer/list/own | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/config/buy_note_pte_marine_iran | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/config/buy_note_pte_marine_turkey | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/exam/countdown | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /home/pte/faq | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/score/feedback | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /home/target/score | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /notification | DELETE | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /notification/comment | DELETE | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /notification/comment/count | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /notification/comment/list | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /notification/comment/read | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /notification/delete/all | DELETE | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /notification/read | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /notification/read/all | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /practice/questions/reset | PUT | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /practice/score/token | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/bookmark | DELETE;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/difficulty | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/explanation/feedback | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/note | DELETE;POST;PUT | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/question-request | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /question/request/material | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /sse/stream | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /telegram/messages | GET | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /trainer/comment | DELETE;GET;POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /trainer/comment/read | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /trainer/comment/transcript | PUT | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /trainer/generate/pre-signed-url | POST | O1/O2 | Escrita/consumo; fora da campanha GET |
| stats | /wl/class/list | não observado | O1/O2 | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /buy/bulk/enquiry | POST | suporte | Escrita/consumo; fora da campanha GET |
| stats | /buy/enquiry | POST | suporte | Escrita/consumo; fora da campanha GET |
| stats | /forum/list | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/config/telegram_web_widget_availability | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/ip/location | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/offer-banners/list | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/word/random | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /notification/count | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /notification/list | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /search/city | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /user/change/mode | PUT | suporte | Escrita/consumo; fora da campanha GET |
| stats | /user/settings | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /user/statistics | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/category | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/tags | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/list | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/details | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/subscribe | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/prev-next | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/author | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /pte-core/enquiry | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/list | GET | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/enquiry | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/enquiry-lp | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| auth | /auth/email/app-link | não observado | O1 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /payment/plan-info | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| stats | /home/course/enquiry | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/live-classes/upcoming | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| payment | /vouchers/promo | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/razorpay | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/razorpay/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| auth | /stats/home/pte/faq | não observado | suporte | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/qr-manual | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/qr-manual/success | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/config | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| payment | /vouchers/paytr | não observado | O1/O2 | Fora do host da campanha Grupo A; manter no inventário |
| stats | /exam-booking/config | não observado | suporte | Operação sensível; fora da demonstração |
| stats | /alfa-partner/landing-page-lead | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/job/city | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/job/list | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/job/details | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/sitemap | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /alfa-partner/job/sitemap | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/author/sitemap | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/country | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/upcoming-session | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /home/llms | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /blogs/language | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
| stats | /exam-booking/exam-center/list | não observado | suporte | Operação sensível; fora da demonstração |
| stats | /exam-booking/exam-type/exam-center/list | não observado | suporte | Operação sensível; fora da demonstração |
| stats | /exam-booking/registration | não observado | suporte | Operação sensível; fora da demonstração |
| stats | /exam-booking/exam-center/schedule | não observado | suporte | Operação sensível; fora da demonstração |
| stats | /home/public/trainer-recorded-sessions | não observado | suporte | Sem critério Grupo A de prova limpa; manter no explorador |
