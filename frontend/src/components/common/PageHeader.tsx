import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { AtomOrnament } from "@/components/decor/MoleculeArt";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description: string;
  icon?: LucideIcon;
  eyebrow?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, description, icon: Icon, eyebrow, actions }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <AtomOrnament className="absolute -top-8 -start-10 size-48 text-primary/8" />
      <AtomOrnament className="absolute -bottom-12 end-4 size-36 text-gold/20" />
      <div className="container-page relative py-7 sm:py-9 md:py-14">
        {actions && <div className="mb-4 sm:mb-6">{actions}</div>}
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          {Icon && (
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-brand">
              <Icon className="size-8" />
            </span>
          )}
          <div>
            {eyebrow && <p className="text-sm font-bold text-gold">{eyebrow}</p>}
            <h1 className="break-words text-2xl font-extrabold sm:text-3xl md:text-4xl">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm font-semibold tracking-wide text-primary/70" dir="ltr" lang="en">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:mt-5 sm:text-base md:text-lg">{description}</p>
      </div>
    </section>
  );
}
