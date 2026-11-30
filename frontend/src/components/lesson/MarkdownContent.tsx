import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MessageCircleQuestion } from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutKind = "definition" | "law" | "example" | "note";
const CALLOUTS: Record<CalloutKind, { className: string; words: string[]; label: string }> = {
  definition: { className: "callout-definition", words: ["تعريف"], label: "تعريف" },
  law: { className: "callout-law", words: ["قانون", "معادلة", "القانون", "المعادلة"], label: "قانون" },
  example: { className: "callout-example", words: ["مثال"], label: "مثال" },
  note: { className: "callout-note", words: ["ملاحظة", "تنبيه", "مهم"], label: "ملاحظة مهمة" },
};
const MARKERS: Record<string, CalloutKind> = {
  DEFINITION: "definition", LAW: "law", EQUATION: "law", FORMULA: "law",
  EXAMPLE: "example", NOTE: "note", IMPORTANT: "note", WARNING: "note", TIP: "note",
};
function preprocess(md: string) {
  return md.replace(/^(\s*>\s*)\[!(\w+)\][ \t]*/gim, (m, p: string, key: string) => {
    const kind = MARKERS[key.toUpperCase()];
    return kind ? `${p}**${CALLOUTS[kind].label}:** ` : m;
  });
}
interface HastNode { type: string; value?: string; children?: HastNode[]; }
function textOf(node: HastNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}
function detectCallout(node: HastNode | undefined): CalloutKind | null {
  const start = textOf(node).trim().slice(0, 24);
  for (const kind of Object.keys(CALLOUTS) as CalloutKind[]) {
    if (CALLOUTS[kind].words.some((word) => start.startsWith(word))) return kind;
  }
  return null;
}
function AskAbout({ text, lessonTitle, label }: { text: string; lessonTitle: string; label: string }) {
  const question = `أدرس درس "${lessonTitle}". ساعدني على فهم الجزء التالي وشرحه خطوة بخطوة، وإذا كان نشاطًا فوجهني إلى طريقة الحل دون إعطائي الإجابة مباشرة:\n\n${text}`;
  return (
    <a href={`/assistant?question=${encodeURIComponent(question)}`}
      className="mt-3 inline-flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary/10">
      <MessageCircleQuestion size={17} />{label}
    </a>
  );
}
function Callout({ kind, children, sourceText, lessonTitle }: {
  kind: CalloutKind | null; children: ReactNode; sourceText: string; lessonTitle: string;
}) {
  return (
    <div className={cn("callout", kind ? CALLOUTS[kind].className : "callout-default")}>
      {children}
      {kind === "law" && <AskAbout text={sourceText} lessonTitle={lessonTitle} label="اسأل فَهْم عن هذا القانون" />}
    </div>
  );
}
export function MarkdownContent({ content, lessonTitle = "الكيمياء" }: { content: string; lessonTitle?: string }) {
  return (
    <div className="lesson-prose grid gap-5 text-base leading-loose text-foreground md:text-lg">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
        h1: ({ children }) => <h1 className="title-rule mt-2 text-2xl font-extrabold text-ink md:text-3xl">{children}</h1>,
        h2: ({ children }) => <h2 className="title-rule mt-2 text-xl font-extrabold text-ink md:text-2xl">{children}</h2>,
        h3: ({ children }) => <h3 className="text-lg font-bold text-primary md:text-xl">{children}</h3>,
        h4: ({ children }) => <h4 className="text-base font-bold text-primary md:text-lg">{children}</h4>,
        p: ({ children, node }) => {
          const sourceText = textOf(node as HastNode | undefined).trim();
          const isActivity = /^(نشاط|النشاط)\b/.test(sourceText);
          return <div><p className="text-foreground/85">{children}</p>
            {isActivity && <AskAbout text={sourceText} lessonTitle={lessonTitle} label="أريد مساعدة في هذا النشاط" />}
          </div>;
        },
        strong: ({ children }) => <strong className="term">{children}</strong>,
        ul: ({ children }) => <ul className="grid list-disc gap-2 ps-6 text-foreground/85 marker:text-gold">{children}</ul>,
        ol: ({ children }) => <ol className="grid list-decimal gap-2 ps-6 text-foreground/85 marker:font-bold marker:text-primary">{children}</ol>,
        table: ({ children }) => <div className="overflow-x-auto rounded-xl border border-border bg-card"><table className="w-full min-w-80 border-collapse text-sm md:text-base">{children}</table></div>,
        thead: ({ children }) => <thead className="bg-secondary">{children}</thead>,
        th: ({ children }) => <th className="border-b border-border px-4 py-3 text-start font-bold text-primary">{children}</th>,
        td: ({ children }) => <td className="border-b border-border px-4 py-3 text-foreground/85">{children}</td>,
        a: ({ children, href }) => <a href={href} className="font-bold text-primary underline underline-offset-4">{children}</a>,
        blockquote: ({ children, node }) => {
          const sourceText = textOf(node as HastNode | undefined).trim();
          const kind = detectCallout(node as HastNode | undefined);
          return <Callout kind={kind} sourceText={sourceText} lessonTitle={lessonTitle}>{children}</Callout>;
        },
        code: ({ children }) => <code className="rounded bg-secondary px-1.5 py-0.5 text-sm text-primary" dir="ltr">{children}</code>,
      }}>{preprocess(content)}</ReactMarkdown>
    </div>
  );
}
