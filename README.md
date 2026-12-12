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
│       └── resultado-execucao.png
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
- `tests/`: cenários Playwright CT01 a CT05.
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

| ID | Cenário | Objetivo | Prioridade | Resultado da terceira execução |
|---|---|---|---|---|
| CT01 | Jornada de compra até o checkout sem enviar o pedido | Validar a jornada e os valores até a preparação do checkout, sem enviar o pedido | Crítica | Aprovado |
| CT02 | Impedir inclusão sem selecionar variações | Verificar o bloqueio de inclusão sem tamanho e cor | Alta | Aprovado |
| CT03 | Impedir inclusão de variação fora de estoque | Verificar o bloqueio da combinação XL/Red configurada como indisponível | Alta | Aprovado |
| CT04 | Validar quantidade mínima do produto | Confirmar que a quantidade não diminui abaixo de uma unidade | Média | Aprovado |
| CT05 | Remover o único produto do carrinho | Validar remoção e atualização do estado vazio e do contador | Alta | Reprovado — BUG-001 |

## 8. Resultados da automação

| Execução | Aprovados | Reprovados |
|---|---:|---:|
| Primeira | 2 | 3 |
| Segunda | 2 | 3 |
| Terceira | 4 | 1 |

![Resultado da terceira execução](evidencias/automatizadas/resultado-execucao.png)

As primeiras execuções revelaram problemas de interação e automação: navegação
ao carrinho dependente de um link que não estava disponível para interação,
ambiguidade no seletor do contador e uma sincronização de variação que não teve
causa raiz confirmada. A navegação inicial passou a aguardar
`domcontentloaded`, e o carrinho passou a ser acessado diretamente com a mesma
condição de navegação. Também foram adicionadas verificações de sinais de
variação e o contador foi restringido ao controle do carrinho desktop.

Na terceira execução, CT01–CT04 foram aprovados e CT05 reproduziu a
inconsistência do contador após a remoção. As falhas anteriores de navegação,
seletores e sincronização são distintas desse defeito funcional.

A taxa de aprovação de **80%** na terceira execução é a proporção de cenários
aprovados (4 de 5); não representa o percentual de requisitos cobertos.

## 9. Defeito identificado

O **BUG-001** foi reproduzido no CT05: após remover o único produto, ele deixou
de aparecer e a mensagem “Seu carrinho está vazio.” foi apresentada, mas o
contador do cabeçalho permaneceu em 1 durante cinco segundos e 14 verificações.
O Playwright esperava 0.

A captura também mostra o valor do cabeçalho em **R$ 84,00**. Esse valor foi
identificado visualmente, não por uma asserção automatizada. A causa raiz ainda
não foi identificada.

O CT05 permanece com a asserção do comportamento esperado, sem mecanismos que
ocultem a falha. Na terceira execução, o cenário foi reprovado devido à
inconsistência funcional identificada, preservando a visibilidade do defeito.

- [Relatório de defeitos](docs/relatorio-de-defeitos.md)
- [Resultado da terceira execução](evidencias/automatizadas/resultado-execucao.png)
- [Captura do BUG-001](evidencias/automatizadas/BUG-001.png)
- [Contexto de erro do BUG-001](evidencias/automatizadas/BUG-001-error-context.md)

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

A terceira execução teve um cenário reprovado; o workflow não é apresentado
como aprovado.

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
- [Resultado da execução](evidencias/automatizadas/resultado-execucao.png)
- [Captura do BUG-001](evidencias/automatizadas/BUG-001.png)
- [Contexto de erro do CT05](evidencias/automatizadas/BUG-001-error-context.md)

Os traces são preservados nas execuções locais e desabilitados no CI por
segurança. O trace completo do BUG-001 não está vinculado aqui: foi preservado
localmente e excluído do versionamento por conter cookies em requisições HTTP.
As demais evidências também podem conter informações sensíveis e devem ser
avaliadas antes de serem publicadas.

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
