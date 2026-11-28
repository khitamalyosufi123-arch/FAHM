
import { useState } from "react";
import { ArrowUp, Bot, Sparkles, User, MessageCircle } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

export function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  function handleSend() {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) return;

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

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="m-auto flex max-w-md flex-col items-center gap-4 py-10 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MessageCircle size={32} />
                </div>

                <h3 className="text-xl font-bold">
                  أهلًا بك في مساعد فَهْم!
                </h3>

                <p className="text-sm leading-7 text-muted-foreground">
                  يمكنك كتابة أي سؤال يخطر في بالك حول الكيمياء.
                  ابدأ رحلتك في الفهم والاستكشاف.
                </p>

                <div className="rounded-xl bg-muted/60 p-4 text-sm leading-7">
                  <p className="font-semibold text-foreground">
                    مثال لسؤال يمكنك طرحه:
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    ما الفرق بين التفاعل الطارد للحرارة والتفاعل الماص للحرارة؟
                  </p>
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
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {message.role === "user" ? (
                      <User size={19} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))
            )}
          </div>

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
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="اكتب سؤالك هنا..."
                rows={2}
                className="min-h-12 flex-1 resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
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

            <p className="mt-2 text-center text-xs text-muted-foreground">
              هذه نسخة تجريبية من الواجهة، وسيتم تفعيل الإجابات الذكية لاحقًا.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

