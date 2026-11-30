
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, LayoutGrid, ListChecks } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { PlaceholderBlock } from "@/components/common/PlaceholderBlock";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { getSection, type SectionPath } from "@/data/sections";

type Unit = {
  id: number;
  title: string;
  section: string;
  description: string | null;
  sort_order: number;
};

type LessonItem = {
  id: number;
  title: string;
  description: string | null;
  objectives: string[] | null;
  video_url: string | null;
  summary_url: string | null;
  sort_order: number;
  unit_id: number;
};

const sectionNames: Partial<Record<SectionPath, string>> = {
  "/basics": "أساسيات الكيمياء",
  "/olympiad-topics": "موضوعات الأولمبياد",
};

/** Shared layout for the learning section pages. */
export function SectionPage({ path }: { path: SectionPath }) {
  const section = getSection(path);
  const sectionName = sectionNames[path] ?? section.titleAr;
  const [units, setUnits] = useState<Unit[]>([]);
  const [lessonsByUnit, setLessonsByUnit] = useState<Record<number, LessonItem[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionName) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadSection() {
      try {
        setLoading(true);
        setError(null);

        const fetchedUnits = await apiFetch<Unit[]>(
          `/api/units?section=${encodeURIComponent(sectionName)}`
        );

        const orderedUnits = [...fetchedUnits].sort((a, b) => a.sort_order - b.sort_order);
        const lessonLists = await Promise.all(
          orderedUnits.map(async (unit) => {
            const lessons = await apiFetch<LessonItem[]>(
              `/api/units/${unit.id}/lessons`
            );
            return [unit.id, [...lessons].sort((a, b) => a.sort_order - b.sort_order)] as const;
          })
        );

        if (!cancelled) {
          setUnits(orderedUnits);
          setLessonsByUnit(Object.fromEntries(lessonLists));
        }
      } catch {
        if (!cancelled) {
          setError("تعذّر تحميل بيانات القسم. تحققي من تشغيل الخادم والاتصال.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadSection();

    return () => {
      cancelled = true;
    };
  }, [sectionName]);

  const allLessons = units.flatMap((unit) => lessonsByUnit[unit.id] ?? []);

  return (
    <>
      <PageHeader
        eyebrow="قسم تعليمي"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="title-rule text-2xl font-bold">محتوى القسم</h2>
        </div>

        {sectionName ? (
          <div className="mt-8 grid gap-5">
            {loading && (
              <p className="text-muted-foreground">جارٍ تحميل الوحدات والدروس...</p>
            )}

            {error && (
              <p role="alert" className="rounded-xl border border-destructive/30 p-4 text-destructive">
                {error}
              </p>
            )}

            {!loading && !error && units.length === 0 && (
              <p className="text-muted-foreground">لا توجد وحدات مضافة لهذا القسم حتى الآن.</p>
            )}

            {!loading && !error && units.map((unit) => {
              const lessons = lessonsByUnit[unit.id] ?? [];

              return (
                <article
                  key={unit.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary">
                      <LayoutGrid className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold">{unit.title}</h3>
                      {unit.description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {unit.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    {lessons.length > 0 ? lessons.map((lesson) => (
                      <Link
                        key={lesson.id}
                        to="/lessons/$lessonId"
                        params={{ lessonId: String(lesson.id) }}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-secondary/50"
                      >
                        <span className="flex items-center gap-3">
                          <FileText className="size-5 shrink-0 text-primary" />
                          <span>
                            <span className="block font-semibold">{lesson.title}</span>
                            {lesson.description && (
                              <span className="mt-1 block text-sm text-muted-foreground">
                                {lesson.description}
                              </span>
                            )}
                          </span>
                        </span>
                        <ArrowLeft className="size-5 shrink-0 text-primary" />
                      </Link>
                    )) : (
                      <p className="text-sm text-muted-foreground">
                        لا توجد دروس في هذه الوحدة حتى الآن.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <PlaceholderBlock icon={LayoutGrid} title="الوحدات" note="ستُعرض وحدات هذا القسم لاحقًا." />
            <PlaceholderBlock icon={FileText} title="الدروس" note="ستُعرض قائمة الدروس لاحقًا." />
            <PlaceholderBlock icon={ListChecks} title="الأنشطة" note="ستُعرض الأنشطة المرتبطة بهذا القسم لاحقًا." />
          </div>
        )}

        <p className="mt-6 text-sm text-muted-foreground">
          {sectionName && !loading && !error
            ? `عدد الوحدات: ${units.length} — عدد الدروس: ${allLessons.length}`
            : ""}
        </p>
      </section>
    </>
  );
}
