import type { ReactNode } from "react";

export function FlowStep({
  index,
  title,
  children,
}: {
  index: number | string;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      <div className="flex flex-col items-center">
        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-xs font-medium text-primary">
          {index}
        </span>
        <span aria-hidden className="mt-1 w-px flex-1 bg-border" />
      </div>
      <div className="min-w-0 pt-0.5">
        <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}
