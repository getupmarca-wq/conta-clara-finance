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
