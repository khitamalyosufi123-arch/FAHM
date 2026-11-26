import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PlaceholderBlockProps {
  title: string;
  note?: string;
  icon?: LucideIcon;
  className?: string;
  children?: ReactNode;
}

/** A clearly marked slot where real content will be placed later. */
export function PlaceholderBlock({
  title,
  note = "سيُضاف المحتوى المعتمد هنا لاحقًا.",
  icon: Icon,
  className,
  children,
}: PlaceholderBlockProps) {
  return (
    <div className={cn("placeholder-slot p-5 md:p-6", className)}>
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface text-primary">
            <Icon className="size-5" />
          </span>
        )}
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
      {children}
    </div>
  );
}
