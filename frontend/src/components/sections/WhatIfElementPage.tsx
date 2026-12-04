import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Atom, BrainCircuit, LoaderCircle, Sparkles, AlertCircle, Lightbulb, Search, FlaskConical, ArrowRight, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { Button } from "@/components/ui/button";
import { elements } from "@/data/periodicTable";
import { getElementFacts } from "@/data/elementFacts";
import { apiFetch, ApiError } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";

const stages = [
  { title: "لحظة المفاجأة", icon: Lightbulb },
  { title: "المشكلة", icon: Search },
  { title: "الحل", icon: FlaskConical },
];

type ChatMessage = { role: "user" | "assistant"; content: string };

export function WhatIfElementPage() {
  const [symbol, setSymbol] = useState("O");
  const [stage, setStage] = useState(0);
  const [histories, setHistories] = useState<Record<number, ChatMessage[]>>({ 2: [], 3: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const element = useMemo(() => elements.find((item) => item.s === symbol) ?? elements[7], [symbol]);
  const facts = useMemo(() => getElementFacts(element), [element]);
  const history = histories[stage + 1] ?? [];

  function changeStage(next: number) {
    if (loading || next < 0 || next > 2) return;
    setStage(next);
    setError("");
  }

  async function requestStageAnalysis() {
    if (loading || stage === 0) return;
    setLoading(true);
    setError("");
    const isProblem = stage === 1;
    const prompt = isProblem
      ? "ابدأ مرحلة المشكلة في تجربة ماذا لو اختفى العنصر المختار. حلّل أهم الآثار المحتملة على المواد والطبيعة والبيئة والصناعة والحياة اليومية. اشرح السبب العلمي لكل أثر، وافصل الحقائق المؤكدة عن الافتراضات. لا تعرض البدائل أو الحلول في هذه المرحلة. اختم بسؤال واحد يفتح التفكير."
      : "ابدأ مرحلة الحلول والبدائل للعنصر المختار. اقترح بدائل علمية لبعض استخداماته، واشرح سبب صلاحية كل بديل وحدوده، وما الذي يمكن تعويضه وما الذي يصعب تعويضه. لا تقل إن عنصرًا واحدًا يعوض جميع خصائص العنصر الأصلي. اختم بسؤال واحد للطالب.";
    const message = prompt
      + "\nالعنصر المختار: " + element.ar + " (" + element.en + ")، الرمز " + element.s + "، العدد الذري " + element.n + "."
      + "\nالخصائص الفيزيائية المرجعية: " + facts.physical
      + "\nالخصائص الكيميائية المرجعية: " + facts.chemical
      + "\nالاستخدامات المرجعية: " + facts.uses
      + "\nأمثلة مرجعية: " + facts.examples
      + "\nتعليمات: استخدم الحقائق المرجعية ولا تخترع معلومات. افترض سيناريو اختفاء ذرات العنصر، ووضّح أنه افتراضي. لا تخلط بين اختفاء العنصر الحر واختفاء ذراته من المركبات. لا تقدم تفاصيل صحية مؤذية أو تعليمات عملية خطرة. أجب بالعربية المبسطة والمنظمة.";
    try {
      const session = await ensureAnonymousSession();
      const result = await apiFetch<{ answer: string }>("/api/ai/what-if", {
        method: "POST",
        accessToken: session.access_token,
        body: { message, stage: stage + 1, history },
      });
      if (!result.answer?.trim()) throw new Error("empty");
      setHistories((previous) => ({
        ...previous,
        [stage + 1]: [...(previous[stage + 1] ?? []), { role: "assistant", content: result.answer }],
      }));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 429
          ? "وصلت الخدمة إلى حد الطلبات المؤقت. انتظر قليلًا ثم أعد المحاولة."
          : err.status === 503
            ? "خدمة الذكاء الاصطناعي غير متاحة حاليًا."
            : "تعذر إكمال التحليل عبر المساعد الذكي. حاول مجددًا.");
      } else {
        setError("تعذر الاتصال بالمساعد الذكي. تحقق من الإنترنت ثم أعد المحاولة.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="تجربة التفكير العلمي"
        title="ماذا لو اختفى هذا العنصر؟"
        subtitle="What if this element disappeared?"
        description="اختر العنصر، ثم اكتشف المشكلة التي قد يسببها اختفاؤه، وانتقل إلى الحلول والبدائل العلمية."
        icon={BrainCircuit}
        actions={<BackHomeLink />}
      />
      <main className="container-page py-7 sm:py-9 md:py-12">
        <section className="mx-auto w-full max-w-3xl min-w-0 rounded-2xl border border-border bg-card p-3 shadow-card sm:p-6 md:p-8">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {stages.map((item, index) => {
              const Icon = item.icon;
              const active = stage === index;
              const done = index < stage;
              return (
                <button key={item.title} type="button" onClick={() => changeStage(index)} disabled={loading}
                  className={"flex min-w-0 flex-col items-center justify-center rounded-xl border p-2 text-center transition-colors sm:p-3 " + (active ? "border-primary bg-primary/10 text-primary" : done ? "border-primary/30 bg-secondary" : "border-border bg-background")}>
                  <Icon className="size-5 shrink-0 sm:size-6" />
                  <span className="mt-2 break-words text-[11px] font-extrabold leading-5 sm:text-sm">{item.title}</span>
                </button>
              );
            })}
          </div>

          {stage === 0 && (
            <div className="mt-6 space-y-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Atom className="size-6" /></span>
                <div className="min-w-0">
                  <h2 className="font-extrabold">لحظة المفاجأة</h2>
                  <p className="text-sm leading-6 text-muted-foreground">أي عنصر تريد أن تتخيل اختفاءه؟ اختر عنصرًا من الجدول الدوري.</p>
                </div>
              </div>
              <label className="block text-sm font-bold" htmlFor="whatif-element">اختر العنصر الكيميائي</label>
              <select id="whatif-element" value={symbol} onChange={(event) => { setSymbol(event.target.value); setHistories({ 2: [], 3: [] }); }}
                className="w-full min-w-0 rounded-xl border border-border bg-background p-3 text-sm">
                {elements.map((item) => <option key={item.n} value={item.s}>{item.n}. {item.ar} — {item.en} ({item.s})</option>)}
              </select>
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-secondary/50 p-4">
                <span dir="ltr" className="grid size-14 shrink-0 place-items-center rounded-xl bg-card text-2xl font-black text-primary">{element.s}</span>
                <div className="min-w-0">
                  <p className="break-words font-extrabold">{element.ar}</p>
                  <p className="break-words text-xs text-muted-foreground">{element.en} · العدد الذري {element.n}</p>
                </div>
              </div>
              <Button className="w-full" size="lg" onClick={() => changeStage(1)}>
                انتقل إلى المشكلة <ArrowLeft className="size-4" />
              </Button>
            </div>
          )}

          {stage > 0 && (
            <div className="mt-6 min-w-0">
              <div className="flex min-w-0 items-center gap-3 rounded-xl bg-secondary/50 p-3 sm:p-4">
                <span dir="ltr" className="grid size-12 shrink-0 place-items-center rounded-xl bg-card text-xl font-black text-primary">{element.s}</span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">العنصر المختار</p>
                  <h2 className="break-words font-extrabold">{element.ar} ({element.en})</h2>
                  <p className="text-xs text-muted-foreground">العدد الذري: {element.n}</p>
                </div>
              </div>
              <div className="mt-5">
                <h2 className="text-xl font-extrabold sm:text-2xl">{stage === 1 ? "المشكلة: ماذا يتأثر إذا اختفى العنصر؟" : "الحل: ما البدائل العلمية الممكنة؟"}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {stage === 1
                    ? "اضغط على زر التحليل ليشرح فَهْم الآثار المحتملة وأسبابها العلمية."
                    : "سيبحث فَهْم عن بدائل ممكنة ويشرح حدود كل بديل علميًا."}
                </p>
              </div>
              <div className="mt-5 space-y-4">
                {history.map((item, index) => (
                  <article key={String(stage) + "-" + String(index)} className="min-w-0 overflow-hidden rounded-xl border border-border bg-background p-4">
                    <p className="mb-2 text-xs font-extrabold text-primary">تحليل فَهْم الذكي</p>
                    <div dir="rtl" className="min-w-0 break-words text-sm leading-8 [overflow-wrap:anywhere] [&_h1]:text-lg [&_h1]:font-extrabold [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-extrabold [&_ul]:list-disc [&_ul]:pr-5 [&_ol]:list-decimal [&_ol]:pr-5">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{item.content}</ReactMarkdown>
                    </div>
                  </article>
                ))}
              </div>
              {error && <div role="alert" className="mt-4 flex min-w-0 items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"><AlertCircle className="mt-0.5 size-5 shrink-0" />{error}</div>}
              {!history.length && (
                <Button className="mt-5 w-full" size="lg" onClick={requestStageAnalysis} disabled={loading}>
                  {loading ? <><LoaderCircle className="size-5 animate-spin" /> جارٍ التحليل...</> : <><Sparkles className="size-5" /> {stage === 1 ? "حلّل المشكلة بالذكاء الاصطناعي" : "اعرض الحلول والبدائل"}</>}
                </Button>
              )}
              <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                <Button variant="outline" onClick={() => changeStage(0)} disabled={loading}><ArrowRight className="size-4" /> تغيير العنصر</Button>
                {stage === 1
                  ? <Button variant="outline" onClick={() => changeStage(2)} disabled={loading}><ArrowLeft className="size-4" /> الانتقال إلى الحلول</Button>
                  : <Button variant="outline" onClick={() => changeStage(1)} disabled={loading}><ArrowRight className="size-4" /> العودة إلى المشكلة</Button>}
              </div>
            </div>
          )}
          <p className="mt-6 text-xs leading-6 text-muted-foreground">هذا سيناريو افتراضي للتفكير العلمي، وتُعرض النتائج المحتملة مع التمييز بينها وبين الحقائق العلمية المعروفة.</p>
        </section>
      </main>
    </>
  );
}
