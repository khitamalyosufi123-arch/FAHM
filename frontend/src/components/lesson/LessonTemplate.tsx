import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  BookOpenText,
  PlayCircle,
  Target,
  CheckCircle2,
  MessageCircleQuestion,
  FlaskConical,
  ClipboardCheck,
  BrainCircuit,
} from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { AtomOrnament } from "@/components/decor/MoleculeArt";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { MarkdownContent } from "@/components/lesson/MarkdownContent";

import { completeLessonLocally, isLessonCompleted } from "@/lib/localProgress";
import type { Lesson } from "@/routes/lessons.$lessonId";

type LessonContent = {
  id: number;
  lesson_id: number;
  content_type: string;
  title: string | null;
  content: string | null;
  media_url: string | null;
  sort_order: number;
};

type LessonPage = {
  id: string;
  title: string;
  content: string;
};

function splitLessonIntoPages(content: string | null): LessonPage[] {
  if (!content?.trim()) return [];

  const blocks = content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const sections: { title: string; blocks: string[] }[] = [];
  for (const block of blocks) {
    const heading = block.match(/^#{1,3}\s+(.+)$/);
    if (heading) {
      sections.push({ title: heading[1].replace(/[*_]/g, ""), blocks: [block] });
    } else if (sections.length) {
      sections[sections.length - 1].blocks.push(block);
    } else {
      sections.push({ title: "مقدمة الدرس", blocks: [block] });
    }
  }

  const pages: LessonPage[] = [];
  for (const section of sections) {
    const headingBlock = section.blocks[0].match(/^#{1,3}\s+(.+)$/);
    const bodyBlocks = headingBlock ? section.blocks.slice(1) : section.blocks;
    const pageChunks: string[][] = [];
    for (let i = 0; i < bodyBlocks.length; i += 3) {
      pageChunks.push(bodyBlocks.slice(i, i + 3));
    }
    if (pageChunks.length === 0) pageChunks.push([]);
    pageChunks.forEach((chunk, index) => {
      pages.push({
        id: `${section.title}-${index}`,
        title: index === 0 ? section.title : `${section.title} (تابع)`,
        content: chunk.join("\n\n"),
      });
    });
  }

  return pages.filter((page) => page.content.trim());
}

export function LessonTemplate({ lesson }: { lesson: Lesson }) {
  const objectives = Array.isArray(lesson.objectives)
    ? lesson.objectives
    : typeof lesson.objectives === "string"
      ? [lesson.objectives]
      : [];

  const [isCompleted, setIsCompleted] = useState(false);
  const [lessonContents, setLessonContents] = useState<LessonContent[]>([]);
  const [contentsLoading, setContentsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const legacyPages = useMemo(() => splitLessonIntoPages(lesson.content), [lesson.content]);
  const displayPages = lessonContents.length > 0 ? lessonContents : legacyPages;
  const currentPageData = displayPages[currentPage];
  const currentPageText = currentPageData?.content ?? (displayPages.length === 0 ? lesson.content ?? "" : "");
  const currentPageTitle = currentPageData?.title ?? lesson.title;
  const assistantQuestion = "أدرس درس \"" + lesson.title + "\"، وتحديدًا صفحة \"" + currentPageTitle + "\". اشرح لي محتوى هذه الصفحة بوضوح وتدرج، وساعدني على فهم الأفكار وحل الأنشطة دون إعطائي الإجابة مباشرة.\n\n" + currentPageText;
  const [progressError, setProgressError] = useState("");

  useEffect(() => {
    setIsCompleted(isLessonCompleted(lesson.id));
    setProgressError("");
  }, [lesson.id]);

  useEffect(() => {
    let active = true;
    setContentsLoading(true);
    setCurrentPage(0);
    apiFetch<LessonContent[]>(`/api/lessons/${lesson.id}/contents`)
      .then((items) => { if (active) setLessonContents(Array.isArray(items) ? items : []); })
      .catch((error) => { console.error("Error fetching lesson contents:", error); if (active) setLessonContents([]); })
      .finally(() => { if (active) setContentsLoading(false); });
    return () => { active = false; };
  }, [lesson.id]);

  const handleCompleteLesson = () => {
    try {
      setProgressError("");
      completeLessonLocally(lesson.id);
      setIsCompleted(true);
    } catch (error) {
      console.error("Error saving local lesson progress:", error);
      setProgressError("تعذر حفظ التقدم على هذا الجهاز.");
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

      <div className="container-page min-w-0 overflow-x-hidden py-6 md:py-14">
        <div className="grid min-w-0 gap-5 md:gap-6">

          <section className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-card md:p-7">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                <Target className="size-5" />
              </span>
              أهداف الدرس
            </h2>

            <div className="mt-4">
              {objectives.length > 0 ? (
                <ul className="grid gap-2">
                  {objectives.map((objective, index) => (
                    <li
                      key={index}
                      className="flex min-w-0 items-start gap-3 text-right text-muted-foreground"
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
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                  <BookOpenText className="size-5" />
                </span>
                محتوى الدرس
              </h2>
              {!contentsLoading && (
                <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-primary">
                  الصفحة {currentPage + 1} من {Math.max(displayPages.length, 1)}
                </span>
              )}
            </div>

            <div className="mt-5 min-h-56 min-w-0 break-words">
              {contentsLoading ? (
                <p className="py-12 text-center text-muted-foreground">جارٍ تحميل صفحات الدرس...</p>
              ) : displayPages.length > 0 ? (
                <>
                  {displayPages[currentPage]?.title && (
                    <h3 className="mb-4 text-xl font-bold text-primary">{displayPages[currentPage].title}</h3>
                  )}
                  {"content_type" in displayPages[currentPage] && displayPages[currentPage].content_type === "video" && displayPages[currentPage].media_url ? (
                    <div className="overflow-hidden rounded-xl">
                      <iframe src={displayPages[currentPage].media_url!} title={displayPages[currentPage].title || "فيديو الدرس"} className="block aspect-video max-h-[220px] w-full md:max-h-none" allowFullScreen />
                    </div>
                  ) : displayPages[currentPage]?.content ? (
                    <MarkdownContent content={displayPages[currentPage].content!} lessonTitle={lesson.title} />
                  ) : "media_url" in displayPages[currentPage] && displayPages[currentPage].media_url ? (
                    <a className="font-bold text-primary underline" href={displayPages[currentPage].media_url!} target="_blank" rel="noreferrer">فتح المادة التعليمية</a>
                  ) : (
                    <p className="text-muted-foreground">لا يوجد محتوى في هذه الصفحة.</p>
                  )}
                </>
              ) : lesson.content ? (
                <MarkdownContent content={lesson.content} lessonTitle={lesson.title} />
              ) : (
                <p className="py-12 text-center text-muted-foreground">لا يوجد محتوى متاح لهذا الدرس حاليًا.</p>
              )}
              {currentPageText.trim() && (
                <a
                  href={`/assistant?question=${encodeURIComponent(assistantQuestion)}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
                >
                  <MessageCircleQuestion className="size-5" />
                  اسأل فَهْم عن محتوى هذه الصفحة
                </a>
              )}
            </div>

            {!contentsLoading && displayPages.length > 0 && currentPage === displayPages.length - 1 && (
              <div className="mt-8 rounded-xl border border-border bg-secondary/40 p-5">
                <h3 className="text-lg font-bold">أكملت صفحات الدرس؟</h3>
                {isCompleted ? (
                  <>
                  <div className="mt-3 flex items-center gap-2 font-medium text-green-600">
                    <CheckCircle2 className="size-5" />
                    لقد أكملت هذا الدرس بنجاح.
                  </div>
                  <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <p className="text-sm font-extrabold text-primary">رحلتك التالية</p>
                    <p className="mt-1 text-sm text-muted-foreground">لا تتوقف عند قراءة الدرس. انتقل بالترتيب من التجربة إلى التقييم ثم التطبيق.</p>
                    <div className="mt-4 grid gap-3">
                      <Link to="/lab" className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 font-semibold transition hover:border-primary/40">
                        <span className="flex items-center gap-2"><FlaskConical className="size-5 text-primary"/> 1. المختبر التفاعلي</span><ArrowLeft className="size-4 text-primary"/>
                      </Link>
                      <Link to="/practice-hub" className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 font-semibold transition hover:border-primary/40">
                        <span className="flex items-center gap-2"><ClipboardCheck className="size-5 text-primary"/> 2. اختبارات الدروس</span><ArrowLeft className="size-4 text-primary"/>
                      </Link>
                      <Link to="/problem-arena" className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3 font-semibold transition hover:border-primary/40">
                        <span className="flex items-center gap-2"><BrainCircuit className="size-5 text-primary"/> 3. حل المسائل</span><ArrowLeft className="size-4 text-primary"/>
                      </Link>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-muted-foreground">ملاحظة: المختبر المتاح حاليًا يحتوي على نموذج الإيثين؛ ربط تجربة تفاعلية مستقلة بكل درس ما زال يحتاج إلى إعداد أنشطة الدروس.</p>
                  </div>
                  </>
                ) : (
                  <>
                    <p className="mt-2 text-sm text-muted-foreground">يمكنك الآن تسجيل إكمال الدرس.</p>
                    <Button variant="gold" size="xl" className="mt-4" onClick={handleCompleteLesson}>
                      إكمال الدرس
                      <CheckCircle2 />
                    </Button>
                  </>
                )}
                {progressError && <p className="mt-3 text-sm text-destructive">{progressError}</p>}
              </div>
            )}

            {!contentsLoading && displayPages.length > 1 && (
              <div className="mt-8 flex min-w-0 items-center justify-between gap-2 border-t border-border pt-5">
                <Button variant="outline" size="lg" className="shrink-0 px-3" onClick={() => setCurrentPage((page) => Math.max(0, page - 1))} disabled={currentPage === 0}>
                  <ChevronRight className="ms-1 size-4" />
                  السابق
                </Button>
                <span className="min-w-0 flex-1 text-center text-sm font-semibold text-muted-foreground">
                  {currentPage + 1} / {displayPages.length}
                </span>
                <Button variant="gold" size="lg" className="shrink-0 px-3" onClick={() => setCurrentPage((page) => Math.min(displayPages.length - 1, page + 1))} disabled={currentPage === displayPages.length - 1}>
                  التالي
                  <ChevronLeft className="ms-1 size-4" />
                </Button>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                <PlayCircle className="size-5" />
              </span>
              فيديو توضيحي
            </h2>

            <div className="mt-4">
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
                <div className="placeholder-slot grid aspect-video max-h-[220px] place-items-center md:max-h-none">
                  <div className="text-center text-muted-foreground">
                    <PlayCircle className="mx-auto size-14 text-primary/60" />
                    <p className="mt-2 text-sm">
                      لم يُضف فيديو لهذا الدرس بعد.
                    </p>
                  </div>
                </div>
              )}
            </div>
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
      </div>
    </>
  );
}
