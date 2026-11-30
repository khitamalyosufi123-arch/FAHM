import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Atom, BookOpen, CheckCircle2, GraduationCap, LoaderCircle } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

type Unit = { id:number; title:string; section:string; sort_order:number };
type Lesson = { id:number; title:string; description:string|null; sort_order:number; unit_id:number };
type Item = { id:number; prompt:string; options:string[]; answer:number; topic:string };
const questions:Item[]=[
{id:1,topic:"بنية الذرة",prompt:"ما الجسيم الذي يحمل شحنة سالبة؟",options:["البروتون","النيوترون","الإلكترون","النواة"],answer:2},
{id:2,topic:"بنية الذرة",prompt:"أين تتركز معظم كتلة الذرة؟",options:["في النواة","في مستويات الطاقة","حول الذرة بالتساوي","في الإلكترونات"],answer:0},
{id:3,topic:"الجدول الدوري",prompt:"ما الذي يحدد العدد الذري للعنصر؟",options:["عدد النيوترونات","عدد البروتونات","عدد مستويات الطاقة","عدد الروابط"],answer:1},
{id:4,topic:"الجدول الدوري",prompt:"عناصر المجموعة الواحدة غالبًا تتشابه في:",options:["عدد مستويات الطاقة","عدد البروتونات","خواصها الكيميائية","كتلتها الذرية"],answer:2},
{id:5,topic:"الروابط الكيميائية",prompt:"تنشأ الرابطة التساهمية غالبًا من:",options:["مشاركة الإلكترونات","فقد النيوترونات","اتحاد النوى","انتقال البروتونات"],answer:0},
{id:6,topic:"الهيدروكربونات",prompt:"أي العناصر يدخل في تركيب جميع الهيدروكربونات؟",options:["الأكسجين","النيتروجين","الكربون","الصوديوم"],answer:2},
{id:7,topic:"الهيدروكربونات",prompt:"الصيغة العامة للألكانات المفتوحة هي:",options:["CnH2n","CnH2n+2","CnH2n-2","CnHn"],answer:1},
{id:8,topic:"المفاهيم الأساسية",prompt:"ما أفضل وصف للتفاعل الكيميائي؟",options:["تغير شكل المادة فقط","تكون مواد جديدة","تغير حالة المادة فقط","تجزئة الذرات دائمًا"],answer:1}
];
export function LearningStartPage(){
 const [units,setUnits]=useState<Unit[]>([]);
 const [lessons,setLessons]=useState<Lesson[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [result,setResult]=useState<{score:number;level:string;lesson:Lesson;weak:string}|null>(null);
 useEffect(()=>{let active=true;(async()=>{try{
  const sections=["أساسيات الكيمياء","موضوعات الأولمبياد"];
  const loaded=await Promise.all(sections.map(async section=>{
   const list=await apiFetch<Unit[]>(`/api/units?section=${encodeURIComponent(section)}`);
   const lessonsByUnit=await Promise.all(list.map(unit=>apiFetch<Lesson[]>(`/api/units/${unit.id}/lessons`)));
   return {units:list,lessons:lessonsByUnit.flat()};
  }));
  if(active){setUnits(loaded.flatMap(x=>x.units));setLessons(loaded.flatMap(x=>x.lessons));}
 }catch{if(active)setError("تعذر تحميل الدروس لتحديد المسار. تحقق من الاتصال ثم أعد المحاولة.");}
 finally{if(active)setLoading(false);}})();return()=>{active=false}},[]);
 const ordered=useMemo(()=>{const unitOrder=new Map(units.map(u=>[u.id,u.sort_order]));return [...lessons].sort((a,b)=>(unitOrder.get(a.unit_id)??0)-(unitOrder.get(b.unit_id)??0)||a.sort_order-b.sort_order)},[lessons,units]);
 const choose=(id:number,value:number)=>setAnswers(old=>({...old,[id]:value}));
 const submit=()=>{
  const score=questions.filter(q=>answers[q.id]===q.answer).length;
  const counts=new Map<string,number>();
  questions.forEach(q=>{if(answers[q.id]!==q.answer)counts.set(q.topic,(counts.get(q.topic)??0)+1)});
  const weak=[...counts.entries()].sort((a,b)=>b[1]-a[1])[0]?.[0]??"المفاهيم الأساسية";
  const level=score<=3?"تأسيسي":score<=6?"متوسط":"متقدم";
  const basics=ordered.filter(l=>{const u=units.find(x=>x.id===l.unit_id);return u?.section==="أساسيات الكيمياء"});
  const advanced=ordered.filter(l=>{const u=units.find(x=>x.id===l.unit_id);return u?.section==="موضوعات الأولمبياد"});
  const target=score<=3?(basics[0]??ordered[0]):score<=6?(basics[Math.min(1,basics.length-1)]??basics[0]??ordered[0]):(advanced[0]??ordered[ordered.length-1]);
  if(!target)return;
  const data={score,level,lesson:target,weak};
  setResult(data);
  try{localStorage.setItem("fahm-learning-path-v1",JSON.stringify({level,score,firstLessonId:target.id,weakTopic:weak,createdAt:new Date().toISOString()}));}catch{}
 };
 return <><PageHeader eyebrow="ابدأ رحلتك التعليمية" title="مستويات الكيمياء" subtitle="حدّد نقطة البداية المناسبة لك" description="أجب عن اختبار تشخيصي قصير، وسنقترح لك درسًا تبدأ منه وفق نتيجتك." icon={GraduationCap} actions={<BackHomeLink />} />
 <section className="container-page py-8 md:py-12">
 {loading?<div className="flex items-center justify-center gap-2 py-16 text-muted-foreground"><LoaderCircle className="size-5 animate-spin"/> جارٍ تجهيز اختبار تحديد المستوى...</div>:error?<div role="alert" className="rounded-xl border border-destructive/30 p-5 text-destructive">{error}</div>:result?<div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
 <div className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"><CheckCircle2 className="size-7"/></div>
 <p className="mt-5 text-sm font-bold text-primary">نتيجة تحديد المستوى</p><h2 className="mt-1 text-3xl font-extrabold">{result.level}</h2>
 <p className="mt-3 text-muted-foreground">أجبت إجابة صحيحة عن {result.score} من {questions.length} أسئلة. نقترح أن تبدأ بمراجعة موضوع: {result.weak}.</p>
 <div className="mt-6 rounded-xl bg-secondary/60 p-5"><p className="text-xs font-bold text-primary">درس البداية المقترح</p><h3 className="mt-2 text-xl font-bold">{result.lesson.title}</h3>{result.lesson.description&&<p className="mt-2 text-sm text-muted-foreground">{result.lesson.description}</p>}</div>
 <Button asChild size="xl" className="mt-6 w-full"><Link to="/lessons/$lessonId" params={{lessonId:String(result.lesson.id)}}>ابدأ مسارك التعليمي <ArrowLeft/></Link></Button>
 <button type="button" onClick={()=>{setResult(null);setAnswers({})}} className="mt-4 w-full text-sm font-semibold text-muted-foreground underline">إعادة الاختبار</button>
 </div>:<div className="mx-auto max-w-3xl">
 <div className="mb-6 flex items-center justify-between gap-3"><div><h2 className="text-xl font-extrabold">اختبار تحديد المستوى</h2><p className="mt-1 text-sm text-muted-foreground">8 أسئلة تغطي موضوعات الكيمياء الموجودة في فَهْم</p><Link to="/basics" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary underline"><BookOpen className="size-4"/> تخطَّ الاختبار وتصفح الدروس مباشرة</Link></div><span className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-primary">{Object.keys(answers).length} / {questions.length}</span></div>
 <div className="space-y-4">{questions.map((q,index)=><article key={q.id} className="rounded-xl border border-border bg-card p-4 sm:p-5"><p className="text-xs font-bold text-primary">السؤال {index+1} · {q.topic}</p><h3 className="mt-2 font-bold leading-7">{q.prompt}</h3><div className="mt-3 grid gap-2 sm:grid-cols-2">{q.options.map((option,i)=><button key={option} type="button" aria-pressed={answers[q.id]===i} onClick={()=>choose(q.id,i)} className={`rounded-lg border p-3 text-start text-sm transition ${answers[q.id]===i?"border-primary bg-primary/10 font-bold":"border-border hover:border-primary/40"}`}>{["أ","ب","ج","د"][i]}. {option}</button>)}</div></article>)}</div>
 <Button size="xl" className="mt-6 w-full" disabled={Object.keys(answers).length!==questions.length||ordered.length===0} onClick={submit}>اعرف مستواي واختر درسي <ArrowLeft/></Button>
 {ordered.length===0&&<p className="mt-3 text-sm text-muted-foreground">لا توجد دروس متاحة حاليًا لتكوين المسار.</p>}
 </div>}
 </section></>;
}
