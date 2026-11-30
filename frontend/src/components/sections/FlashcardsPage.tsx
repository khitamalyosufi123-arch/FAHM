import { useMemo, useState } from "react";
import { Layers3, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";

const cards = [
 {topic:"بنية الذرة",q:"ما العدد الذري للعنصر؟",a:"هو عدد البروتونات في نواة الذرة، ويساوي عدد الإلكترونات في الذرة المتعادلة."},
 {topic:"بنية الذرة",q:"أين توجد البروتونات والنيوترونات؟",a:"توجد داخل نواة الذرة، وتتركز فيها معظم كتلة الذرة."},
 {topic:"بنية الذرة",q:"ما شحنة الإلكترون؟",a:"شحنته سالبة، ومقدارها يساوي مقدار شحنة البروتون."},
 {topic:"الجدول الدوري",q:"ماذا يمثل رقم المجموعة للعناصر الرئيسية غالبًا؟",a:"يمثل عدد إلكترونات التكافؤ للعناصر الرئيسية، مع مراعاة استثناءات معروفة."},
 {topic:"الجدول الدوري",q:"ما المقصود بالدورة في الجدول الدوري؟",a:"صف أفقي، ويشير رقم الدورة إلى عدد مستويات الطاقة الرئيسية المشغولة غالبًا."},
 {topic:"الجدول الدوري",q:"ما الغازات النبيلة؟",a:"عناصر المجموعة 18، وتمتاز بانخفاض نشاطها الكيميائي بسبب استقرار غلاف التكافؤ."},
 {topic:"الروابط الكيميائية",q:"كيف تتكون الرابطة التساهمية؟",a:"تتكون عندما تتشارك ذرتان زوجًا أو أكثر من الإلكترونات."},
 {topic:"الروابط الكيميائية",q:"ما الفرق بين الرابطة الأحادية والمزدوجة؟",a:"الأحادية تشارك بزوج إلكتروني واحد، والمزدوجة تشارك بزوجين."},
 {topic:"الهيدروكربونات",q:"ما الهيدروكربونات؟",a:"مركبات عضوية تتكون من الكربون والهيدروجين فقط."},
 {topic:"الهيدروكربونات",q:"ما الصيغة العامة للألكانات المفتوحة؟",a:"CₙH₂ₙ₊₂، وهي هيدروكربونات مشبعة تحتوي روابط أحادية بين ذرات الكربون."},
 {topic:"الهيدروكربونات",q:"ما الذي يميز الألكينات؟",a:"تحتوي على رابطة مزدوجة واحدة على الأقل بين ذرتي كربون."},
 {topic:"الهيدروكربونات",q:"ما الصيغة الجزيئية للإيثين؟",a:"C₂H₄، ويحتوي على رابطة مزدوجة بين ذرتي الكربون."},
];
const topics=["الكل",...Array.from(new Set(cards.map(c=>c.topic)))];
export function FlashcardsPage(){
 const [topic,setTopic]=useState("الكل"); const [index,setIndex]=useState(0); const [flipped,setFlipped]=useState(false);
 const filtered=useMemo(()=>cards.filter(c=>topic==="الكل"||c.topic===topic),[topic]);
 const changeTopic=(v:string)=>{setTopic(v);setIndex(0);setFlipped(false)};
 const move=(step:number)=>{setIndex(i=>(i+step+filtered.length)%filtered.length);setFlipped(false)};
 const current=filtered[index];
 return <>
 <PageHeader eyebrow="مراجعة تفاعلية" title="بطاقات المراجعة" subtitle="Chemistry Flashcards" description="اختبر تذكرك للمفاهيم؛ اقرأ السؤال، ثم اقلب البطاقة لتظهر الإجابة والتفسير." icon={Layers3} actions={<BackHomeLink />}/>
 <section className="container-page py-8 md:py-12">
  <div className="flex flex-wrap gap-2">{topics.map(t=><button key={t} onClick={()=>changeTopic(t)} className={`rounded-full px-3 py-2 text-xs font-bold sm:px-4 sm:text-sm ${topic===t?"bg-primary text-primary-foreground":"border border-border bg-card hover:bg-secondary"}`}>{t}</button>)}</div>
  <div className="mx-auto mt-7 max-w-2xl">
   <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground"><span>{current.topic}</span><span>{index+1} من {filtered.length}</span></div>
   <button onClick={()=>setFlipped(v=>!v)} aria-label="اقلب بطاقة المراجعة" className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border border-primary/20 bg-card p-6 text-center shadow-card transition hover:border-primary/50 sm:min-h-72 sm:p-10">
    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{flipped?"الإجابة":"السؤال"}</span>
    <p className="mt-7 text-xl font-extrabold leading-loose sm:text-2xl">{flipped?current.a:current.q}</p>
    <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground"><RotateCcw className="size-4"/> اضغط لقلب البطاقة</span>
   </button>
   <div className="mt-4 flex items-center justify-between gap-3"><button onClick={()=>move(-1)} className="inline-flex items-center gap-1 rounded-lg border border-border px-4 py-2 text-sm font-bold"><ChevronRight className="size-4"/> السابقة</button><button onClick={()=>setFlipped(v=>!v)} className="rounded-lg bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">{flipped?"عرض السؤال":"عرض الإجابة"}</button><button onClick={()=>move(1)} className="inline-flex items-center gap-1 rounded-lg border border-border px-4 py-2 text-sm font-bold">التالية <ChevronLeft className="size-4"/></button></div>
  </div>
 </section></>;
}
