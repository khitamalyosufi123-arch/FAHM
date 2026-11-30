import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Atom, BrainCircuit, LoaderCircle, Sparkles, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { Button } from "@/components/ui/button";
import { elements } from "@/data/periodicTable";
import { getElementFacts } from "@/data/elementFacts";
import { apiFetch, ApiError } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";

export function WhatIfElementPage(){
 const [symbol,setSymbol]=useState("O");
 const [extra,setExtra]=useState("");
 const [answer,setAnswer]=useState("");
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 const element=useMemo(()=>elements.find(e=>e.s===symbol)!,[symbol]);
 const facts=useMemo(()=>getElementFacts(element),[element]);
 async function analyze(){
  if(loading)return;
  setLoading(true);setError("");setAnswer("");
  try{
   const session=await ensureAnonymousSession();
   const prompt="أنت مساعد فَهْم التعليمي المتخصص في الكيمياء. استخدم البيانات المرجعية التالية ولا تخترع معلومات: الخصائص الفيزيائية: "+facts.physical+" الخصائص الكيميائية: "+facts.chemical+" الاستخدامات المعروفة: "+facts.uses+" أمثلة: "+facts.examples+". أجب بالعربية المبسطة والمنظمة عن السؤال الافتراضي: ماذا لو اختفى عنصر "+element.ar+" ("+element.en+") ورمزه "+element.s+" وعدده الذري "+element.n+" من العالم فجأة؟ "+(extra.trim()?"سؤال الطالب الإضافي: "+extra.trim():"")+
"\nالتزم بالتقسيم التالي بعناوين واضحة: 1) حقائق علمية مؤكدة عن العنصر ودوره الفعلي. 2) آثار افتراضية محتملة على جسم الإنسان والصحة (إن كان ذا صلة). 3) أثره على الطبيعة والبيئة. 4) أثره على الصناعة والتقنية والحياة اليومية. 5) أمثلة ملموسة على أشياء قد تتأثر. 6) خلاصة قصيرة."+
"\nقواعد الدقة الصارمة: ابدأ بتحديد افتراضين منفصلين: (أ) اختفاء العنصر في صورته الحرة فقط مع بقاء ذراته في المركبات، (ب) اختفاء ذراته من جميع المركبات أيضًا. لا تخلط بين الافتراضين. ميّز بوضوح بين الحقائق العلمية والنتائج الافتراضية. لا تقل إن اختفاء عنصر واحد يعني اختفاء كل البيئة أو كل المواد؛ اشرح فقط المواد والروابط والعمليات التي تعتمد عليه. في فقرة الإنسان والصحة، اكتفِ بوصف عام لاعتماد الوظائف الحيوية على العنصر، ولا تذكر أعراضًا أو إصابات أو فقدان وعي أو اختناق أو موت أو وفيات أو مددًا زمنية أو تفاصيل جسدية. لا تذكر نسبًا رقمية أو نتائج واسعة إلا إذا كانت مثبتة ومرتبطة مباشرة بالعنصر. لا تخترع استخدامات أو نتائج مؤكدة، واستخدم صياغات مثل قد أو من المحتمل عندما تكون النتيجة افتراضية. بالنسبة للعناصر الاصطناعية أو فائقة الثقل أو المشعة النادرة، وضّح أن أثرها المباشر على الحياة اليومية غالبًا محدود وأن أهميتها قد تكون بحثية أو نووية. لا تقدم تعليمات عملية خطرة.";
   const result=await apiFetch<{answer:string}>("/api/ai/chat",{method:"POST",accessToken:session.access_token,body:{message:prompt}});
   if(!result.answer?.trim())throw new Error("empty");
   const safeAnswer=result.answer
    .replace(/اختناق[^،.؛]*/g,"اضطراب شديد في الوظائف الحيوية المعتمدة على الأكسجين")
    .replace(/فقدان\s+الوعي|وفاة|وفيات|موت(?:\s+الخلايا)?/g,"اضطراب في الوظائف الحيوية")
    .replace(/اضطراب في الوظائف الحيوية(?:\s+خلال[^،.؛]*)?/g,"تأثر شديد في الوظائف الحيوية")
    .replace(/خلال\s+\d+\s*[-–إلى]\s*\d+\s*(?:ثوانٍ?|دقائق?|ساعات?)/g,"")
    .replace(/أعراض|إصابات|أضرار جسدية/g,"آثار صحية");
   setAnswer(safeAnswer);
  }catch(e){
   if(e instanceof ApiError){setError(e.status===429?"وصلت الخدمة إلى حد الطلبات المؤقت. انتظر قليلًا ثم أعد المحاولة.":e.status===503?"خدمة الذكاء الاصطناعي غير متاحة حاليًا.":"تعذر إكمال التحليل عبر المساعد الذكي. حاول مجددًا.");}
   else setError("تعذر الاتصال بالمساعد الذكي. تحقق من الإنترنت ثم أعد المحاولة.");
  }finally{setLoading(false);}
 }
 return <>
  <PageHeader eyebrow="أداة تفكير علمي افتراضي" title="ماذا لو اختفى هذا العنصر؟" subtitle="What if this element disappeared?" description="اختر عنصرًا كيميائيًا، ثم استكشف كيف يمكن أن تتغير الحياة والبيئة والصناعة لو اختفى. يميز التحليل بين الحقائق العلمية والسيناريو الافتراضي." icon={BrainCircuit} actions={<BackHomeLink />} />
  <section className="container-page py-8 md:py-12">
   <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
    <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary"><Atom className="size-6"/></span><div><h2 className="font-extrabold">اختر العنصر الذي تريد استكشافه</h2><p className="text-xs text-muted-foreground">جميع العناصر الكيميائية الـ118 متاحة</p></div></div>
    <label className="mt-5 block text-sm font-bold" htmlFor="whatif-element">العنصر الكيميائي</label>
    <select id="whatif-element" value={symbol} onChange={e=>setSymbol(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background p-3 text-sm">{elements.map(e=><option key={e.n} value={e.s}>{e.n}. {e.ar} — {e.en} ({e.s})</option>)}</select>
    <div className="mt-4 rounded-xl bg-secondary/50 p-4"><p className="text-xs font-bold text-primary">العنصر المختار</p><div className="mt-2 flex items-center gap-3"><span className="grid size-14 place-items-center rounded-xl bg-card text-2xl font-black text-primary" dir="ltr">{element.s}</span><div><p className="font-extrabold">{element.ar}</p><p className="text-xs text-muted-foreground">{element.en} · العدد الذري {element.n}</p></div></div></div>
    <label className="mt-5 block text-sm font-bold" htmlFor="whatif-extra">هل تريد التركيز على جانب معين؟ <span className="font-normal text-muted-foreground">(اختياري)</span></label>
    <textarea id="whatif-extra" value={extra} onChange={e=>setExtra(e.target.value.slice(0,500))} rows={2} maxLength={500} placeholder="مثلاً: ماذا سيحدث للأجهزة الإلكترونية؟" className="mt-2 w-full resize-y rounded-xl border border-border bg-background p-3 text-sm leading-6 outline-none focus:border-primary"/>
    <Button onClick={analyze} disabled={loading} size="xl" className="mt-5 w-full">{loading?<><LoaderCircle className="size-5 animate-spin"/> جارٍ إعداد التحليل...</>:<><Sparkles className="size-5"/> حلّل سيناريو اختفاء العنصر</>}</Button>
    <p className="mt-3 text-xs leading-6 text-muted-foreground">يستخدم هذا القسم مساعد فَهْم الذكي المتصل بالخادم الحالي. السيناريو افتراضي، والنتائج العلمية تُعرض مع توضيح حدود المعرفة.</p>
   </div>
   {error&&<div role="alert" className="mx-auto mt-5 flex max-w-3xl items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"><AlertCircle className="mt-0.5 size-5 shrink-0"/>{error}</div>}
   {answer&&<article className="mx-auto mt-6 max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7"><div className="flex items-center gap-2 border-b border-border pb-4"><BrainCircuit className="size-5 text-primary"/><h2 className="font-extrabold">تحليل فَهْم العلمي</h2></div><div dir="rtl" className="mt-5 space-y-3 text-sm leading-8 [&_h1]:text-xl [&_h1]:font-extrabold [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-extrabold [&_h3]:mt-4 [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:list-decimal [&_ol]:pr-6"><ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown></div><div className="mt-5 rounded-xl bg-secondary/50 p-3 text-xs leading-6 text-muted-foreground">تذكّر: اختفاء عنصر من العالم ليس حدثًا علميًا ممكنًا بهذه الصورة؛ هذا نشاط افتراضي لتدريب التفكير في اعتماد الأنظمة على المواد.</div></article>}
  </section>
 </>;
}
