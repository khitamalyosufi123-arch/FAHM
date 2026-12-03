import { useEffect,useMemo,useState } from "react";
import { Award,BookOpenCheck,BrainCircuit,FlaskConical,Sparkles,Trophy } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { getCompletedLessonIds,LOCAL_PROGRESS_EVENT } from "@/lib/localProgress";
import { getLocalLearningStats,LOCAL_ACHIEVEMENTS_EVENT } from "@/lib/localAchievements";
import { getAllLessonJourneys, LESSON_JOURNEY_EVENT, type LessonJourneyState } from "@/lib/localLessonJourney";

export function AchievementsPage({ embedded = false }: { embedded?: boolean } = {}){
 const [lessons,setLessons]=useState(0);const [stats,setStats]=useState(getLocalLearningStats());const [journeys,setJourneys]=useState<LessonJourneyState[]>([]);
 useEffect(()=>{const refresh=()=>{setLessons(getCompletedLessonIds().length);setStats(getLocalLearningStats());setJourneys(getAllLessonJourneys().filter(item=>Boolean(item.badgeAwardedAt)))};refresh();window.addEventListener(LOCAL_PROGRESS_EVENT,refresh);window.addEventListener("storage",refresh);window.addEventListener(LOCAL_ACHIEVEMENTS_EVENT,refresh);window.addEventListener(LESSON_JOURNEY_EVENT,refresh);return()=>{window.removeEventListener(LOCAL_PROGRESS_EVENT,refresh);window.removeEventListener("storage",refresh);window.removeEventListener(LOCAL_ACHIEVEMENTS_EVENT,refresh);window.removeEventListener(LESSON_JOURNEY_EVENT,refresh)}},[]);
 const badges=useMemo(()=>[
 {name:"بداية الرحلة",desc:"أكمل أول رحلة تعليمية كاملة واحصل على وسام درس.",earned:journeys.length>=1,icon:BookOpenCheck},
 {name:"متعلم مثابر",desc:"أكمل خمس رحلات تعليمية واحصل على أوسمتها.",earned:journeys.length>=5,icon:Award},
 {name:"باحث كيميائي",desc:"استكشف خمسة عناصر في الجدول الدوري.",earned:stats.elementsExplored>=5,icon:FlaskConical},
 {name:"عقل متقد",desc:"أجب إجابة صحيحة عن ثلاثة تحديات يومية.",earned:stats.dailyCorrect>=3,icon:Sparkles},
 {name:"محلل المسائل",desc:"حل خمس مسائل بشكل صحيح في الساحة.",earned:stats.problemCorrect>=5,icon:BrainCircuit},
 {name:"بطل فَهْم",desc:"اجمع 10 إجابات صحيحة في التحديات والمسائل.",earned:stats.dailyCorrect+stats.problemCorrect>=10,icon:Trophy},
 ],[lessons,stats,journeys]);
 const count=badges.filter(b=>b.earned).length;
 return <>
 {!embedded && <PageHeader eyebrow="تقدير تقدمك" title="إنجازاتي وأوسمتي" subtitle="My Achievements" description="تُفتح الأوسمة تلقائيًا عند تحقيق أهداف التعلم. إنجازاتك محفوظة محليًا على هذا الجهاز." icon={Award}/>}
 <section className={embedded ? "container-page py-4 md:py-6" : "container-page py-8 md:py-12"}>
  <div className="rounded-2xl border border-border bg-card p-5 shadow-card"><p className="text-sm text-muted-foreground">الأوسمة التي حصلت عليها</p><p dir="ltr" className="mt-1 text-start text-3xl font-extrabold text-primary">{count}<span className="text-base font-semibold text-muted-foreground"> / {badges.length}</span></p><div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all" style={{width:`${count/badges.length*100}%`}}/></div><p className="mt-2 text-xs text-muted-foreground">الدروس التي بدأت: {lessons} · الرحلات المكتملة: {journeys.length} · إجابات التحدي الصحيحة: {stats.dailyCorrect} · المسائل الصحيحة: {stats.problemCorrect} · العناصر المستكشفة: {stats.elementsExplored}</p></div>
  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{badges.map(({name,desc,earned,icon:Icon})=><article key={name} className={`w-full min-w-0 overflow-hidden rounded-xl border p-4 ${earned?"border-primary/30 bg-card":"border-border bg-secondary/30 opacity-70"}`}><span className={`grid size-10 place-items-center rounded-xl ${earned?"bg-primary/10 text-primary":"bg-secondary text-muted-foreground"}`}><Icon className="size-5"/></span><h2 className="mt-3 break-words text-sm font-extrabold leading-6">{name}</h2><p className="mt-1 break-words text-[11px] leading-5 text-muted-foreground sm:text-xs">{desc}</p><p className="mt-3 text-[10px] font-bold">{earned?"تم الحصول عليه":"لم يُفتح بعد"}</p></article>)}</div>
  <div className="mt-8"><h2 className="text-xl font-extrabold">أوسمة الرحلات التعليمية</h2><p className="mt-1 text-sm text-muted-foreground">يظهر وسام الدرس هنا بعد إكمال محتواه وأنشطته واجتياز اختباره.</p>{journeys.length===0?<p className="mt-4 rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">لم تحصل على أوسمة دروس بعد. أكمل مراحل الرحلة التعليمية داخل أحد الدروس لفتح أول وسام.</p>:<div className="mt-4 grid gap-3 sm:grid-cols-2">{journeys.map(item=><article key={item.lessonId} className="flex min-w-0 flex-wrap items-center gap-3 rounded-xl border border-primary/25 bg-card p-4"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Award className="size-6"/></span><div className="min-w-0 flex-1"><h3 className="break-words font-extrabold">وسام {item.lessonTitle}</h3><p className="mt-1 text-xs text-muted-foreground">إتمام الدرس والأنشطة واجتياز الاختبار</p><p className="mt-1 text-[11px] text-muted-foreground">{item.badgeAwardedAt?new Date(item.badgeAwardedAt).toLocaleDateString("ar"):""}</p></div></article>)}</div>}</div>\n  <p className="mt-5 text-xs text-muted-foreground">ملاحظة: الأوسمة تعتمد على النشاط المسجل من الآن فصاعدًا، ولا تتطلب حسابًا أو قاعدة بيانات. مسح بيانات المتصفح قد يؤدي إلى فقدانها.</p>
 </section></>;
}
