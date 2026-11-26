import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpenText,
  CircleHelp,
  ClipboardList,
  Image as ImageIcon,
  PlayCircle,
  Target,
} from "lucide-react";
import type { ReactNode } from "react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { AtomOrnament } from "@/components/decor/MoleculeArt";
import { Button } from "@/components/ui/button";
import { PLACEHOLDER_LESSON_COUNT } from "@/data/sections";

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

function Hint({ children }: { children: ReactNode }) {
  return <p className="placeholder-slot p-4 text-sm text-muted-foreground">{children}</p>;
}

/** Unified lesson layout. All text is placeholder until approved scientific content is supplied. */
export function LessonTemplate({ lessonNumber }: { lessonNumber: number }) {
  const hasNext = lessonNumber < PLACEHOLDER_LESSON_COUNT;

  return (
    <>
      <header className="relative overflow-hidden bg-hero">
        <AtomOrnament className="absolute -top-6 end-2 size-40 text-primary/8" />
        <div className="container-page relative py-10 md:py-14">
          <BackHomeLink />
          <p className="mt-6 text-sm font-bold text-gold">الدرس {lessonNumber}</p>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">عنوان الدرس</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            يظهر هنا عنوان الدرس ووصفه المختصر عند إضافة المحتوى المعتمد.
          </p>
        </div>
      </header>

      <div className="container-page grid gap-6 py-10 md:py-14 lg:grid-cols-[1fr_18rem] lg:items-start">
        <div className="grid gap-6">
          <LessonBlock icon={Target} title="أهداف التعلم">
            <ul className="grid gap-2">
              {[1, 2, 3].map((n) => (
                <li key={n} className="flex items-center gap-3 text-muted-foreground">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/25 text-sm font-bold text-ink">
                    {n}
                  </span>
                  هدف تعلم مؤقت — يُستبدل بالهدف المعتمد.
                </li>
              ))}
            </ul>
          </LessonBlock>

          <LessonBlock icon={BookOpenText} title="مقدمة الدرس">
            <Hint>مكان مخصص لمقدمة الدرس.</Hint>
          </LessonBlock>

          <LessonBlock icon={PlayCircle} title="الفيديو التعليمي">
            <div className="placeholder-slot grid aspect-video place-items-center">
              <div className="text-center text-muted-foreground">
                <PlayCircle className="mx-auto size-14 text-primary/60" />
                <p className="mt-2 text-sm">مكان مخصص للفيديو التعليمي</p>
              </div>
            </div>
          </LessonBlock>

          <LessonBlock icon={ClipboardList} title="الملخص">
            <Hint>مكان مخصص لملخص الدرس.</Hint>
          </LessonBlock>

          <LessonBlock icon={ImageIcon} title="الأمثلة والرسومات">
            <div className="grid gap-4 sm:grid-cols-2">
              <Hint>مكان مخصص لمثال أو رسم توضيحي.</Hint>
              <Hint>مكان مخصص لمثال أو رسم توضيحي.</Hint>
            </div>
          </LessonBlock>

          <LessonBlock icon={CircleHelp} title="الأسئلة والأنشطة">
            <Hint>مكان مخصص لأسئلة الدرس وأنشطته.</Hint>
          </LessonBlock>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <BackHomeLink />
            {hasNext ? (
              <Button asChild variant="hero" size="xl">
                <Link to="/lessons/$lessonId" params={{ lessonId: String(lessonNumber + 1) }}>
                  الدرس التالي
                  <ArrowLeft />
                </Link>
              </Button>
            ) : (
              <Button asChild variant="gold" size="xl">
                <Link to="/basics">
                  العودة إلى الأقسام
                  <ArrowLeft />
                </Link>
              </Button>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card p-5 shadow-card lg:sticky lg:top-24">
          <h2 className="text-base font-bold">محتويات الدرس</h2>
          <ol className="mt-3 grid gap-1 text-sm text-muted-foreground">
            {[
              "أهداف التعلم",
              "مقدمة الدرس",
              "الفيديو التعليمي",
              "الملخص",
              "الأمثلة والرسومات",
              "الأسئلة والأنشطة",
            ].map((t, i) => (
              <li key={t} className="flex items-center gap-2 py-1">
                <span className="size-1.5 rounded-full bg-gold" />
                {i + 1}. {t}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}
