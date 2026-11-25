// Deterministic local intent engine. No external AI. Shape is tool-like so an MCP layer can reuse it later.
import { getAccounts, getTransactions } from "./data";
import { accountName, byCategory, expenses, fmt, fmtDate, monthTotals, period, summary } from "./calc";

export interface ClaraReply {
  text: string;
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  note?: string;
}
export type Intent =
  | "saldo" | "contas" | "gasto_mes" | "maiores" | "categoria" | "ultimas" | "padroes" | "negativo" | "desconhecido";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");

const RULES: Array<[Intent, RegExp]> = [
  ["negativo", /negativ|no vermelho|descoberto|saldo devedor/],
  ["padroes", /padr|habito|tendenc|perfil de gasto|onde mais gasto/],
  ["categoria", /categori|por tipo|por area|divisao dos gastos|distribui/],
  ["maiores", /maior(es)? (despesa|gasto|compra)|mais caro|top (despesa|gasto)|maiores/],
  ["ultimas", /ultim|recente|extrato|historico|movimenta/],
  ["gasto_mes", /gastei|gasto(s)? (do|neste|deste|no) mes|despesa(s)? (do|neste|deste) mes|quanto (eu )?gast/],
  ["contas", /minhas contas|quais (sao )?(as )?(minhas )?contas|listar contas|contas bancarias|^contas?$/],
  ["saldo", /saldo|quanto (eu )?tenho|patrimonio|dinheiro|posicao/],
];

export function detectIntent(q: string): Intent {
  const n = norm(q).replace(/\s+/g, " ").trim();
  for (const [intent, re] of RULES) if (re.test(n)) return intent;
  return "desconhecido";
}

export const SUGGESTIONS = [
  "Qual é meu saldo total?",
  "Quais são minhas contas?",
  "Quanto gastei neste mês?",
  "Quais foram minhas maiores despesas?",
  "Quanto gastei por categoria?",
  "Quais são minhas últimas transações?",
  "Quais são meus três principais padrões de gastos?",
  "Existe alguma conta com saldo negativo?",
];

export function answer(q: string, now: Date = new Date()): ClaraReply {
  const p = `Período considerado: ${period(now)} (mês atual).`;
  const s = summary();
  const tx = getTransactions(now);
  switch (detectIntent(q)) {
    case "saldo":
      return {
        text: "Aqui está sua posição atual:",
        list: [
          `Total em contas de depósito: ${fmt(s.deposits)}`,
          `Dívida em cartões de crédito: ${fmt(s.cardDebt)}`,
          `Posição financeira líquida (depósitos − dívida): ${fmt(s.net)}`,
        ],
        note: "Saldos atuais das contas. A dívida do cartão é um valor devido, não um saldo negativo de depósito.",
      };
    case "contas":
      return {
        text: `Você tem ${getAccounts().length} contas conectadas (dados demonstrativos):`,
        table: {
          headers: ["Conta", "Tipo", "Valor"],
          rows: getAccounts().map((a) => [a.name, a.subtype, a.type === "credit" ? `Dívida: ${fmt(a.balance)}` : `Saldo: ${fmt(a.balance)}`]),
        },
      };
    case "gasto_mes": {
      const m = monthTotals(now);
      return {
        text: `Neste mês você gastou ${fmt(m.spent)} (saídas) e recebeu ${fmt(m.income)} (entradas).`,
        list: [`Saídas: ${fmt(m.spent)} em ${expenses(tx).length} transações`, `Entradas: ${fmt(m.income)}`, `Resultado do mês: ${fmt(m.income - m.spent)}`],
        note: p,
      };
    }
    case "maiores": {
      const top = [...expenses(tx)].sort((a, b) => b.amount - a.amount).slice(0, 5);
      return {
        text: "Suas 5 maiores despesas do mês:",
        table: { headers: ["Data", "Descrição", "Categoria", "Valor"], rows: top.map((t) => [fmtDate(t.date), t.name, t.category, fmt(t.amount)]) },
        note: p,
      };
    }
    case "categoria": {
      const cats = byCategory(now);
      const total = cats.reduce((a, c) => a + c.total, 0);
      return {
        text: `Seus gastos por categoria somam ${fmt(total)}:`,
        table: { headers: ["Categoria", "Transações", "Total", "%"], rows: cats.map((c) => [c.category, String(c.count), fmt(c.total), `${((c.total / total) * 100).toFixed(1)}%`]) },
        note: p,
      };
    }
    case "ultimas": {
      const last = [...tx].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id, undefined, { numeric: true })).slice(0, 8);
      return {
        text: "Suas últimas 8 transações:",
        table: {
          headers: ["Data", "Descrição", "Conta", "Tipo", "Valor"],
          rows: last.map((t) => [fmtDate(t.date), t.name, accountName(t.accountId), t.amount > 0 ? "Saída" : "Entrada", fmt(Math.abs(t.amount))]),
        },
        note: p,
      };
    }
    case "padroes": {
      const cats = byCategory(now).slice(0, 3);
      const total = byCategory(now).reduce((a, c) => a + c.total, 0);
      return {
        text: "Seus três principais padrões de gastos:",
        list: cats.map((c, i) => `${i + 1}. ${c.category}: ${fmt(c.total)} em ${c.count} transação(ões) — ${((c.total / total) * 100).toFixed(1)}% das saídas, média de ${fmt(c.total / c.count)}`),
        note: p,
      };
    }
    case "negativo": {
      const neg = getAccounts().filter((a) => a.type === "depository" && a.balance < 0);
      return {
        text: neg.length ? `Sim: ${neg.map((a) => a.name).join(", ")} está com saldo negativo.` : "Não. Nenhuma conta de depósito está com saldo negativo.",
        list: [
          ...getAccounts().filter((a) => a.type === "depository").map((a) => `${a.name}: ${fmt(a.balance)}`),
          ...getAccounts().filter((a) => a.type === "credit").map((a) => `${a.name}: dívida de ${fmt(a.balance)} (cartão — não é saldo negativo)`),
        ],
      };
    }
    default:
      return {
        text: "Ainda não reconheço essa pergunta. Sou um motor local de regras e entendo perguntas sobre saldo, contas, gastos do mês, maiores despesas, categorias, últimas transações, padrões de gastos e saldo negativo.",
        list: SUGGESTIONS,
        note: "Dica: use palavras como “saldo”, “gastei”, “categoria” ou “últimas”.",
      };
  }
}
