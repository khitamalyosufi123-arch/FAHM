import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PanelProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  className?: string;
  children?: ReactNode;
}

/** White card with an icon title, used by the lab, tests and progress pages. */
export function Panel({ icon: Icon, title, subtitle, className, children }: PanelProps) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-5 shadow-card md:p-6", className)}>
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
            <Icon className="size-5" />
          </span>
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{title}</h2>
          {subtitle && (
            <p className="text-xs font-semibold text-primary/70" dir="ltr" lang="en">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}

/** Small "coming soon" tag for parts that are interface only. */
export function SoonTag({ children = "قريبًا" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-ink">
      {children}
    </span>
  );
}
