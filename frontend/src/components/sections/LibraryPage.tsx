import { Link } from "@tanstack/react-router";
import { ArrowLeft, SearchX } from "lucide-react";
import { useMemo, useState } from "react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { categoryImages } from "@/components/library/categoryImages";
import { LibrarySearch, ResourceCard } from "@/components/library/LibraryParts";
import {
  countResources,
  filterResources,
  libraryCategories,
  libraryResources,
} from "@/data/library";
import { getSection } from "@/data/sections";

/** Olympiad Library overview: four reference categories, each opening its own page, plus a library-wide search. */
export function LibraryPage() {
  const section = getSection("/library");
  const [query, setQuery] = useState("");
  const searching = query.trim() !== "";
  const results = useMemo(() => filterResources(libraryResources, { query }), [query]);

  return (
    <>
      <PageHeader
        eyebrow="مكتبة مراجع رقمية"
        title={section.titleAr}
        subtitle={section.titleEn}
        description="مكتبة مراجع علمية رقمية في الكيمياء، تجمع المصادر الموثوقة وتنظّمها في أربعة أقسام ليصل إليها الطالب بسهولة."
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <LibrarySearch value={query} onChange={setQuery} />

        {searching ? (
          <div className="mt-8" aria-live="polite">
            <h2 className="title-rule text-2xl font-bold">نتائج البحث</h2>
            {results.length > 0 ? (
              <>
                <p className="mt-6 text-sm text-muted-foreground">{results.length} مورد مطابق</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((r) => (
                    <ResourceCard key={r.id} resource={r} showCategory />
                  ))}
                </div>
              </>
            ) : (
              <p className="placeholder-slot mt-6 flex items-center gap-2 p-5 text-sm font-semibold text-ink">
                <SearchX className="size-5 text-primary" />
                {libraryResources.length === 0
                  ? "لا توجد موارد منشورة في المكتبة حتى الآن."
                  : "لا توجد موارد مطابقة لبحثك."}
              </p>
            )}
          </div>
        ) : null}

        <h2 className="title-rule mt-12 text-2xl font-bold">أقسام المكتبة</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {libraryCategories.map((c) => {
            const Icon = c.icon;
            const count = countResources(c.id);
            return (
              <Link
                key={c.id}
                to="/library/$categoryId"
                params={{ categoryId: c.id }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover focus-visible:-translate-y-1"
              >
                <div className="relative">
                  <div className="aspect-[16/9] overflow-hidden bg-secondary">
                    <img
                      src={categoryImages[c.id]}
                      alt=""
                      loading="lazy"
                      width={1024}
                      height={640}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute bottom-0 start-5 grid size-14 translate-y-1/2 place-items-center rounded-2xl border-4 border-card bg-primary text-primary-foreground shadow-brand">
                    <Icon className="size-6" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 pt-10">
                  <h3 className="text-xl font-bold">{c.titleAr}</h3>
                  <p className="text-xs font-semibold text-primary/70" dir="ltr" lang="en">
                    {c.titleEn}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.purpose}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                      {count} مورد
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                      تصفّح القسم
                      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
