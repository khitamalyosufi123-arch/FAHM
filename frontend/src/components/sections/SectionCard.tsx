import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import type { Section } from "@/data/sections";

export function SectionCard({ section, index }: { section: Section; index: number }) {
  const Icon = section.icon;
  return (
    <Link
      to={section.to}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
    >
      <span
        aria-hidden="true"
        className="absolute top-4 end-5 text-5xl leading-none font-extrabold text-mint transition-colors group-hover:text-gold/30"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="relative grid size-13 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="size-6" />
      </span>
      <h3 className="relative mt-5 text-xl font-bold">{section.titleAr}</h3>
      <p className="relative mt-0.5 text-xs font-semibold tracking-wide text-gold" dir="ltr" lang="en">
        {section.titleEn}
      </p>
      <p className="relative mt-3 flex-1 text-sm text-muted-foreground">{section.summary}</p>
      <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
        ادخل القسم
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
