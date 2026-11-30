
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowUp,
  Bot,
  Sparkles,
  User,
  MessageCircle,
  FlaskConical,
  LoaderCircle,
} from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { apiFetch, ApiError } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

const suggestedQuestions = [
  "ما الفرق بين العنصر والمركب والمخلوط؟",
  "ما الجسيمات التي تتكون منها الذرة، وما شحنة كل منها؟",
  "كيف تُرتب العناصر في الجدول الدوري الحديث؟",
  "ما الفرق بين الألكانات والألكينات والألكاينات؟",
];

const MAX_LENGTH = 2000;

export function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const linkedQuestion = params.get("question");
    if (linkedQuestion) setQuestion(linkedQuestion.slice(0, MAX_LENGTH));
  }, []);

  async function handleSend() {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || trimmedQuestion.length > MAX_LENGTH || isLoading) {
      return;
    }

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        role: "user",
        content: trimmedQuestion,
      },
    ]);

    setQuestion("");
    setIsLoading(true);

    try {
      const session = await ensureAnonymousSession();

      const result = await apiFetch<{ answer: string }>("/api/ai/chat", {
        method: "POST",
        accessToken: session.access_token,
        body: {
          message: trimmedQuestion,
        },
      });

      if (!result.answer || !result.answer.trim()) {
        throw new Error("Empty AI response");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          role: "assistant",
          content: result.answer,
        },
      ]);
    } catch (error) {
      let errorMessage =
        "تعذر الاتصال بالمساعد حاليًا. تحققي من اتصال الإنترنت وحاولي مرة أخرى.";

      if (error instanceof ApiError) {
        if (error.status === 401) {
          errorMessage =
            "تعذر التحقق من جلسة الطالب. أعيدي تحميل الصفحة وحاولي مرة أخرى.";
        } else if (error.status === 429) {
          errorMessage =
            "لقد وصلت إلى الحد المسموح من الأسئلة خلال دقيقة واحدة. انتظري قليلًا ثم حاولي مجددًا.";
        } else if (error.status === 503) {
          errorMessage =
            "خدمة الذكاء الاصطناعي لم تكتمل إعداداتها بعد.";
        } else if (error.status === 400) {
          errorMessage =
            "تعذر قبول السؤال. تأكدي من خلوه من معلومات الاتصال الشخصية.";
        } else if (error.status === 502) {
          errorMessage =
            "حدثت مشكلة أثناء الحصول على الإجابة من نموذج الذكاء الاصطناعي.";
        }
      }

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now(),
          role: "assistant",
          content: errorMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSuggestedQuestion(value: string) {
    setQuestion(value);
  }

  return (
    <main className="min-h-screen bg-background px-4 py-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <BackHomeLink />

        <PageHeader
          title="المساعد الذكي"
          description="اسأل فَهْم عن الكيمياء، واكتشف المفاهيم بطريقة مبسطة."
        />

        <section className="flex min-h-[65vh] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border p-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Bot size={25} />
            </div>

            <div>
              <h2 className="font-bold">فَهْم | المساعد التعليمي</h2>
              <p className="text-sm text-muted-foreground">
                رفيقك في رحلة فهم الكيمياء
              </p>
            </div>

            <Sparkles className="mr-auto text-primary" size={21} />
          </div>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="m-auto flex w-full max-w-md flex-col items-center gap-4 py-10 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MessageCircle size={32} />
                </div>

                <h3 className="text-xl font-bold">
                  أهلًا بك في مساعد فَهْم!
                </h3>

                <p className="text-sm leading-7 text-muted-foreground">
                  هل لديك سؤال في الكيمياء؟
                  اكتب سؤالك أو اختر أحد الأسئلة المقترحة للبدء.
                </p>

                <div className="w-full space-y-3 text-right">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <FlaskConical size={17} className="text-primary" />
                    أسئلة يمكنك البدء بها
                  </p>

                  {suggestedQuestions.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSuggestedQuestion(item)}
                      className="w-full rounded-xl border border-border bg-background p-3 text-right text-sm leading-6 transition-colors hover:border-primary hover:bg-primary/5"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User size={19} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-7 ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm bg-muted text-foreground"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <div
                        dir="rtl"
                        className="space-y-3 text-right [&_h1]:mb-3 [&_h1]:mt-5 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:font-semibold [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pr-6 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pr-6 [&_li]:ps-1 [&_strong]:font-bold [&_blockquote]:my-3 [&_blockquote]:border-r-2 [&_blockquote]:border-primary [&_blockquote]:pr-3 [&_blockquote]:text-muted-foreground [&_hr]:my-4 [&_hr]:border-border [&_code]:rounded [&_code]:bg-background/70 [&_code]:px-1 [&_code]:py-0.5 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-background/70 [&_pre]:p-3"
                      >
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            table: ({ children }) => (
                              <div className="my-3 w-full overflow-x-auto rounded-lg border border-border">
                                <table className="w-full min-w-[420px] border-collapse text-right text-sm">
                                  {children}
                                </table>
                              </div>
                            ),
                            thead: ({ children }) => (
                              <thead className="bg-primary/10">{children}</thead>
                            ),
                            th: ({ children }) => (
                              <th className="border-b border-border px-3 py-2 font-bold">
                                {children}
                              </th>
                            ),
                            td: ({ children }) => (
                              <td className="border-b border-border px-3 py-2 align-top">
                                {children}
                              </td>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div dir="rtl" className="whitespace-pre-wrap text-right">
                        {message.content}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Bot size={19} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                  <LoaderCircle size={17} className="animate-spin" />
                  فَهْم يجهز الإجابة...
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border bg-background p-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void handleSend();
              }}
              className="flex items-end gap-2"
            >
              <textarea
                value={question}
                onChange={(event) =>
                  setQuestion(event.target.value.slice(0, MAX_LENGTH))
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder="اكتب سؤالك هنا..."
                rows={2}
                maxLength={MAX_LENGTH}
                disabled={isLoading}
                className="min-h-12 flex-1 resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6 outline-none transition-colors focus:border-primary disabled:opacity-60"
              />

              <Button
                type="submit"
                size="icon"
                disabled={!question.trim() || isLoading}
                aria-label="إرسال السؤال"
                className="size-12 shrink-0 rounded-xl"
              >
                {isLoading ? (
                  <LoaderCircle size={21} className="animate-spin" />
                ) : (
                  <ArrowUp size={21} />
                )}
              </Button>
            </form>

            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                اضغط Enter للإرسال
              </p>

              <p className="text-xs tabular-nums text-muted-foreground">
                {question.length} / {MAX_LENGTH}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3">
              <p className="text-center text-xs leading-6 text-muted-foreground">
                لا تكتبي معلوماتك الشخصية في المحادثة.
                يساعدك فَهْم على تعلم الكيمياء وفهم مفاهيمها.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
