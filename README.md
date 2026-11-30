# 💰 Conta Clara Finance

### Assistente financeiro demonstrativo com dashboard e chat em português

O **Conta Clara** é um projeto educacional de desenvolvimento web que simula um assistente financeiro capaz de responder perguntas sobre contas, saldos, receitas, despesas e hábitos de consumo.

A aplicação combina um painel financeiro com uma interface conversacional, permitindo consultar informações de maneira simples e organizada.

Desenvolvido como parte de um desafio prático da **DIO**, o projeto explora desenvolvimento web, organização de dados, lógica de processamento e conceitos relacionados a integrações financeiras via MCP.

---

## 🎯 Objetivo do projeto

Desenvolver uma aplicação web que permita ao usuário consultar informações financeiras demonstrativas por meio de uma assistente virtual chamada **Clara**.

O projeto busca demonstrar como dados estruturados, cálculos e regras de processamento podem ser utilizados para construir uma experiência conversacional.

## ✨ Funcionalidades

- Dashboard com indicadores financeiros.
- Visualização de contas e saldos demonstrativos.
- Separação entre saldo de depósitos e dívida de cartão de crédito.
- Consulta de receitas e despesas.
- Análise de gastos por categoria.
- Identificação das maiores despesas.
- Consulta das últimas transações.
- Reconhecimento de perguntas em português.
- Interface responsiva para diferentes dispositivos.

## 🧠 Assistente Clara

A Clara utiliza regras determinísticas locais para interpretar perguntas e consultar os dados disponíveis.

Entre as perguntas contempladas estão:

- Qual é meu saldo total?
- Quais são minhas contas?
- Quanto gastei neste mês?
- Quais foram minhas maiores despesas?
- Quanto gastei por categoria?
- Quais são minhas últimas transações?
- Quais são meus principais padrões de gastos?
- Existe alguma conta com saldo negativo?

Quando não reconhece uma consulta, a assistente orienta o usuário sobre os tipos de perguntas disponíveis.

## 📊 Dados demonstrativos

A aplicação utiliza contas e transações fictícias.

| Indicador | Valor |
|---|---:|
| Total em contas de depósito | US$ 16,270.50 |
| Dívida em cartões | US$ 620.00 |
| Posição financeira líquida | US$ 15,650.50 |

Os dados são utilizados para demonstrar consultas e cálculos financeiros, não representando informações bancárias reais.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- Vite
- Componentes reutilizáveis
- Lovable
- GitHub

## 🏗️ Arquitetura

A versão atual foi desenvolvida para funcionar diretamente no navegador, utilizando dados locais e processamento determinístico.

Principais características:

- Fonte de dados compartilhada entre dashboard e chat.
- Cálculos realizados localmente.
- Regras de interpretação de perguntas.
- Organização dos dados financeiros em uma estrutura própria.
- Separação entre contas de depósito e dívidas de cartão.

## 🔌 MCP e evolução do projeto

A versão atual ainda não possui integração MCP implementada.

Como etapa de estudo e evolução, estão previstos experimentos independentes com:

- **Pluggy MCP:** estudo de documentação e conceitos de integração financeira.
- **Plaid Sandbox:** experimentação com dados bancários fictícios em ambiente de testes.

Esses experimentos não devem ser confundidos com funcionalidades já integradas ao aplicativo.

## 🔒 Privacidade e transparência

Este aplicativo é um protótipo educacional.

- Todos os dados financeiros apresentados são fictícios.
- Não há conexão com contas bancárias reais.
- A lógica da assistente é executada localmente.
- Não são utilizados serviços externos de inteligência artificial na versão atual.

## ▶️ Como executar

### Pré-requisitos

- Node.js
- npm

### Instalação

```bash
git clone https://github.com/getupmarca-wq/conta-clara-finance.git
cd conta-clara-finance
npm install
npm run dev
```

O Vite disponibilizará um endereço local para acessar a aplicação pelo navegador.

## 📚 Aprendizados

O desenvolvimento do Conta Clara envolve:

- Construção de interfaces com React e TypeScript.
- Organização e manipulação de dados.
- Implementação de cálculos financeiros.
- Desenvolvimento de lógica determinística.
- Criação de interfaces conversacionais.
- Uso do GitHub para versionamento e documentação.
- Estudo de conceitos relacionados ao Model Context Protocol (MCP).

## 🚀 Próximas etapas

- Aprimorar a documentação e os testes.
- Realizar experimentos independentes com Pluggy MCP.
- Explorar a Plaid Sandbox.
- Avaliar futuras possibilidades de integração sem comprometer o funcionamento demonstrativo.

---

**Projeto educacional desenvolvido como parte dos estudos práticos na DIO.**

[Repositório no GitHub](https://github.com/getupmarca-wq/conta-clara-finance)udos futuros sobre integração financeira e Model Context Protocol (MCP).
```
---

**Projeto educacional desenvolvido como parte dos estudos práticos na DIO.**

[Repositório no GitHub](https://github.com/getupmarca-wq/conta-clara-finance)

## 📸 Demonstração da aplicação
<img width="741" height="551" alt="Captura de tela 2026-11-30 172300" src="https://github.com/user-attachments/assets/8a715547-52a9-4d31-8058-32095331bb82" />
<img width="721" height="479" alt="Captura de tela 2026-11-30 172340" src="https://github.com/user-attachments/assets/8c2e4553-c0c6-4e0e-94bb-73f34da55bb9" />

### Dashboard financeiro

![Dashboard financeiro do Conta Clara](https://github.com/user-attachments/assets/8a715547-52a9-4d31-8058-32095331bb82)

### Assistente Clara

![Interface de conversa com a assistente Clara](https://github.com/user-attachments/assets/8c2e4553-c0c6-4e0e-94bb-73f34da55bb9)
