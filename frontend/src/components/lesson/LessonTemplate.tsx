
import { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpenText,
  CircleHelp,
  ClipboardList,
  Image as ImageIcon,
  PlayCircle,
  Target,
  CheckCircle2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { AtomOrnament } from "@/components/decor/MoleculeArt";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";
import type { Lesson } from "@/routes/lessons.$lessonId";

type LessonProgress = {
  lesson_id: number;
  is_completed: boolean;
  completed_at: string | null;
};

function LessonBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Target;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
      <h2 className="flex items-center gap-3 text-xl font-bold">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose prose-sm max-w-none text-foreground dark:prose-invert prose-headings:font-bold prose-a:text-primary">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function LessonTemplate({ lesson }: { lesson: Lesson }) {
  const objectives = Array.isArray(lesson.objectives)
    ? lesson.objectives
    : typeof lesson.objectives === "string"
      ? [lesson.objectives]
      : [];

  const [isCompleted, setIsCompleted] = useState(false);
  const [progressLoading, setProgressLoading] = useState(true);
  const [savingProgress, setSavingProgress] = useState(false);
  const [progressError, setProgressError] = useState("");

  const fetchProgress = useCallback(async () => {
    try {
      setProgressLoading(true);
      setProgressError("");

      const session = await ensureAnonymousSession();

      const progress = await apiFetch<LessonProgress[]>("/api/progress", {
        accessToken: session.access_token,
      });

      const currentLesson = progress.find(
        (item) => Number(item.lesson_id) === lesson.id
      );

      setIsCompleted(currentLesson?.is_completed === true);
    } catch (error) {
      console.error("Error fetching lesson progress:", error);
      setProgressError("تعذر تحميل حالة تقدم الدرس.");
    } finally {
      setProgressLoading(false);
    }
  }, [lesson.id]);

  useEffect(() => {
    void fetchProgress();
  }, [fetchProgress]);

  const handleCompleteLesson = async () => {
    try {
      setSavingProgress(true);
      setProgressError("");

      const session = await ensureAnonymousSession();

      await apiFetch<LessonProgress[]>(
        `/api/progress/${lesson.id}`,
        {
          method: "POST",
          accessToken: session.access_token,
        }
      );

      setIsCompleted(true);
    } catch (error) {
      console.error("Error completing lesson:", error);
      setProgressError("تعذر حفظ إكمال الدرس. حاول مرة أخرى.");
    } finally {
      setSavingProgress(false);
    }
  };

  return (
    <>
      <header className="relative overflow-hidden bg-hero">
        <AtomOrnament className="absolute -top-6 end-2 size-40 text-primary/8" />
        <div className="container-page relative py-10 md:py-14">
          <BackHomeLink />
          <p className="mt-6 text-sm font-bold text-gold">
            الدرس {lesson.sort_order}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">
            {lesson.title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {lesson.description || "لا يوجد وصف متاح لهذا الدرس."}
          </p>
        </div>
      </header>

      <div className="container-page grid gap-6 py-10 md:py-14 lg:grid-cols-[1fr_18rem] lg:items-start">
        <div className="grid gap-6">
          <LessonBlock icon={Target} title="أهداف التعلم">
            {objectives.length > 0 ? (
              <ul className="grid gap-2">
                {objectives.map((objective, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/25 text-sm font-bold text-ink">
                      {index + 1}
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                لم تُضف أهداف لهذا الدرس بعد.
              </p>
            )}
          </LessonBlock>

          <LessonBlock icon={BookOpenText} title="محتوى الدرس">
            {lesson.content ? (
              <MarkdownContent content={lesson.content} />
            ) : (
              <p className="text-sm text-muted-foreground">
                لا يوجد محتوى متاح لهذا الدرس حاليًا.
              </p>
            )}
          </LessonBlock>

          <LessonBlock icon={PlayCircle} title="الفيديو التعليمي">
            {lesson.video_url ? (
              <div className="overflow-hidden rounded-xl">
                <iframe
                  src={lesson.video_url}
                  title={`فيديو ${lesson.title}`}
                  className="aspect-video w-full"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="placeholder-slot grid aspect-video place-items-center">
                <div className="text-center text-muted-foreground">
                  <PlayCircle className="mx-auto size-14 text-primary/60" />
                  <p className="mt-2 text-sm">
                    لم يُضف فيديو لهذا الدرس بعد.
                  </p>
                </div>
              </div>
            )}
          </LessonBlock>

          <LessonBlock icon={ClipboardList} title="الملخص">
            {lesson.summary_url ? (
              <a
                href={lesson.summary_url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline"
              >
                عرض ملخص الدرس
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">
                لم يُضف ملخص لهذا الدرس بعد.
              </p>
            )}
          </LessonBlock>

          <LessonBlock icon={ImageIcon} title="الأمثلة والرسومات">
            <p className="text-sm text-muted-foreground">
              ستظهر الأمثلة والرسومات عند إضافتها إلى محتويات الدرس.
            </p>
          </LessonBlock>

          <LessonBlock icon={CircleHelp} title="الأسئلة والأنشطة">
            <p className="text-sm text-muted-foreground">
              ستظهر الأسئلة والأنشطة هنا عند ربطها بالدرس.
            </p>
          </LessonBlock>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
            <h2 className="text-lg font-bold">تقدمك في هذا الدرس</h2>

            {progressLoading ? (
              <p className="mt-3 text-sm text-muted-foreground">
                جارٍ تحميل حالة التقدم...
              </p>
            ) : isCompleted ? (
              <p className="mt-3 flex items-center gap-2 font-medium text-green-600">
                <CheckCircle2 className="size-5" />
                لقد أكملت هذا الدرس بنجاح.
              </p>
            ) : (
              <div className="mt-3">
                <p className="text-sm text-muted-foreground">
                  عند الانتهاء من دراسة الدرس، اضغط على الزر لتسجيل إكماله.
                </p>
                <Button
                  variant="gold"
                  size="xl"
                  className="mt-4"
                  onClick={handleCompleteLesson}
                  disabled={savingProgress}
                >
                  {savingProgress ? "جارٍ الحفظ..." : "إكمال الدرس"}
                  {!savingProgress && <CheckCircle2 />}
                </Button>
              </div>
            )}

            {progressError && (
              <p className="mt-3 text-sm text-destructive">
                {progressError}
              </p>
            )}
          </section>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <BackHomeLink />
            <Button asChild variant="gold" size="xl">
              <Link to="/basics">
                العودة إلى الأقسام
                <ArrowLeft />
              </Link>
            </Button>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card p-5 shadow-card lg:sticky lg:top-24">
          <h2 className="text-base font-bold">محتويات الدرس</h2>
          <ol className="mt-3 grid gap-1 text-sm text-muted-foreground">
            {[
              "أهداف التعلم",
              "محتوى الدرس",
              "الفيديو التعليمي",
              "الملخص",
              "الأمثلة والرسومات",
              "الأسئلة والأنشطة",
            ].map((title, index) => (
              <li key={title} className="flex items-center gap-2 py-1">
                <span className="size-1.5 rounded-full bg-gold" />
                {index + 1}. {title}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}
