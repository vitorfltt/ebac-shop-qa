# Evidências automatizadas

## Execução final — dez cenários

Resultado geral: dez cenários executados, sete aprovados e três reprovados
(70% de aprovação). CT05, CT07 e CT09 falharam na validação do contador do
cabeçalho e estão relacionados ao BUG-001. A causa raiz não foi identificada.

- [Resultado da execução final](execucao-final/resultado-execucao.png) —
  resumo dos dez testes no relatório do Playwright.
- **CT05 — Remoção total:** [captura](execucao-final/CT05-BUG-001.png) ·
  [contexto de erro](execucao-final/CT05-error-context.md).
- **CT07 — Alteração de quantidade:** [captura](execucao-final/CT07-BUG-001.png) ·
  [contexto de erro](execucao-final/CT07-error-context.md).
- **CT09 — Remoção parcial:** [captura](execucao-final/CT09-BUG-001.png) ·
  [contexto de erro](execucao-final/CT09-error-context.md).

O GitHub Actions também disponibilizou o relatório HTML completo. Ele não foi
versionado. Nenhum trace foi publicado na execução final.

## Histórico — terceira execução

Os arquivos abaixo pertencem à execução anterior de cinco cenários e são
mantidos como histórico, separados das evidências finais:

- [resultado-execucao.png](resultado-execucao.png) — resultado dos cinco
  cenários da terceira execução do GitHub Actions.
- [BUG-001.png](BUG-001.png) — captura da inconsistência de CT05 naquela
  execução.
- [BUG-001-error-context.md](BUG-001-error-context.md) — contexto da falha de
  CT05 naquela execução.

Na terceira execução, CT01–CT04 foram aprovados e CT05 foi reprovado: quatro
aprovados e um reprovado, equivalentes a 80% de aprovação. O produto foi
removido e a mensagem de carrinho vazio apareceu, mas o contador permaneceu em
1 durante cinco segundos e 14 verificações, embora a asserção esperasse 0.

## Segurança e BUG-001

Os screenshots e contextos de erro finais foram revisados; não foram
identificados cookies, tokens, credenciais, endereços de e-mail ou telefones.
O conteúdo das capturas mostra a interface da loja e os resultados dos testes.
O relatório HTML completo não foi incluído nesta pasta.

O trace `BUG-001-trace.zip` da execução anterior foi preservado localmente,
mas não é versionado porque contém registros de cookies em requisições HTTP.
Consulte [o relatório de defeitos](../../docs/relatorio-de-defeitos.md) para a
descrição das manifestações de CT05, CT07 e CT09.
