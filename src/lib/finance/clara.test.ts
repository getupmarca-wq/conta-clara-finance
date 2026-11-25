import { describe, expect, it } from "vitest";
import { answer, detectIntent, SUGGESTIONS } from "./clara";
import { summary, fmt } from "./calc";
import { getTransactions } from "./data";

describe("Conta Clara", () => {
  it("indicadores corretos", () => {
    const s = summary();
    expect(s.deposits).toBe(16270.5);
    expect(s.cardDebt).toBe(620);
    expect(s.net).toBe(15650.5);
    expect(fmt(16270.5)).toBe("US$ 16.270,50");
  });
  it("reconhece as oito consultas", () => {
    expect(SUGGESTIONS.map(detectIntent)).toEqual(["saldo","contas","gasto_mes","maiores","categoria","ultimas","padroes","negativo"]);
  });
  it("salário é entrada negativa (Plaid)", () => {
    expect(getTransactions().filter((t) => t.category === "Salário").every((t) => t.amount < 0)).toBe(true);
  });
  it("nenhuma conta de depósito negativa", () => {
    expect(answer("tenho conta no vermelho?").text).toMatch(/^Não/);
  });
  it("pergunta desconhecida", () => {
    expect(detectIntent("qual a previsão do tempo")).toBe("desconhecido");
  });
});

describe("Filtros de categoria e período", () => {
  const NOW = new Date(2026, 10, 25);

  it("supermercado soma somente suas três despesas", () => {
    const reply = answer("Quanto gastei com supermercado?", NOW);
    expect(reply.text).toBe("Você gastou US$ 357,20 na categoria Supermercado, em 3 transações.");
    expect(reply.note).toContain("01/11/2026 a 25/11/2026");
  });

  it("restaurantes soma somente suas três despesas", () => {
    const reply = answer("Quanto gastei com restaurantes?", NOW);
    expect(reply.text).toBe("Você gastou US$ 174,60 na categoria Restaurantes, em 3 transações.");
  });

  it.each([
    ["Quanto gastei com supermercado?", "Supermercado"],
    ["Quanto foi meu gasto no supermercado?", "Supermercado"],
    ["Mostre minhas despesas de alimentação.", "Restaurantes"],
    ["Qual o total de compras no mercado?", "Supermercado"],
  ])("reconhece a categoria em %s", (question, category) => {
    expect(detectIntent(question)).toBe("gasto_categoria");
    expect(answer(question, NOW).text).toContain(`categoria ${category}`);
  });

  it("sem categoria mantém o total geral do mês", () => {
    const reply = answer("Quanto gastei neste mês?", NOW);
    expect(detectIntent("Quanto gastei neste mês?")).toBe("gasto_mes");
    expect(reply.text).toContain("US$ 2.543,32");
    expect(reply.text).not.toContain("categoria");
  });

  it("janeiro de 2025 informa ausência de dados sem usar o mês atual", () => {
    const reply = answer("Quanto gastei em janeiro de 2025?", NOW);
    expect(reply.text).toBe("Não existem transações demonstrativas para janeiro de 2025.");
    expect(reply.text).not.toContain("2.543,32");
    expect(reply.note).toContain("Nenhum valor de outro período foi utilizado");
  });

  it("novembro de 2026 usa exatamente o período solicitado", () => {
    const reply = answer("Quanto gastei em novembro de 2026?", NOW);
    expect(reply.text).toContain("Em novembro de 2026");
    expect(reply.text).toContain("US$ 2.543,32");
    expect(reply.note).toContain("01/11/2026 a 25/11/2026");
  });

  it("as oito consultas originais continuam respondendo", () => {
    for (const question of SUGGESTIONS) {
      expect(answer(question, NOW).text).not.toMatch(/^Ainda não reconheço/);
    }
  });
});
