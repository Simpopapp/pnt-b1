import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionCard({
  title,
  meta,
  action,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  meta?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("min-w-0 border border-border bg-card/40", className)}>
      <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border px-5 py-3">
        <div>
          <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
          {meta ? <p className="mt-0.5 font-mono text-xs text-muted-foreground">{meta}</p> : null}
        </div>
        {action}
      </header>
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}
