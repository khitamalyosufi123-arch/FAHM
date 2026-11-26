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
      <div className="container-page relative py-10 md:py-14">
        <div className="mb-6">{actions}</div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {Icon && (
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-brand">
              <Icon className="size-8" />
            </span>
          )}
          <div>
            {eyebrow && <p className="text-sm font-bold text-gold">{eyebrow}</p>}
            <h1 className="text-3xl font-extrabold md:text-4xl">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm font-semibold tracking-wide text-primary/70" dir="ltr" lang="en">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">{description}</p>
      </div>
    </section>
  );
}
