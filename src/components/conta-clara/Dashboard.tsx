import { getAccounts } from "@/lib/finance/data";
import { fmt, monthTotals, period, summary } from "@/lib/finance/calc";

function Stat({ label, value, tone, hint }: { label: string; value: string; tone: "pos" | "neg" | "main"; hint: string }) {
  const c = tone === "pos" ? "text-positive" : tone === "neg" ? "text-destructive" : "text-primary";
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)]">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${c}`}>{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export function Dashboard() {
  const s = summary();
  const m = monthTotals();
  return (
    <section className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Total em contas de depósito" value={fmt(s.deposits)} tone="pos" hint="Corrente + poupança" />
        <Stat label="Dívida total em cartões" value={fmt(s.cardDebt)} tone="neg" hint="Valor devido, separado dos depósitos" />
        <Stat label="Posição financeira líquida" value={fmt(s.net)} tone="main" hint="Depósitos − dívida de cartão" />
      </div>
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="font-semibold">Contas</h2>
        <ul className="mt-3 divide-y">
          {getAccounts().map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{a.name}</p>
                <p className="text-xs text-muted-foreground">{a.subtype}</p>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${a.type === "credit" ? "text-destructive" : "text-foreground"}`}>{fmt(a.balance)}</p>
                <p className="text-xs text-muted-foreground">{a.type === "credit" ? "Dívida atual" : "Saldo disponível"}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Entradas no mês</p>
          <p className="text-lg font-semibold text-positive">{fmt(m.income)}</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Saídas no mês</p>
          <p className="text-lg font-semibold">{fmt(m.spent)}</p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Período: {period()}</p>
    </section>
  );
}
