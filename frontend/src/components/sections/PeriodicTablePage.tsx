import { useMemo, useState } from "react";
import { Atom, Search, X } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { elements, type Element, type ElementCategory } from "@/data/periodicTable";
import { recordLocalElementExplored } from "@/lib/localAchievements";

const labels: Record<ElementCategory, string> = { alkali: "فلز قلوي", alkaline: "فلز قلوي ترابي", transition: "فلز انتقالي", post: "فلز بعد انتقالي", metalloid: "شبه فلز", nonmetal: "لافلز", halogen: "هالوجين", noble: "غاز نبيل", lanthanoid: "لانثانويد", actinoid: "أكتينويد" };
const styles: Record<ElementCategory, string> = { alkali: "bg-primary/5 text-primary border-primary/20", alkaline: "bg-primary/10 text-primary border-primary/25", transition: "bg-primary/15 text-primary border-primary/30", post: "bg-primary/20 text-primary border-primary/30", metalloid: "bg-secondary text-secondary-foreground border-primary/20", nonmetal: "bg-secondary/60 text-primary border-primary/20", halogen: "bg-primary/10 text-primary border-primary/35", noble: "bg-primary/5 text-primary border-primary/40", lanthanoid: "bg-secondary text-primary border-primary/30", actinoid: "bg-primary/15 text-primary border-primary/40" };
const categories = Object.keys(labels) as ElementCategory[];
export function PeriodicTablePage() {
 const [query,setQuery] = useState("");
 const [category,setCategory] = useState("all");
 const [selected,setSelected] = useState<Element | null>(elements.find(e => e.n === 6) ?? null);
 const filtered = useMemo(() => elements.filter(e => (category === "all" || e.c === category) && (!query || [e.s,e.ar,e.en,String(e.n)].some(v => v.toLowerCase().includes(query.trim().toLowerCase())))),[query,category]);
 const visible = useMemo(() => new Set(filtered.map(e => e.n)),[filtered]);
 const main = elements.filter(e => e.c !== "lanthanoid" && e.c !== "actinoid");
 const fblock = elements.filter(e => e.c === "lanthanoid" || e.c === "actinoid");
 const choose = (element: Element) => { setSelected(element); recordLocalElementExplored(element.n); };
 return <>
  <PageHeader eyebrow="مرجع تفاعلي" title="الجدول الدوري التفاعلي" subtitle="Interactive Periodic Table" description="استكشف العناصر الكيميائية الـ118، وابحث بالاسم أو الرمز أو العدد الذري، ثم اختر أي عنصر لعرض بياناته الأساسية." icon={Atom}/>
  <section className="container-page py-8 md:py-12">
   <div className="grid gap-3 md:grid-cols-[1fr_18rem]">
    <label className="relative block"><Search className="absolute end-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن عنصر أو رمز أو عدد ذري..." className="w-full rounded-xl border border-border bg-card py-3 pe-11 ps-4 outline-none focus:border-primary"/></label>
    <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-3"><option value="all">جميع الفئات</option>{categories.map(c=><option key={c} value={c}>{labels[c]}</option>)}</select>
   </div>
   <div className="mt-5 flex flex-wrap gap-2">{categories.map(c=><span key={c} className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles[c]}`}>{labels[c]}</span>)}</div>
   <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card p-3 shadow-card">
    <div className="min-w-[900px]">
     <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
      {main.map(e=><button key={e.n} onClick={()=>choose(e)} disabled={!visible.has(e.n)} title={`${e.ar} — ${e.en}`} style={{gridColumn:e.g,gridRow:e.p}} className={`flex min-h-[76px] flex-col items-center justify-center rounded-md border p-1 transition-all ${styles[e.c]} ${selected?.n===e.n ? "ring-2 ring-primary ring-offset-2" : ""} ${visible.has(e.n) ? "hover:-translate-y-0.5 hover:shadow-md" : "opacity-15"}`}>
       <span className="w-full text-start text-[9px]">{e.n}</span><strong className="text-lg leading-tight">{e.s}</strong><span className="max-w-full truncate text-[9px]">{e.ar}</span>
      </button>)}
     </div>
     <div className="mt-4 space-y-2">
      <p className="text-xs font-bold text-muted-foreground">اللانثانويدات</p><div className="grid grid-cols-15 gap-1">{fblock.filter(e=>e.c==="lanthanoid").map(e=><button key={e.n} disabled={!visible.has(e.n)} onClick={()=>choose(e)} className={`rounded-md border p-1 text-center ${styles[e.c]} ${selected?.n===e.n?"ring-2 ring-primary":""} ${visible.has(e.n)?"":"opacity-15"}`}><span className="block text-[9px]">{e.n}</span><strong>{e.s}</strong></button>)}</div>
      <p className="pt-2 text-xs font-bold text-muted-foreground">الأكتينويدات</p><div className="grid grid-cols-15 gap-1">{fblock.filter(e=>e.c==="actinoid").map(e=><button key={e.n} disabled={!visible.has(e.n)} onClick={()=>choose(e)} className={`rounded-md border p-1 text-center ${styles[e.c]} ${selected?.n===e.n?"ring-2 ring-primary":""} ${visible.has(e.n)?"":"opacity-15"}`}><span className="block text-[9px]">{e.n}</span><strong>{e.s}</strong></button>)}</div>
     </div>
    </div>
   </div>
   <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
    <div className="rounded-2xl border border-border bg-card p-5">
     <h2 className="text-lg font-extrabold">العناصر المطابقة للبحث</h2><p className="mt-1 text-sm text-muted-foreground">اضغط على أي عنصر لعرض تفاصيله.</p>
     <div className="mt-4 flex flex-wrap gap-2">{filtered.slice(0,36).map(e=><button key={e.n} onClick={()=>choose(e)} className={`rounded-lg border px-3 py-2 text-sm font-bold ${styles[e.c]} ${selected?.n===e.n?"ring-2 ring-primary":""}`}>{e.s} <span className="text-xs">{e.n}</span></button>)}{filtered.length>36&&<span className="self-center text-xs text-muted-foreground">يعرض أول 36 نتيجة؛ ضيّق البحث لرؤية عنصر محدد.</span>}{filtered.length===0&&<p className="text-sm text-muted-foreground">لا توجد عناصر مطابقة.</p>}</div>
    </div>
    <aside className="rounded-2xl border border-primary/20 bg-secondary/50 p-5">
     {selected ? <><div className="flex items-start justify-between"><span className={`rounded-xl border px-4 py-3 text-3xl font-extrabold ${styles[selected.c]}`}>{selected.s}</span><button onClick={()=>setSelected(null)} aria-label="إغلاق التفاصيل" className="rounded-full p-2 hover:bg-background"><X className="size-4"/></button></div><p className="mt-4 text-2xl font-extrabold">{selected.ar}</p><p className="text-sm text-muted-foreground">{selected.en}</p><div className="mt-5 grid grid-cols-2 gap-3">{[["العدد الذري",selected.n],["الكتلة الذرية",selected.mass],["المجموعة",selected.g],["الدورة",selected.p]].map(([k,v])=><div key={String(k)} className="rounded-xl bg-card p-3"><p className="text-xs text-muted-foreground">{k}</p><p className="mt-1 font-extrabold">{v}</p></div>)}</div><p className="mt-4 rounded-lg bg-card p-3 text-sm font-semibold">{labels[selected.c]}</p></> : <p className="text-sm text-muted-foreground">اختر عنصرًا من الجدول لعرض تفاصيله.</p>}
    </aside>
   </div>
   <p className="mt-4 text-xs text-muted-foreground">الكتل الذرية بين الأقواس المربعة تمثل أعدادًا كتلية تقريبية للنظائر الأكثر استقرارًا للعناصر التي لا تمتلك كتلة ذرية قياسية.</p>
  </section>
 </>;
}
