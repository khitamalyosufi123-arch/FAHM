import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, SearchX } from "lucide-react";
import { useMemo, useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { categoryImages } from "@/components/library/categoryImages";
import { LibrarySearch, ResourceCard } from "@/components/library/LibraryParts";
import { Button } from "@/components/ui/button";
import { filterResources, libraryResources, type LibraryCategory } from "@/data/library";

/** One library category: its resources as cards, with search inside the category. */
export function LibraryCategoryPage({ category }: { category: LibraryCategory }) {
  const [query, setQuery] = useState("");
  const all = useMemo(() => filterResources(libraryResources, { query: "", category: category.id }), [category.id]);
  const results = useMemo(
    () => filterResources(libraryResources, { query, category: category.id }),
    [query, category.id],
  );

  return (
    <>
      <PageHeader
        eyebrow="مكتبة الأولمبياد"
        title={category.titleAr}
        subtitle={category.titleEn}
        description={category.purpose}
        icon={category.icon}
        actions={
          <Button asChild variant="soft" size="touch">
            <Link to="/library">
              <ArrowRight />
              العودة إلى المكتبة
            </Link>
          </Button>
        }
      />

      <section className="container-page py-10 md:py-14">
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
          <div className="min-w-0">
            <LibrarySearch
              value={query}
              onChange={setQuery}
              label={`ابحث في ${category.titleAr}`}
              placeholder="العنوان، أو المصدر، أو النوع…"
            />
            <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
              {all.length === 0 ? "لا توجد موارد منشورة في هذا القسم حتى الآن." : `${results.length} مورد`}
            </p>
            <div className="mt-4">
              {results.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {results.map((r) => (
                    <ResourceCard key={r.id} resource={r} />
                  ))}
                </div>
              ) : (
                <div className="placeholder-slot p-5 text-sm">
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    {all.length > 0 ? (
                      <SearchX className="size-5 text-primary" />
                    ) : (
                      <BookOpenCheck className="size-5 text-primary" />
                    )}
                    {all.length > 0 ? "لا توجد موارد مطابقة لبحثك في هذا القسم." : category.emptyNote}
                  </p>
                  {all.length === 0 && (
                    <p className="mt-2 text-muted-foreground">
                      سيظهر كل مورد في بطاقة تعرض: العنوان، والنوع، والمصدر، ووصفًا مختصرًا، ورابط الوصول إن توفر.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <aside className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <img
              src={categoryImages[category.id]}
              alt=""
              width={1024}
              height={640}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-5">
              <p className="text-sm font-bold">أنواع الموارد في هذا القسم</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.resourceTypes.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
