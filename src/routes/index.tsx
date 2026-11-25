import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/conta-clara/Dashboard";
import { Chat } from "@/components/conta-clara/Chat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Conta Clara — Painel financeiro e assistente Clara" },
      { name: "description", content: "Protótipo educacional de painel financeiro com a assistente Clara, usando dados fictícios e cálculo local." },
      { property: "og:title", content: "Conta Clara — Painel financeiro e assistente Clara" },
      { property: "og:description", content: "Protótipo educacional com dados fictícios e motor de cálculo local." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-xl font-bold tracking-tight">Conta<span className="text-positive-soft"> Clara</span></p>
          <span className="rounded-full border border-primary-foreground/30 px-3 py-1 text-xs">Dados demonstrativos</span>
        </div>
      </header>
      <div role="note" className="border-b bg-warning px-4 py-2 text-center text-xs text-warning-foreground sm:text-sm">
        Este aplicativo é um protótipo educacional. Todos os dados financeiros apresentados são fictícios e não representam contas bancárias reais.
      </div>
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.1fr_1fr]">
        <Dashboard />
        <Chat />
      </main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-muted-foreground">
        Motor de cálculo determinístico local. Nenhum dado é enviado para serviços externos de IA.
      </footer>
    </div>
  );
}
