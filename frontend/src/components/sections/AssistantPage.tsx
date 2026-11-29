
import { useState } from "react";
import {
  ArrowUp,
  Bot,
  Sparkles,
  User,
  MessageCircle,
  FlaskConical,
} from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

const suggestedQuestions = [
  "ما الفرق بين التفاعل الماص والطارد للحرارة؟",
  "كيف نحسب التغير في المحتوى الحراري؟",
  "ما المقصود بطاقة التنشيط؟",
];

const MAX_LENGTH = 2000;

export function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  function handleSend() {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || trimmedQuestion.length > MAX_LENGTH) {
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
          {/* رأس المحادثة */}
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

          {/* منطقة المحادثة */}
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
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm bg-muted text-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* منطقة كتابة السؤال */}
          <div className="border-t border-border bg-background p-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSend();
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
                    handleSend();
                  }
                }}
                placeholder="اكتب سؤالك هنا..."
                rows={2}
                maxLength={MAX_LENGTH}
                className="min-h-12 flex-1 resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6 outline-none transition-colors focus:border-primary"
              />

              <Button
                type="submit"
                size="icon"
                disabled={!question.trim()}
                aria-label="إرسال السؤال"
                className="size-12 shrink-0 rounded-xl"
              >
                <ArrowUp size={21} />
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
                هذه نسخة تجريبية من واجهة المساعد.
                سيتم تفعيل استقبال الإجابات الذكية بعد اكتمال الربط بالخادم.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
