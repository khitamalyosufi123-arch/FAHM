import { useMemo, useState } from "react";
import { Atom, Search, X, ZoomIn, ZoomOut, RotateCcw, FlaskConical, Factory, Lightbulb } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { elements, type Element, type ElementCategory } from "@/data/periodicTable";
import { getElementFacts } from "@/data/elementFacts";
import { recordLocalElementExplored } from "@/lib/localAchievements";

const labels: Record<ElementCategory,string> = {
 alkali:"الفلزات القلوية", alkaline:"الفلزات القلوية الأرضية", transition:"الفلزات الانتقالية",
 post:"الفلزات بعد الانتقالية", metalloid:"أشباه الفلزات", nonmetal:"اللافلزات الأخرى",
 halogen:"الهالوجينات", noble:"الغازات النبيلة", lanthanoid:"اللانثانيدات", actinoid:"الأكتينيدات"
};
const colors: Record<ElementCategory,string> = {
 alkali:"bg-rose-200 text-rose-950 border-rose-600",
 alkaline:"bg-orange-200 text-orange-950 border-orange-600",
 transition:"bg-amber-200 text-amber-950 border-amber-600",
 post:"bg-lime-200 text-lime-950 border-lime-700",
 metalloid:"bg-emerald-200 text-emerald-950 border-emerald-700",
 nonmetal:"bg-sky-200 text-sky-950 border-sky-700",
 halogen:"bg-violet-200 text-violet-950 border-violet-700",
 noble:"bg-fuchsia-200 text-fuchsia-950 border-fuchsia-700",
 lanthanoid:"bg-cyan-200 text-cyan-950 border-cyan-700",
 actinoid:"bg-slate-300 text-slate-950 border-slate-700"
};
const categories=Object.keys(labels) as ElementCategory[];

export function PeriodicTablePage({ embedded = false }: { embedded?: boolean }){
 const [query,setQuery]=useState("");
 const [category,setCategory]=useState("all");
 const [selected,setSelected]=useState<Element|null>(elements.find(e=>e.n===6)??null);
 const [zoom,setZoom]=useState(1);
 const filtered=useMemo(()=>elements.filter(e=>(category==="all"||e.c===category)&&(!query||[e.s,e.ar,e.en,String(e.n)].some(v=>v.toLowerCase().includes(query.trim().toLowerCase())))),[query,category]);
 const visible=new Set(filtered.map(e=>e.n));
 const main=elements.filter(e=>e.c!=="lanthanoid"&&e.c!=="actinoid");
 const lanth=elements.filter(e=>e.c==="lanthanoid");
 const act=elements.filter(e=>e.c==="actinoid");
 const choose=(e:Element)=>{setSelected(e);recordLocalElementExplored(e.n)};
 const facts=selected?getElementFacts(selected):null;
 return <>
  {!embedded && <PageHeader eyebrow="مرجع كيميائي تفاعلي" title="الجدول الدوري للعناصر" subtitle="118 Elements · Interactive Periodic Table" description="استكشف عائلات العناصر، وابحث بالاسم أو الرمز أو العدد الذري. اختر أي عنصر لعرض خصائصه واستخداماته في الحياة والصناعة والتقنية." icon={Atom} actions={<BackHomeLink />} />}
  <section className={embedded ? "container-page py-4 md:py-6" : "container-page py-7 md:py-12"}>
   {embedded && <div className="mb-4"><p className="text-xs font-bold text-primary">مرجع تفاعلي داخل المختبر</p><h2 className="text-2xl font-extrabold">الجدول الدوري الكامل</h2><p className="mt-1 text-sm text-muted-foreground">جميع العناصر الـ118 وخصائصها واستخداماتها.</p></div>}
   <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_16rem]">
    <label className="relative block"><Search className="absolute end-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث باسم العنصر أو رمزه أو عدده الذري..." className="w-full rounded-xl border border-border bg-card py-3 pe-11 ps-4 text-sm outline-none focus:border-primary"/></label>
    <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-3 text-sm"><option value="all">جميع العائلات</option>{categories.map(c=><option key={c} value={c}>{labels[c]}</option>)}</select>
   </div>
   <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">{categories.map(c=><div key={c} className="flex min-w-0 items-center gap-2 rounded-lg border border-border bg-card px-2 py-2 text-[10px] font-bold sm:text-xs"><span className={`size-3 shrink-0 rounded-sm border ${colors[c]}`}/><span className="truncate">{labels[c]}</span></div>)}</div>
   <div className="mt-5 rounded-2xl border border-border bg-card p-2 shadow-card sm:p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
     <div><h2 className="text-sm font-extrabold sm:text-base">خريطة العناصر الـ118</h2><p className="text-[10px] text-muted-foreground sm:text-xs">اضغط على أي مربع لعرض معلومات العنصر</p></div>
     <div className="flex items-center gap-2"><button type="button" aria-label="تصغير الجدول" onClick={()=>setZoom(z=>Math.max(.8,Number((z-.1).toFixed(1))))} className="rounded-lg border border-border p-2"><ZoomOut className="size-4"/></button><span className="min-w-10 text-center text-xs font-bold tabular-nums">{Math.round(zoom*100)}%</span><button type="button" aria-label="تكبير الجدول" onClick={()=>setZoom(z=>Math.min(1.5,Number((z+.1).toFixed(1))))} className="rounded-lg border border-border p-2"><ZoomIn className="size-4"/></button><button type="button" aria-label="إعادة حجم الجدول" onClick={()=>setZoom(1)} className="rounded-lg border border-border p-2"><RotateCcw className="size-4"/></button></div>
    </div>
    <div className="overflow-x-auto pb-2">
     <div className="mx-auto" style={{minWidth:`${Math.round(320*zoom)}px`}}>
      <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-[2px] sm:gap-1">
       {main.map(e=><button key={e.n} type="button" onClick={()=>choose(e)} disabled={!visible.has(e.n)} aria-label={`${e.ar} ${e.en}، العدد الذري ${e.n}`} aria-pressed={selected?.n===e.n} title={`${e.ar} · ${e.en}`} style={{gridColumn:e.g,gridRow:e.p,aspectRatio:"1/1"}} className={`relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-[3px] border px-0 transition duration-150 hover:z-10 hover:scale-110 hover:shadow-md sm:rounded-md ${colors[e.c]} ${selected?.n===e.n?"z-10 outline outline-2 outline-offset-1 outline-slate-950":""} ${visible.has(e.n)?"":"pointer-events-none opacity-15"}`}>
        <span className="absolute start-[2px] top-0 text-[6px] leading-none sm:text-[9px]">{e.n}</span><strong dir="ltr" className="mt-1 text-[8px] font-black leading-none sm:text-base">{e.s}</strong><span className="hidden max-w-full truncate text-[8px] sm:block">{e.ar}</span>
       </button>)}
      </div>
      <div className="mt-3 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[2px] sm:gap-1">
       {lanth.map(e=><button key={e.n} type="button" onClick={()=>choose(e)} disabled={!visible.has(e.n)} aria-pressed={selected?.n===e.n} title={e.ar} style={{aspectRatio:"1/1"}} className={`flex min-w-0 flex-col items-center justify-center rounded-[3px] border px-0 transition hover:scale-105 sm:rounded-md ${colors[e.c]} ${selected?.n===e.n?"outline outline-2 outline-slate-950":""} ${visible.has(e.n)?"":"pointer-events-none opacity-15"}`}><span className="text-[6px] leading-none sm:text-[9px]">{e.n}</span><strong dir="ltr" className="text-[8px] font-black sm:text-sm">{e.s}</strong></button>)}
      </div>
      <div className="mt-1 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[2px] sm:gap-1">
       {act.map(e=><button key={e.n} type="button" onClick={()=>choose(e)} disabled={!visible.has(e.n)} aria-pressed={selected?.n===e.n} title={e.ar} style={{aspectRatio:"1/1"}} className={`flex min-w-0 flex-col items-center justify-center rounded-[3px] border px-0 transition hover:scale-105 sm:rounded-md ${colors[e.c]} ${selected?.n===e.n?"outline outline-2 outline-slate-950":""} ${visible.has(e.n)?"":"pointer-events-none opacity-15"}`}><span className="text-[6px] leading-none sm:text-[9px]">{e.n}</span><strong dir="ltr" className="text-[8px] font-black sm:text-sm">{e.s}</strong></button>)}
      </div>
     </div>
    </div>
    <p className="mt-2 px-1 text-[10px] leading-5 text-muted-foreground">على الهاتف يظهر الجدول كاملًا بعرض الشاشة في الوضع الافتراضي. استخدم التكبير عند الحاجة؛ وقد يتطلب التكبير تمريرًا أفقيًا.</p>
   </div>
   {selected&&facts?<section className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-card" aria-live="polite">
    <div className={`flex flex-wrap items-center gap-4 border-b border-border p-4 sm:p-6 ${colors[selected.c]}`}>
     <div className="grid size-20 shrink-0 place-items-center rounded-2xl border-2 border-current bg-white/50 text-center"><span className="text-xs">{selected.n}</span><strong dir="ltr" className="text-4xl font-black">{selected.s}</strong></div>
     <div className="min-w-0 flex-1"><p className="text-xs font-bold opacity-80">{labels[selected.c]}</p><h2 className="mt-1 text-2xl font-extrabold">{selected.ar}</h2><p dir="ltr" className="text-sm font-semibold">{selected.en}</p></div>
     <button type="button" onClick={()=>setSelected(null)} aria-label="إغلاق بطاقة العنصر" className="rounded-full border border-current/30 p-2"><X className="size-4"/></button>
    </div>
    <div className="p-4 sm:p-6">
     <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[["العدد الذري",selected.n],["الكتلة الذرية",selected.mass],["المجموعة",selected.g],["الدورة",selected.p]].map(([k,v])=><div key={String(k)} className="rounded-xl border border-border bg-secondary/50 p-3"><p className="text-[11px] text-muted-foreground">{k}</p><p className="mt-1 text-lg font-extrabold">{v}</p></div>)}</div>
     <div className="mt-5 grid gap-4 md:grid-cols-2">
      <article className="rounded-xl border border-border p-4"><h3 className="flex items-center gap-2 font-extrabold"><Atom className="size-4 text-primary"/> الخصائص الفيزيائية</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{facts.physical}</p></article>
      <article className="rounded-xl border border-border p-4"><h3 className="flex items-center gap-2 font-extrabold"><FlaskConical className="size-4 text-primary"/> الخصائص الكيميائية</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{facts.chemical}</p></article>
     </div>
     <article className="mt-4 rounded-xl border border-primary/30 bg-primary/5 p-4 sm:p-5">
      <h3 className="flex items-center gap-2 text-lg font-extrabold"><Factory className="size-5 text-primary"/> الاستخدامات العملية والصناعية والطبية والتقنية</h3>
      <p className="mt-2 text-sm leading-7">{facts.uses}</p>
      <div className="mt-3 rounded-lg bg-card p-3"><p className="flex items-center gap-2 text-xs font-bold text-primary"><Lightbulb className="size-4"/> أمثلة من الواقع</p><p className="mt-1 text-sm leading-7">{facts.examples}</p></div>
     </article>
     {selected.mass.startsWith("[")&&<p className="mt-3 text-xs leading-6 text-muted-foreground">الكتلة بين القوسين تمثل عددًا كتليًا لنظير معروف طويل العمر أو مهم، وليست كتلة ذرية قياسية لعنصر ذي نظائر مستقرة.</p>}
    </div>
   </section>:<div className="mt-6 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">اختر عنصرًا من الجدول لعرض بطاقة معلوماته.</div>}
   <p className="mt-4 text-xs leading-6 text-muted-foreground">ملاحظة علمية: العناصر فائقة الثقل وبعض العناصر المشعة لا تمتلك استخدامات يومية تجارية؛ لذلك تعرض البطاقة تطبيقاتها البحثية المعروفة أو توضح محدودية التطبيقات بدل اختراع استخدامات غير مثبتة.</p>
  </section>
 </>;
}
