# Conta Clara Finance

Construção do Conta Clara — Versão 1
Construa agora o aplicativo web Conta Clara, seguindo integralmente a especificação consolidada anteriormente aprovada.
1. Tecnologia e arquitetura
React com TypeScript.
Componentes reutilizáveis.
Dados fictícios locais.
Toda a lógica executada no navegador.
Não utilizar backend, banco de dados externo ou APIs.
Não ativar Lovable Cloud.
Não utilizar serviços pagos ou modelos externos de IA.
2. Identidade visual
Crie uma interface moderna, profissional e responsiva, inspirada em aplicativos fintech.
Nome: Conta Clara.
Assistente: Clara.
Utilize uma paleta elegante, com tons de azul-marinho, branco e verde para indicadores positivos. Garanta boa legibilidade em computadores e celulares.
3. Painel financeiro
Apresente três indicadores principais:
Total em contas de depósito: US$ 16.270,50.
Dívida total em cartões: US$ 620,00.
Posição financeira líquida: US$ 15.650,50.
Exiba também os detalhes das três contas:
Demo Bank Checking: US$ 3.420,50.
Apex Savings: US$ 12.850,00.
Plaid Credit Demo: dívida atual de US$ 620,00.
Não trate a dívida do cartão como saldo de depósito negativo.
4. Dados demonstrativos
Crie transações fictícias distribuídas entre:
Salário;
Moradia;
Supermercado;
Restaurantes;
Transporte;
Assinaturas;
Farmácia.
Use datas dinâmicas relativas ao mês atual.
Aplique a convenção Plaid:
Valor positivo: saída/despesa.
Valor negativo: entrada/receita.
Garanta que os cálculos do painel e do chat usem a mesma fonte de dados.
5. Chat da Clara
Crie uma interface funcional de chat com:
Mensagens do usuário;
Respostas da Clara;
Campo de digitação;
Envio pelo botão e pela tecla Enter;
Perguntas sugeridas em botões;
Respostas em texto, listas e tabelas quando apropriado.
Implemente um mecanismo local determinístico para reconhecer as intenções e calcular respostas.
Inclua as consultas:
Qual é meu saldo total?
Quais são minhas contas?
Quanto gastei neste mês?
Quais foram minhas maiores despesas?
Quanto gastei por categoria?
Quais são minhas últimas transações?
Quais são meus três principais padrões de gastos?
Existe alguma conta com saldo negativo?
Aceite variações de linguagem em português brasileiro e apresente uma resposta educativa quando a pergunta não for reconhecida.
6. Transparência
Exiba claramente:
"Este aplicativo é um protótipo educacional. Todos os dados financeiros apresentados são fictícios e não representam contas bancárias reais."
Inclua também a informação:
"Motor de cálculo determinístico local. Nenhum dado é enviado para serviços externos de IA."
7. Qualidade
Não apresentar valores financeiros inventados fora da base demonstrativa.
Evitar respostas genéricas quando houver dados disponíveis.
Informar o período considerado nos cálculos.
Formatar moeda em USD.
Diferenciar saldo de conta, dívida de cartão, entrada e saída.
Garantir que o aplicativo funcione em telas pequenas.
Criar componentes organizados e código legível.
8. Critérios de conclusão
Ao terminar, verifique:
Se o chat responde às oito consultas principais.
Se os indicadores apresentam os valores corretos.
Se a dívida do cartão é exibida separadamente.
Se os valores das transações seguem a convenção Plaid.
Se os dados são fictícios e o aviso está visível.
Se nenhuma API, serviço pago ou backend foi ativado.
Não implemente integração MCP nesta versão. A arquitetura deve permitir essa evolução posteriormente.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2f58dde1-3b0d-45ce-a73c-3067f60eef01).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
