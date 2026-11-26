import { ExternalLink, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getLibraryCategory, type LibraryResource } from "@/data/library";

export function LibrarySearch({
  value,
  onChange,
  placeholder = "ابحث عن كتاب، أو بحث، أو مسابقة، أو قاعدة بيانات…",
  label = "ابحث في المكتبة",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label?: string;
}) {
  return (
    <div role="search" className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-5">
      <label htmlFor="library-search" className="text-sm font-bold">
        {label}
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="library-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-12 rounded-xl bg-surface ps-11 text-base"
        />
      </div>
    </div>
  );
}

/** One reference: title, type, source, short description and an access link when available. */
export function ResourceCard({ resource, showCategory = false }: { resource: LibraryResource; showCategory?: boolean }) {
  const category = getLibraryCategory(resource.categoryId);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold text-primary">{resource.type}</span>
        {showCategory && category && (
          <span className="rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-xs font-bold text-ink">
            {category.titleAr}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-base font-bold">{resource.title}</h3>
      <p className="mt-1 text-xs font-semibold text-primary/80">المصدر: {resource.source}</p>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{resource.description}</p>
      <div className="mt-4">
        {resource.url ? (
          <Button asChild variant="hero" size="sm">
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              الوصول إلى المورد
            </a>
          </Button>
        ) : (
          <span className="text-xs font-semibold text-muted-foreground">رابط الوصول غير متاح حاليًا</span>
        )}
      </div>
    </article>
  );
}
