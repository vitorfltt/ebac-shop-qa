# EBAC Shop — QA Automation

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js 24](https://img.shields.io/badge/Node.js-24-339933?style=flat&logo=node.js&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI-2088FF?style=flat&logo=githubactions&logoColor=white)
![Page Object Model](https://img.shields.io/badge/Pattern-Page_Object_Model-555555?style=flat)

Desafio técnico de automação de testes Frontend para a loja EBAC Shop. O projeto
automatiza cenários de produto, carrinho e checkout com Playwright e JavaScript.

Repositório: [github.com/vitorfltt/ebac-shop-qa](https://github.com/vitorfltt/ebac-shop-qa)  
Aplicação: [lojaebac.ebaconline.art.br](https://lojaebac.ebaconline.art.br/)

## 1. Apresentação do projeto

O projeto reúne automação funcional de interface, documentação BDD, cobertura
de requisitos, análise de riscos e registro de defeitos para o desafio técnico
EBAC Shop.

## 2. Objetivo

Automatizar a jornada de compra até a etapa de checkout que pode ser validada
com segurança, verificar regras de negócio de variações, estoque, quantidade e
valores, identificar inconsistências e documentar a qualidade observada.

O cenário principal termina antes do envio do pedido. Os testes não criam
pedidos nem realizam pagamentos.

## 3. Tecnologias utilizadas

| Tecnologia | Finalidade no projeto |
|---|---|
| Playwright | Automação de navegador e execução dos testes funcionais de interface. |
| JavaScript | Linguagem dos testes, Page Objects e dados; os arquivos de teste usam CommonJS. |
| Node.js | Ambiente de execução e gerenciamento das dependências JavaScript. O workflow usa Node.js 24. |
| Page Object Model | Organização dos elementos e ações das páginas em `pages/`, reutilizados pelos cenários. |
| Gherkin | Documentação BDD dos comportamentos em português. Os arquivos `.feature` não são executados pelo framework. |
| GitHub Actions | Execução automatizada em CI, publicação do relatório e disponibilização de evidências como artefatos. |
| Git e GitHub | Versionamento e hospedagem do projeto e do workflow. |
| GitHub Copilot | Apoio à elaboração e revisão da automação e da documentação. |
| Playwright MCP | Exploração da aplicação no navegador, inspeção de elementos e apoio à investigação de comportamentos. Não é o executor dos testes automatizados. |

Os arquivos Gherkin são documentação de comportamento; Cucumber não é utilizado
como ferramenta de execução.

## 4. Estrutura do projeto

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── .vscode/
│   └── mcp.json
├── docs/
│   ├── features/
│   │   ├── carrinho.feature
│   │   ├── checkout.feature
│   │   └── produto.feature
│   ├── analise-de-riscos.md
│   ├── cenarios-criticos.md
│   ├── cobertura-de-testes.md
│   ├── investigacao.md
│   └── relatorio-de-defeitos.md
├── evidencias/
│   └── automatizadas/
│       ├── README.md
│       ├── BUG-001-error-context.md
│       ├── BUG-001.png
│       ├── resultado-execucao.png
│       └── execucao-final/
│           ├── CT05-BUG-001.png
│           ├── CT05-error-context.md
│           ├── CT07-BUG-001.png
│           ├── CT07-error-context.md
│           ├── CT09-BUG-001.png
│           ├── CT09-error-context.md
│           └── resultado-execucao.png
├── fixtures/
│   └── testData.js
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── HomePage.js
│   └── ProductPage.js
├── tests/
│   ├── cart.spec.js
│   ├── checkout.spec.js
│   └── product.spec.js
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.js
└── README.md
```

- `pages/`: Page Objects da página inicial, produto, carrinho e checkout.
- `fixtures/`: massa de dados fictícia compartilhada pelos testes.
- `tests/`: dez cenários Playwright, CT01 a CT10.
- `docs/`: cenários críticos, riscos, cobertura, defeitos e documentação Gherkin.
- `evidencias/`: capturas e contexto de erro selecionados para consulta. O trace
  com dados sensíveis não está incluído na árvore pública.
- `.github/`: workflow do GitHub Actions.
- `.vscode/`: configuração do servidor Playwright MCP para o ambiente VS Code.

Dependências instaladas, relatórios gerados, arquivos de estado e outras saídas
locais ignoradas pelo Git não estão incluídos na árvore.

## 5. Pré-requisitos e instalação

Requisitos: Git, Node.js 24 e npm.

```bash
git clone https://github.com/vitorfltt/ebac-shop-qa.git
cd ebac-shop-qa
npm ci
npx playwright install chromium
```

No PowerShell do Windows, se a política de execução impedir o uso dos
inicializadores `.ps1`, use os executáveis `.cmd`:

```powershell
npm.cmd ci
npx.cmd playwright install chromium
```

No runner Ubuntu do workflow, o Chromium e as dependências do sistema são
instalados com `npx playwright install --with-deps chromium`.

## 6. Execução dos testes

Na configuração local, o projeto usa Chromium e executa em modo headless por
padrão. O workflow explicita um worker e zero retries.

Executar todos os testes:

```bash
npx playwright test --project=chromium
```

Executar todos em headless, com as opções usadas no CI:

```bash
npx playwright test --project=chromium --workers=1 --retries=0
```

Executar em modo headed:

```bash
npx playwright test --project=chromium --headed --workers=1 --retries=0
```

Executar cada arquivo individualmente:

```bash
npx playwright test tests/checkout.spec.js --project=chromium
npx playwright test tests/product.spec.js --project=chromium
npx playwright test tests/cart.spec.js --project=chromium
```

No PowerShell do Windows, substitua `npx` por `npx.cmd` nos comandos acima.

Abrir o relatório HTML gerado:

```bash
npx playwright show-report
```

Abrir um trace gerado localmente:

```bash
npx playwright show-trace "<caminho-do-trace-local>"
```

Os traces são preservados nas execuções locais quando há falha e ficam
desabilitados no CI por segurança. Substitua o marcador pelo caminho de um trace
local autorizado. O trace relacionado ao BUG-001 contém cookies em requisições
HTTP e não é versionado nem publicado.

## 7. Cenários automatizados

As prioridades são as documentadas em
[`docs/cenarios-criticos.md`](docs/cenarios-criticos.md).

| ID | Cenário | Objetivo | Prioridade | Resultado da execução final |
|---|---|---|---|---|
| CT01 | Jornada de compra até o checkout sem enviar o pedido | Validar a jornada e os valores até a preparação do checkout | Crítica | Aprovado — 7,38 s |
| CT02 | Impedir inclusão sem selecionar variações | Verificar o bloqueio sem tamanho e cor | Alta | Aprovado — 4,07 s |
| CT03 | Impedir inclusão de variação fora de estoque | Verificar o bloqueio da combinação XL/Red indisponível | Alta | Aprovado — 4,92 s |
| CT04 | Validar quantidade mínima do produto | Confirmar que a quantidade não diminui abaixo de uma unidade | Média | Aprovado — 2,89 s |
| CT05 | Remover o único produto do carrinho | Validar remoção e atualização do estado vazio e do contador | Alta | Reprovado — BUG-001 — 14,76 s |
| CT06 | Persistência do carrinho após recarregar a página | Confirmar que itens, quantidades e valores permanecem | Alta | Aprovado — 5,14 s |
| CT07 | Atualização do cabeçalho após alterar a quantidade | Validar contador e valor do cabeçalho sem recarregar | Alta | Reprovado — BUG-001 — 10,15 s |
| CT08 | Inclusão de múltiplos produtos e cálculo do total | Conferir linhas e total geral para dois produtos | Alta | Aprovado — 8,88 s |
| CT09 | Remoção parcial do carrinho | Remover um produto e validar o produto restante | Alta | Reprovado — BUG-001 — 13,99 s |
| CT10 | Quantidade superior ao estoque | Impedir inclusão acima do estoque disponível | Alta | Aprovado — 4,93 s |

## 8. Resultados da automação

| Execução | Total | Aprovados | Reprovados | Ignorados | Flaky | Aprovação |
|---|---:|---:|---:|---:|---:|---:|
| Primeira (5 cenários) | 5 | 2 | 3 | — | — | 40% |
| Segunda (5 cenários) | 5 | 2 | 3 | — | — | 40% |
| Terceira (5 cenários) | 5 | 4 | 1 | — | — | 80% |
| Final (10 cenários) | 10 | 7 | 3 | 0 | 0 | 70% |

![Resultado dos dez cenários na execução final](evidencias/automatizadas/execucao-final/resultado-execucao.png)

Na execução final foram realizados 10 testes: sete aprovados, três reprovados,
nenhum ignorado e nenhum classificado como flaky. A aprovação foi de **70%** e
a duração aproximada, **1 minuto e 20 segundos**. O histórico das três
execuções anteriores é mantido na tabela; seus percentuais são calculados sobre
os cinco cenários então existentes.

As primeiras execuções apresentaram problemas de interação e automação,
incluindo navegação ao carrinho, ambiguidade de locator e sincronização de
variações. Esses problemas não devem ser confundidos com as inconsistências
funcionais reproduzidas na execução final.

Na terceira execução, CT01–CT04 foram aprovados e CT05 reproduziu a
inconsistência do contador ao remover o único produto. Na execução final,
CT05, CT07 e CT09 falharam em verificações do contador do cabeçalho. CT07
superou a falha anterior de interação com o botão Update Cart e chegou à
asserção funcional. Os testes com falhas foram mantidos ativos para preservar
as expectativas corretas, evidenciar defeitos e permitir detectar regressões.

As capturas e os contextos de erro finais estão organizados por cenário em
[evidencias/automatizadas/execucao-final/](evidencias/automatizadas/execucao-final/)
e relacionados no [índice de evidências](evidencias/automatizadas/README.md).

O percentual de aprovação descreve o resultado dos testes executados; não é
percentual de cobertura funcional ou de requisitos.

## 9. Defeito identificado

O **BUG-001 — Cabeçalho do carrinho não reflete as alterações realizadas nos
produtos** reúne três manifestações do sintoma funcional comum, sem afirmar que
tenham a mesma causa raiz:

- **CT05:** o produto foi removido e a mensagem “Seu carrinho está vazio.” foi
  apresentada, mas o contador permaneceu em 1, em vez de 0.
- **CT07:** a quantidade foi alterada de 1 para 2; Update Cart foi habilitado e
  a atualização ocorreu, com subtotal e total de R$ 168,00. O contador ficou
  em 1, em vez de 2.
- **CT09:** Augusta Pullover Jacket foi removido e Ingrid Running Jacket
  permaneceu, com total de R$ 84,00. O contador ficou em 2, em vez de 1.

Nos três cenários, o locator foi resolvido corretamente em 14 verificações
durante 5.000 ms. Em CT07 e CT09, as asserções posteriores do valor monetário
do cabeçalho não foram executadas porque a verificação anterior do contador
falhou. A causa raiz permanece não identificada.

Na execução anterior, CT07 expirou ao tentar clicar em Update Cart enquanto o
botão permanecia desabilitado. A investigação com Playwright MCP não reproduziu
esse timeout: o incremento habilitou o botão e permitiu atualizar o carrinho.
O cenário passou a usar o incremento e a verificar explicitamente que o botão
está habilitado antes do clique. Na execução final, CT07 superou o problema de
interação e alcançou a asserção funcional do contador. A causa do timeout
anterior não foi determinada.

- [Relatório de defeitos](docs/relatorio-de-defeitos.md)
- Evidências finais do [CT05](evidencias/automatizadas/execucao-final/CT05-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT05-error-context.md)
- Evidências finais do [CT07](evidencias/automatizadas/execucao-final/CT07-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT07-error-context.md)
- Evidências finais do [CT09](evidencias/automatizadas/execucao-final/CT09-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT09-error-context.md)

## 10. Integração contínua

O workflow [`playwright.yml`](.github/workflows/playwright.yml) é acionado
manualmente (`workflow_dispatch`) e em `push` ou `pull_request` direcionados à
branch `main`. Ele usa `ubuntu-latest` e Node.js 24, executa `npm ci`, instala
Chromium com as dependências do sistema e roda os testes em Chromium, com um
worker e sem retries.

O relatório HTML é publicado somente quando a verificação de segurança não
encontra arquivos ZIP ou de trace nele. O artefato de evidências inclui somente
arquivos PNG e `error-context.md` encontrados em `test-results/`, inclusive
quando os testes falham. Todos os artefatos têm retenção de **7 dias**. Essas
evidências também podem conter informações sensíveis e devem ser avaliadas
antes da publicação.

Na execução final, foram publicados o relatório HTML, três screenshots e três
contextos de erro, sem traces. Os screenshots e contextos estão na pasta de
evidências indicada acima. O relatório HTML completo não foi versionado.

## 11. Documentação de qualidade

- [Cenários críticos](docs/cenarios-criticos.md)
- [Análise de riscos](docs/analise-de-riscos.md)
- [Cobertura de testes](docs/cobertura-de-testes.md)
- [Desafio de investigação](docs/investigacao.md)
- [Relatório de defeitos](docs/relatorio-de-defeitos.md)
- Cenários Gherkin:
  - [Checkout](docs/features/checkout.feature)
  - [Produto](docs/features/produto.feature)
  - [Carrinho](docs/features/carrinho.feature)

## 12. Evidências

- [Instruções e contexto das evidências](evidencias/automatizadas/README.md)
- [Resultado da execução final — dez cenários](evidencias/automatizadas/execucao-final/resultado-execucao.png)
- [CT05 — captura](evidencias/automatizadas/execucao-final/CT05-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT05-error-context.md)
- [CT07 — captura](evidencias/automatizadas/execucao-final/CT07-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT07-error-context.md)
- [CT09 — captura](evidencias/automatizadas/execucao-final/CT09-BUG-001.png)
  · [contexto de erro](evidencias/automatizadas/execucao-final/CT09-error-context.md)

Os traces são preservados nas execuções locais e desabilitados no CI por
segurança. O trace completo do BUG-001 não está vinculado aqui: foi preservado
localmente e excluído do versionamento por conter cookies em requisições HTTP.
As capturas e contextos da terceira execução permanecem disponíveis como
histórico em [evidencias/automatizadas/](evidencias/automatizadas/), distintos
da execução final. O relatório HTML completo da execução final não foi
versionado; nenhum trace dessa execução foi publicado.

## 13. Utilização de inteligência artificial e MCP

GitHub Copilot foi utilizado como ferramenta de apoio à elaboração e revisão de
automação e documentação. O Playwright MCP apoiou a exploração do navegador, a
inspeção de elementos e a investigação de comportamentos da interface. O
Playwright Test, e não o MCP, executa os cenários automatizados.

As ferramentas de IA apoiam o trabalho, mas não substituem a avaliação de
evidências, as decisões de escopo e prioridade, nem a revisão técnica dos
resultados. Os resultados de execução apresentados neste README correspondem
ao histórico documentado do GitHub Actions.

## 14. Limitações e melhorias futuras

- A configuração automatizada executa somente em Chromium Desktop Chrome.
- A aplicação é externa e utiliza catálogo e estoque dinâmicos.
- O checkout é validado até antes do envio do pedido.
- Nenhum pedido foi finalizado e nenhum pagamento foi realizado.
- Não enviar o pedido foi uma decisão de segurança para evitar criar pedidos ou
  realizar pagamentos na aplicação externa; não foi uma impossibilidade técnica
  comprovada.
- O BUG-001 permanece sem causa raiz identificada.
- A cobertura pode ser ampliada com validações negativas de checkout, cupons,
  frete, múltiplos produtos, outras combinações de variações, navegadores,
  dispositivos móveis, acessibilidade, segurança, desempenho e integrações de
  API e banco de dados.

## 15. Desafio de investigação

**Problema:** Às vezes, o cliente paga, mas o pedido não aparece na tela de "Meus Pedidos".

Esta é uma estratégia de investigação proposta para uma situação hipotética.
As hipóteses descritas não representam causas-raiz confirmadas, e os cenários
propostos não foram executados.

### 1. Qual seria minha primeira ação e por quê?

Minha primeira ação seria coletar informações sobre ocorrências reais com o apoio do time de Produto, identificando as transações afetadas, os identificadores dos pedidos, quando disponíveis, as datas, os horários e as evidências de confirmação dos pagamentos.

Como o problema é intermitente, buscaria também identificar sua frequência, abrangência e impacto para os clientes.

Essa coleta permitiria direcionar a investigação e correlacionar as informações com os logs disponíveis, evitando conclusões precipitadas sobre a origem do problema.

### 2. Qual seria minha hipótese inicial?

Minha hipótese inicial seria uma inconsistência na integração entre o processamento do pagamento e o registro, atualização ou disponibilização das informações do pedido.

Consideraria a possibilidade de falhas na comunicação entre serviços, timeouts, atrasos no processamento assíncrono ou problemas na persistência e recuperação dos dados.

Entretanto, não descartaria inicialmente uma falha na API de consulta ou no tratamento das informações pelo Frontend.

### 3. Como reduziria rapidamente a incerteza?

Com o apoio do time de Backend, seguiria uma investigação por etapas:

1. Validaria se o pagamento foi efetivamente processado e confirmado.
2. Verificaria se o pedido foi persistido corretamente no banco de dados, incluindo seu status, valor e associação com o cliente.
3. Analisaria a API responsável pela consulta dos pedidos, comparando as informações retornadas com os dados persistidos.
4. Caso a API retornasse corretamente o pedido na resposta recebida pela interface, investigaria o tratamento das informações e sua apresentação no Frontend.
5. Correlacionaria os identificadores das transações com os logs disponíveis, buscando erros, timeouts e inconsistências na comunicação entre serviços.
6. Compararia casos de sucesso e falha para identificar possíveis padrões, como método de pagamento, horário da ocorrência, tempo de resposta ou status do processamento.

Essa abordagem permitiria isolar progressivamente a etapa em que ocorre a inconsistência, reduzindo o número de hipóteses e direcionando a investigação com base em evidências.

### 4. Reprodução e validação em homologação

Após identificar possíveis diferenças entre as transações bem-sucedidas e as afetadas, elaboraria cenários de teste em homologação que reproduzissem as condições encontradas.

Caso existissem evidências de timeout ou falhas de comunicação, investigaria, junto ao Backend, possíveis gargalos, indisponibilidades temporárias e problemas nos mecanismos de recuperação ou reprocessamento.

A reprodução controlada permitiria fortalecer ou enfraquecer as hipóteses levantadas e apoiar a identificação da causa raiz.

A ausência de reprodução em homologação não seria considerada suficiente para descartar uma hipótese, devido às possíveis diferenças entre os ambientes.

### 5. Validação da correção e prevenção de regressões

Após a implementação de uma possível correção, validaria não apenas se o pedido passou a ser apresentado corretamente na tela de "Meus Pedidos", mas também os impactos da solução sobre o restante do fluxo financeiro.

Caso a correção envolvesse mecanismos de retry ou reprocessamento, priorizaria os seguintes riscos:

- Duplicidade de cobranças.
- Duplicidade de pedidos.
- Inconsistência nos valores e status das transações.
- Falhas no tratamento de múltiplas tentativas.
- Problemas de concorrência.
- Regressões em outros métodos de pagamento.

Também validaria a idempotência das operações envolvidas, garantindo que o reprocessamento de uma mesma transação não produza efeitos financeiros indevidos.

Consideraria a duplicidade de pagamentos um dos riscos mais críticos, devido ao impacto financeiro direto para o cliente.

### 6. Cuidados com o ambiente de produção

Por se tratar de um ambiente de produção e de um fluxo financeiro, realizaria somente consultas autorizadas, preservando os dados dos clientes e evitando alterações diretas no banco de dados, pagamentos reais ou reprocessamentos sem autorização.

Caso não tivesse acesso direto ao banco de dados ou às ferramentas de monitoramento, solicitaria o apoio dos responsáveis por esses recursos.

Meu objetivo seria identificar a origem do problema com base em evidências, apoiar os times envolvidos na resolução e garantir que a correção não introduza novos riscos ao negócio.
