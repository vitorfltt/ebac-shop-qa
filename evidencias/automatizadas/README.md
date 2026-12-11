# Evidências automatizadas

## Evidências da terceira execução

- [resultado-execucao.png](resultado-execucao.png) — resultado dos cinco
  cenários da terceira execução do GitHub Actions.
- [BUG-001.png](BUG-001.png) — captura da inconsistência observada após a
  remoção do produto no CT05.
- [BUG-001-error-context.md](BUG-001-error-context.md) — contexto da falha
  automatizada do CT05.

Na terceira execução, CT01, CT02, CT03 e CT04 foram aprovados e CT05 foi
reprovado: quatro aprovados e um reprovado, equivalentes a 80% de aprovação.
No CT05, o produto foi removido e a mensagem de carrinho vazio apareceu, mas o
contador permaneceu em 1 durante cinco segundos e 14 verificações, embora a
asserção esperasse 0. A causa raiz ainda não foi identificada.

## Relação com CT05 e BUG-001

O CT05 valida a remoção do único produto e espera que o contador seja atualizado
para zero sem recarregar a página. O defeito está documentado como BUG-001 em
[`docs/relatorio-de-defeitos.md`](../../docs/relatorio-de-defeitos.md).

O trace completo `BUG-001-trace.zip` foi preservado localmente, mas não será
versionado porque contém registros de cookies em requisições HTTP. A regra
específica está registrada no `.gitignore`.

## Abrir o trace local

Na raiz do projeto, execute:

```text
npx playwright show-trace "evidencias/automatizadas/BUG-001-trace.zip"
```
