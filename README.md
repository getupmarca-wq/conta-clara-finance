# Conta Clara Finance

**Assistente financeiro demonstrativo desenvolvido com React, TypeScript e Lovable.**

O Conta Clara é um aplicativo web educacional que simula um ambiente de gerenciamento financeiro. Seu objetivo é permitir consultas sobre saldos, contas, despesas, receitas e padrões de consumo por meio de uma interface de chat em português.

O projeto foi desenvolvido como parte de um desafio prático da DIO, com foco em desenvolvimento de aplicações, organização de dados e evolução futura para integrações via MCP.

## 1. Objetivo

Construir um assistente financeiro capaz de interpretar perguntas em português brasileiro e apresentar respostas baseadas em dados financeiros demonstrativos.

A assistente virtual do aplicativo chama-se **Clara**.

## 2. Tecnologias utilizadas

- React
- TypeScript
- Vite
- Componentes reutilizáveis
- Lovable
- GitHub

A aplicação foi construída para executar sua lógica no navegador, utilizando dados fictícios locais.

## 3. Arquitetura da versão 1

A primeira versão utiliza:

- Dados demonstrativos locais.
- Processamento determinístico de perguntas.
- Cálculos realizados no próprio navegador.
- Uma fonte de dados compartilhada entre o painel financeiro e o chat.
- Interface responsiva para computadores e dispositivos móveis.

**Limitações da versão 1:**

- Não possui conexão com contas bancárias reais.
- Não utiliza backend ou banco de dados externo.
- Não utiliza serviços externos de inteligência artificial.
- Ainda não possui integração MCP implementada.

A arquitetura foi planejada para permitir futuras evoluções e integrações financeiras.

## 4. Painel financeiro

O dashboard apresenta três indicadores principais:

| Indicador | Valor |
|---|---:|
| Total em contas de depósito | US$ 16,270.50 |
| Dívida total em cartões | US$ 620.00 |
| Posição financeira líquida | US$ 15,650.50 |

### Contas demonstrativas

| Conta | Valor |
|---|---:|
| Demo Bank Checking | US$ 3,420.50 |
| Apex Savings | US$ 12,850.00 |
| Plaid Credit Demo | US$ 620.00 de dívida |

A dívida do cartão é apresentada separadamente dos saldos das contas de depósito.

## 5. Dados e convenções financeiras

O aplicativo utiliza transações fictícias distribuídas entre as seguintes categorias:

- Salário
- Moradia
- Supermercado
- Restaurantes
- Transporte
- Assinaturas
- Farmácia

As datas são organizadas dinamicamente em relação ao mês atual.

A representação dos valores das transações segue a convenção utilizada pela Plaid:

- Valor positivo: saída ou despesa.
- Valor negativo: entrada ou receita.

Os cálculos do painel e do chat utilizam a mesma base demonstrativa.

## 6. Funcionalidades da assistente Clara

O chat foi projetado para responder às seguintes consultas:

1. Qual é meu saldo total?
2. Quais são minhas contas?
3. Quanto gastei neste mês?
4. Quais foram minhas maiores despesas?
5. Quanto gastei por categoria?
6. Quais são minhas últimas transações?
7. Quais são meus três principais padrões de gastos?
8. Existe alguma conta com saldo negativo?

O mecanismo de respostas utiliza regras locais para reconhecer intenções e realizar cálculos sobre os dados disponíveis.

Quando uma pergunta não é reconhecida, o aplicativo apresenta uma orientação ao usuário.

## 7. Transparência e privacidade

O aplicativo apresenta os seguintes avisos:

> Este aplicativo é um protótipo educacional. Todos os dados financeiros apresentados são fictícios e não representam contas bancárias reais.

> Motor de cálculo determinístico local. Nenhum dado é enviado para serviços externos de IA.

## 8. Integrações MCP — evolução planejada

A versão 1 não implementa integração MCP.

Como evolução do projeto, estão previstos testes independentes com:

- **Pluggy MCP:** consulta à documentação e compreensão dos conceitos de integração financeira.
- **Plaid Sandbox:** experimentação com contas, saldos e transações bancárias fictícias.

Esses testes serão documentados separadamente. A realização dos testes não significa que os servidores MCP estejam integrados ao aplicativo.

## 9. Como executar o projeto

### Pré-requisitos

- Node.js
- npm

### Instalação

Clone o repositório:

```bash
git clone https://github.com/getupmarca-wq/conta-clara-finance.git
```

Entre na pasta:

```bash
cd conta-clara-finance
```

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

O Vite apresentará o endereço local para abrir o aplicativo no navegador.

## 10. Desenvolvimento e histórico

O projeto foi desenvolvido utilizando o Lovable, com sincronização de código e histórico de alterações pelo GitHub.

- Repositório: https://github.com/getupmarca-wq/conta-clara-finance
- Editor: https://lovable.dev/projects/2f58dde1-3b0d-45ce-a73c-3067f60eef01

## 11. Objetivo educacional

O Conta Clara demonstra a aplicação de conceitos de desenvolvimento web, organização de dados, cálculos financeiros, interpretação determinística de perguntas e construção de interfaces conversacionais.

O projeto também estabelece uma base para estudos futuros sobre integração financeira e Model Context Protocol (MCP).
```
