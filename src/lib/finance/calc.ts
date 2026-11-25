import { getAccounts, getTransactions, type Category, type Transaction } from "./data";

const usd = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" });
export const fmt = (n: number) => usd.format(n).replace(/\u00a0/g, " ");
export const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

export function summary() {
  const accounts = getAccounts();
  const deposits = accounts.filter((a) => a.type === "depository").reduce((s, a) => s + a.balance, 0);
  const cardDebt = accounts.filter((a) => a.type === "credit").reduce((s, a) => s + a.balance, 0);
  return { deposits, cardDebt, net: deposits - cardDebt };
}

export function period(now: Date = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const p = (d: Date) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  return `${p(start)} a ${p(now)}`;
}

export const expenses = (tx: Transaction[]) => tx.filter((t) => t.amount > 0);
export const incomes = (tx: Transaction[]) => tx.filter((t) => t.amount < 0);
export const round = (n: number) => Math.round(n * 100) / 100;

export function monthTotals(now = new Date()) {
  const tx = getTransactions(now);
  return {
    spent: round(expenses(tx).reduce((s, t) => s + t.amount, 0)),
    income: round(-incomes(tx).reduce((s, t) => s + t.amount, 0)),
  };
}

export function byCategory(now = new Date()) {
  const map = new Map<Category, { total: number; count: number }>();
  for (const t of expenses(getTransactions(now))) {
    const c = map.get(t.category) ?? { total: 0, count: 0 };
    c.total = round(c.total + t.amount);
    c.count++;
    map.set(t.category, c);
  }
  return [...map.entries()].map(([category, v]) => ({ category, ...v })).sort((a, b) => b.total - a.total);
}

export function accountName(id: string) {
  return getAccounts().find((a) => a.id === id)?.name ?? id;
}
