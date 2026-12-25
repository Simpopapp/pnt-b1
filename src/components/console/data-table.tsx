import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  cellClassName?: string;
  headerClassName?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  empty = "Nada neste recorte.",
  className,
}: {
  columns: Array<Column<T>>;
  rows: T[];
  rowKey: (row: T, index: number) => string;
  empty?: string;
  className?: string;
}) {
  if (rows.length === 0) {
    return <p className="border border-border bg-card/30 px-4 py-6 text-sm text-muted-foreground">{empty}</p>;
  }

  return (
    <div className={cn("overflow-x-auto border border-border", className)}>
      <table className="w-full min-w-[860px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  "px-3 py-2 text-left font-mono text-[11px] tracking-wider text-muted-foreground uppercase",
                  c.headerClassName,
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={rowKey(row, i)}
              className="border-b border-border/60 transition-colors last:border-0 hover:bg-accent/40"
            >
              {columns.map((c) => (
                <td key={c.key} className={cn("px-3 py-1.5 align-top", c.cellClassName)}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
