
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Atom,
  Lightbulb,
  Search,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Send,
  LoaderCircle,
  Bot,
  User,
} from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { apiFetch, ApiError } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";

const stages = [
  {
    number: 1,
    title: "المفاجأة",
    description: "تخيّل عالمًا اختفى منه العنصر",
    icon: Lightbulb,
  },
  {
    number: 2,
    title: "البحث",
    description: "اكتشف الأسباب والنتائج",
    icon: Search,
  },
  {
    number: 3,
    title: "الحلول",
    description: "فكّر في البدائل والحلول",
    icon: FlaskConical,
  },
];

const stageContent = [
  {
    heading: "ماذا لو اختفى الحديد من العالم؟",
    description:
      "افترض أن جميع ذرات عنصر الحديد اختفت فجأة من الأرض. كيف سيتغير عالمنا؟",
    question: "ما أول شيء تتوقع أن يتأثر باختفاء الحديد؟",
  },
  {
    heading: "لنبحث عن الأسباب",
    description:
      "حان وقت البحث في الأسباب العلمية وراء النتائج التي توقعتها.",
    question: "لماذا تعتقد أن اختفاء الحديد سيؤثر في هذه المجالات؟",
  },
  {
    heading: "حان وقت التفكير في الحلول",
    description:
      "بعد استكشاف آثار اختفاء الحديد، فكّر في البدائل الممكنة.",
    question: "ما البدائل التي تقترحها لتعويض بعض استخدامات الحديد؟",
  },
];

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatResponse = {
  answer: string;
};

export function WhatIfPage() {
  const [stage, setStage] = useState(0);
  const [answer, setAnswer] = useState("");
  const [histories, setHistories] = useState<
    Record<number, ChatMessage[]>
  >({
    1: [],
    2: [],
    3: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const current = stageContent[stage];
  const currentHistory = histories[stage + 1] || [];

  async function sendAnswer() {
    const message = answer.trim();

    if (!message || loading) {
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const session = await ensureAnonymousSession();

      const result = await apiFetch<ChatResponse>(
        "/api/ai/what-if",
        {
          method: "POST",
          accessToken: session.access_token,
          body: {
            message,
            stage: stage + 1,
            history: currentHistory,
          },
        }
      );

      if (!result.answer) {
        throw new Error("لم يصل رد من المساعد");
      }

      setHistories((previous) => ({
        ...previous,
        [stage + 1]: [
          ...(previous[stage + 1] || []),
          { role: "user", content: message },
          { role: "assistant", content: result.answer },
        ],
      }));
    } catch (err) {
      setAnswer(message);

      if (err instanceof ApiError) {
        if (err.status === 401) {
          setError("انتهت جلسة الطالب. أعد تحميل الصفحة وحاول مجددًا.");
        } else if (err.status === 429) {
          setError("وصلت إلى الحد المسموح من الأسئلة. انتظر قليلًا ثم حاول.");
        } else if (err.status === 503) {
          setError("خدمة الذكاء الاصطناعي غير مكتملة الإعداد حاليًا.");
        } else {
          setError("تعذر إرسال الإجابة. حاول مرة أخرى.");
        }
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "حدث خطأ غير متوقع. حاول مرة أخرى."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function changeStage(nextStage: number) {
    if (loading || nextStage < 0 || nextStage > 2) {
      return;
    }

    setStage(nextStage);
    setAnswer("");
    setError("");
  }

  return (
    <>
      <PageHeader
        eyebrow="تجربة التفكير العلمي"
        title="ماذا لو اختفى هذا العنصر؟"
        subtitle="What If This Element Disappeared?"
        description="رحلة علمية تناقش فيها آثار اختفاء العناصر الكيميائية وتبحث عن الأسباب والحلول."
        icon={Atom}
        actions={<BackHomeLink />}
      />

      <main className="container-page py-10 md:py-14">
        <section className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary">
                <Atom className="size-7" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">
                  العنصر المختار
                </p>
                <h2 className="text-xl font-bold">الحديد (Fe)</h2>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2">
              {stages.map((item, index) => {
                const Icon = item.icon;
                const active = stage === index;
                const completed =
                  (histories[index + 1] || []).length > 0;

                return (
                  <button
                    key={item.number}
                    type="button"
                    disabled={loading}
                    onClick={() => changeStage(index)}
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : completed
                          ? "border-primary/30 bg-secondary"
                          : "border-border bg-background"
                    }`}
                  >
                    <Icon className="mx-auto size-5" />
                    <span className="mt-2 block text-sm font-bold">
                      {item.title}
                    </span>
                    <span className="mt-1 hidden text-xs text-muted-foreground sm:block">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl bg-secondary/40 p-5 md:p-7">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="size-5" />
                <span className="text-sm font-bold">
                  المرحلة {stage + 1} من 3
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold">
                {current.heading}
              </h2>

              <p className="mt-4 leading-8 text-muted-foreground">
                {current.description}
              </p>

              <div className="mt-6 rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="size-5 text-primary" />
                  <span className="font-bold">سؤال للتفكير</span>
                </div>
                <p className="mt-3 leading-7">{current.question}</p>
              </div>

              <div className="mt-6 space-y-4">
                {currentHistory.map((item, index) => (
                  <div
                    key={`${stage}-${index}`}
                    className={`flex gap-3 ${
                      item.role === "user"
                        ? "flex-row-reverse"
                        : "flex-row"
                    }`}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card text-primary">
                      {item.role === "user" ? (
                        <User className="size-5" />
                      ) : (
                        <Bot className="size-5" />
                      )}
                    </span>

                    <div
                      dir="rtl"
                      className={`min-w-0 max-w-[88%] overflow-hidden rounded-2xl p-4 leading-8 break-words [overflow-wrap:anywhere] ${
                        item.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-card"
                      }`}
                    >
                      {item.role === "assistant" ? (
                        <div className="space-y-3 text-right [&_h1]:mb-2 [&_h1]:mt-4 [&_h1]:text-xl [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:font-semibold [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pr-6 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pr-6 [&_li]:ps-1 [&_strong]:font-bold [&_blockquote]:my-3 [&_blockquote]:border-r-2 [&_blockquote]:border-primary [&_blockquote]:pr-3 [&_blockquote]:text-muted-foreground [&_hr]:my-4 [&_hr]:border-border [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1 [&_code]:py-0.5 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-secondary [&_pre]:p-3">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              table: ({ children }) => (
                                <div className="my-3 w-full max-w-full overflow-x-auto rounded-lg border border-border">
                                  <table className="w-full min-w-[460px] border-collapse text-right text-sm">
                                    {children}
                                  </table>
                                </div>
                              ),
                              thead: ({ children }) => <thead className="bg-primary/10">{children}</thead>,
                              th: ({ children }) => <th className="border-b border-border px-3 py-2 font-bold">{children}</th>,
                              td: ({ children }) => <td className="border-b border-border px-3 py-2 align-top">{children}</td>,
                            }}
                          >
                            {item.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap">{item.content}</div>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                    <LoaderCircle className="size-5 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">
                      فَهْم يفكر في إجابتك...
                    </span>
                  </div>
                )}
              </div>

              <label
                htmlFor="student-answer"
                className="mt-6 block font-semibold"
              >
                {currentHistory.length === 0
                  ? "اكتب إجابتك وابدأ النقاش"
                  : "تابع النقاش مع فَهْم"}
              </label>

              <textarea
                id="student-answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="اكتب فكرتك هنا..."
                rows={4}
                disabled={loading}
                maxLength={2000}
                className="mt-3 w-full rounded-xl border border-border bg-card p-4 outline-none focus:border-primary disabled:opacity-60"
              />

              {error && (
                <p className="mt-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <div className="mt-4 flex flex-wrap justify-between gap-3">
                <Button
                  variant="outline"
                  disabled={stage === 0 || loading}
                  onClick={() => changeStage(stage - 1)}
                >
                  <ArrowRight className="ml-2 size-4" />
                  المرحلة السابقة
                </Button>

                <Button
                  disabled={!answer.trim() || loading}
                  onClick={sendAnswer}
                >
                  {loading ? (
                    <LoaderCircle className="ml-2 size-4 animate-spin" />
                  ) : (
                    <Send className="ml-2 size-4" />
                  )}
                  إرسال الإجابة
                </Button>

                {stage < 2 && (
                  <Button
                    variant="outline"
                    disabled={loading}
                    onClick={() => changeStage(stage + 1)}
                  >
                    المرحلة التالية
                    <ArrowLeft className="mr-2 size-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
