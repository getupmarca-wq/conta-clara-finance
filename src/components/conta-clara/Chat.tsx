import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { answer, SUGGESTIONS, type ClaraReply } from "@/lib/finance/clara";

type Msg = { role: "user"; text: string } | { role: "clara"; reply: ClaraReply };

function Reply({ r }: { r: ClaraReply }) {
  return (
    <div className="space-y-2 text-sm">
      <p>{r.text}</p>
      {r.list && <ul className="list-disc space-y-1 pl-5">{r.list.map((l) => <li key={l}>{l}</li>)}</ul>}
      {r.table && (
        <div className="overflow-x-auto rounded-lg border bg-background">
          <table className="w-full text-xs">
            <thead className="bg-muted"><tr>{r.table.headers.map((h) => <th key={h} className="px-2 py-1.5 text-left font-semibold">{h}</th>)}</tr></thead>
            <tbody>{r.table.rows.map((row, i) => <tr key={i} className="border-t">{row.map((c, j) => <td key={j} className="whitespace-nowrap px-2 py-1.5">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {r.note && <p className="text-xs text-muted-foreground">{r.note}</p>}
    </div>
  );
}

export function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "clara", reply: { text: "Olá! Eu sou a Clara. Pergunte sobre seus saldos, contas e gastos — tudo calculado localmente com dados demonstrativos." } },
  ]);
  const [input, setInput] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs]);

  const ask = (q: string) => {
    const t = q.trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }, { role: "clara", reply: answer(t) }]);
    setInput("");
  };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(input); };

  return (
    <section className="flex h-[640px] max-h-[80vh] flex-col rounded-2xl border bg-card">
      <header className="flex items-center gap-3 border-b p-4">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-primary font-bold text-primary-foreground">C</div>
        <div><p className="font-semibold">Clara</p><p className="text-xs text-muted-foreground">Assistente financeira local</p></div>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        {msgs.map((m, i) => m.role === "user" ? (
          <div key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground">{m.text}</div>
        ) : (
          <div key={i} className="max-w-[95%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-2 text-secondary-foreground"><Reply r={m.reply} /></div>
        ))}
        <div ref={end} />
      </div>
      <div className="flex gap-2 overflow-x-auto border-t px-4 py-2">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" onClick={() => ask(s)} className="shrink-0 rounded-full border px-3 py-1 text-xs hover:bg-accent">{s}</button>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t p-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pergunte à Clara…" aria-label="Mensagem"
          className="flex-1 rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <button type="submit" aria-label="Enviar" className="grid place-items-center rounded-xl bg-primary px-3 text-primary-foreground hover:opacity-90"><Send className="h-4 w-4" /></button>
      </form>
    </section>
  );
}
