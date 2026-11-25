// Fictitious demo data. Plaid convention: amount > 0 = outflow (expense), amount < 0 = inflow (income).
// Single source of truth for dashboard and Clara chat. A future MCP/Plaid adapter can replace these getters.
export type AccountType = "depository" | "credit";
export interface Account {
  id: string;
  name: string;
  type: AccountType;
  subtype: string;
  /** depository: available balance; credit: current debt owed (positive number) */
  balance: number;
}
export type Category =
  | "Salário" | "Moradia" | "Supermercado" | "Restaurantes" | "Transporte" | "Assinaturas" | "Farmácia";
export interface Transaction {
  id: string;
  accountId: string;
  date: string; // YYYY-MM-DD
  name: string;
  category: Category;
  amount: number;
}

export const ACCOUNTS: Account[] = [
  { id: "chk", name: "Demo Bank Checking", type: "depository", subtype: "Conta corrente", balance: 3420.5 },
  { id: "sav", name: "Apex Savings", type: "depository", subtype: "Poupança", balance: 12850 },
  { id: "cc", name: "Plaid Credit Demo", type: "credit", subtype: "Cartão de crédito", balance: 620 },
];

const RAW: Array<[number, string, string, Category, number]> = [
  [1, "chk", "Salário — Acme Corp", "Salário", -4200],
  [2, "chk", "Aluguel do apartamento", "Moradia", 1650],
  [3, "chk", "Conta de energia", "Moradia", 128.4],
  [4, "cc", "Whole Market", "Supermercado", 142.35],
  [5, "cc", "Streamflix", "Assinaturas", 15.99],
  [5, "cc", "Music Plus", "Assinaturas", 10.99],
  [6, "chk", "Metro Card", "Transporte", 64],
  [7, "cc", "Bistro Central", "Restaurantes", 58.2],
  [8, "chk", "Farmácia Saúde", "Farmácia", 37.8],
  [9, "cc", "Fresh Grocer", "Supermercado", 96.1],
  [10, "chk", "Uber", "Transporte", 23.45],
  [11, "cc", "Sushi House", "Restaurantes", 74.5],
  [12, "chk", "Cloud Storage Pro", "Assinaturas", 9.99],
  [13, "cc", "Whole Market", "Supermercado", 118.75],
  [14, "chk", "Posto Shell", "Transporte", 48.3],
  [15, "chk", "Salário — Acme Corp", "Salário", -4200],
  [16, "cc", "Pizza Napoli", "Restaurantes", 41.9],
  [17, "chk", "Drogaria Vida", "Farmácia", 22.6],
];

function iso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Transactions dated in the current month, never in the future. */
export function getTransactions(now: Date = new Date()): Transaction[] {
  const today = now.getDate();
  return RAW.map(([day, accountId, name, category, amount], i) => ({
    id: `t${i + 1}`,
    accountId,
    name,
    category,
    amount,
    date: iso(new Date(now.getFullYear(), now.getMonth(), Math.min(day, today))),
  }));
}
/**
 * The demo dataset exists only for the current month. Never re-date it into a
 * requested historical month: an unavailable period must return no rows.
 * Month is 1-based (January = 1).
 */
export function getTransactionsForMonth(year: number, month: number, now: Date = new Date()): Transaction[] {
  if (year !== now.getFullYear() || month !== now.getMonth() + 1) return [];
  return getTransactions(now);
}

export function getAccounts(): Account[] {
  return ACCOUNTS;
}
