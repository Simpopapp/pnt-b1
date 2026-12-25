import { Link, useLocation } from "@tanstack/react-router";
import { Activity, Database, Gauge, Lightbulb, Network, Radar, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Sala de situação", icon: Gauge },
  { to: "/escopo", label: "Escopo e regras", icon: ShieldCheck },
  { to: "/superficie", label: "Superfície de APIs", icon: Radar },
  { to: "/protocolo", label: "Protocolo", icon: Network },
  { to: "/campanha", label: "Campanha Grupo A", icon: Activity },
  { to: "/demonstracao", label: "Demonstração de evidências", icon: ShieldCheck },
  { to: "/hipoteses", label: "Hipóteses", icon: Lightbulb },
  { to: "/dados", label: "Dados e segredos", icon: Database },
] as const;

function navClass(active: boolean): string {
  return cn(
    "flex shrink-0 items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors",
    active
      ? "bg-primary/12 text-primary"
      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
  );
}

export function SideNav() {
  const { pathname } = useLocation();

  const links = items.map((item) => {
    const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
    const Icon = item.icon;
    return (
      <Link key={item.to} to={item.to} className={navClass(active)} aria-current={active ? "page" : undefined}>
        <Icon aria-hidden className="size-4 shrink-0" />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  });

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="border-b border-border px-4 py-4">
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">PENTEST-ROE-001</p>
          <p className="mt-1 font-display text-sm font-semibold text-foreground">Console de leitura</p>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">{links}</nav>
        <div className="border-t border-border px-4 py-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
          ROE REV 2 · APROVADO
          <br />
          Janela até 18/02/2027
        </div>
      </aside>

      <div className="sticky top-0 z-20 border-b border-border bg-sidebar/95 backdrop-blur lg:hidden">
        <div className="relative">
          <div className="flex gap-1 overflow-x-auto p-2">{links}</div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-sidebar to-transparent"
          />
        </div>
      </div>
    </>
  );
}
