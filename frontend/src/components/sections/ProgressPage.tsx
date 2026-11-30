import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpenCheck, CheckCircle2, Circle, RotateCcw, Trophy } from "lucide-react";

import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import {
  clearLocalProgress,
  getCompletedLessonIds,
  LOCAL_PROGRESS_EVENT,
} from "@/lib/localProgress";

type Unit = {
  id: number;
  title: string;
  section: string;
};

type Lesson = {
  id: number;
  title: string;
  description: string | null;
  unit_id: number;
};

const learningSections = ["أساسيات الكيمياء", "موضوعات الأولمبياد"];

export function ProgressPage({ embedded = false }: { embedded?: boolean } = {}) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const refresh = () => setCompletedIds(getCompletedLessonIds());
    refresh();
    window.addEventListener(LOCAL_PROGRESS_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(LOCAL_PROGRESS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function loadLessons() {
      try {
        setLoading(true);
        setError("");
        const unitsBySection = await Promise.all(
          learningSections.map(async (section) => {
            const units = await apiFetch<Unit[]>(
              `/api/units?section=${encodeURIComponent(section)}`,
            );
            const lists = await Promise.all(
              units.map((unit) =>
                apiFetch<Lesson[]>(`/api/units/${unit.id}/lessons`),
              ),
            );
            return lists.flat();
          }),
        );
        if (active) setLessons(unitsBySection.flat());
      } catch {
        if (active) setError("تعذّر تحميل قائمة الدروس. تحققي من الاتصال ثم أعيدي المحاولة.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadLessons();
    return () => { active = false; };
  }, []);

  const completed = useMemo(
    () => lessons.filter((lesson) => completedIds.includes(lesson.id)),
    [lessons, completedIds],
  );
  const percent = lessons.length
    ? Math.round((completed.length / lessons.length) * 100)
    : 0;

  return (
    <>
      {!embedded && (
        <PageHeader
          eyebrow="رحلتك التعليمية"
          title="مستوى التقدم"
          subtitle="تابع ما أنجزته في فَهْم"
          description="تُحفظ الدروس المكتملة على هذا الجهاز والمتصفح، دون الحاجة إلى حساب أو قاعدة بيانات."
          icon={Trophy}
        />
      )}

      <section className={embedded ? "container-page py-4 md:py-6" : "container-page py-10 md:py-14"}>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">إنجازك في الدروس</p>
              <p className="mt-1 text-3xl font-extrabold text-primary">
                {completed.length} <span className="text-lg font-semibold text-muted-foreground">من {lessons.length}</span>
              </p>
            </div>
            <div className="grid size-20 place-items-center rounded-full border-4 border-primary/20 bg-primary/5 text-xl font-extrabold text-primary">
              {percent}%
            </div>
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {lessons.length === 0
              ? "ستظهر إحصاءاتك هنا بعد تحميل الدروس."
              : completed.length === lessons.length
                ? "أحسنت! أكملت جميع الدروس المتاحة."
                : `بقي لك ${lessons.length - completed.length} درسًا لإكمال الدروس المتاحة.`}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">قائمة الدروس</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (window.confirm("هل تريدين مسح سجل التقدم المحفوظ على هذا الجهاز؟")) {
                clearLocalProgress();
                setCompletedIds([]);
              }
            }}
            disabled={completedIds.length === 0}
          >
            <RotateCcw className="size-4" />
            مسح التقدم
          </Button>
        </div>

        {loading && <p className="mt-5 text-muted-foreground">جارٍ تحميل الدروس...</p>}
        {error && <p role="alert" className="mt-5 rounded-xl border border-destructive/30 p-4 text-destructive">{error}</p>}
        {!loading && !error && lessons.length === 0 && (
          <p className="mt-5 rounded-xl border border-border p-5 text-muted-foreground">لا توجد دروس متاحة لعرضها حاليًا.</p>
        )}

        {!loading && !error && lessons.length > 0 && (
          <div className="mt-5 grid gap-3">
            {lessons.map((lesson) => {
              const done = completedIds.includes(lesson.id);
              return (
                <Link
                  key={lesson.id}
                  to="/lessons/$lessonId"
                  params={{ lessonId: String(lesson.id) }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-secondary/40"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    {done
                      ? <CheckCircle2 className="size-5 shrink-0 text-green-600" />
                      : <Circle className="size-5 shrink-0 text-muted-foreground" />}
                    <span className="min-w-0">
                      <span className="block font-semibold">{lesson.title}</span>
                      {lesson.description && (
                        <span className="mt-1 block truncate text-sm text-muted-foreground">{lesson.description}</span>
                      )}
                    </span>
                  </span>
                  <span className={done ? "shrink-0 text-sm font-semibold text-green-600" : "shrink-0 text-sm text-muted-foreground"}>
                    {done ? "مكتمل" : "غير مكتمل"}
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex items-center gap-3 rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">
          <BookOpenCheck className="size-5 shrink-0 text-primary" />
          يتحدّث هذا السجل عند الضغط على «إكمال الدرس» في نهاية الدرس.
        </div>
      </section>
    </>
  );
}
