import { Link } from "@tanstack/react-router";
import { Atom, Award, BrainCircuit, FlaskConical, Layers3, ArrowLeft, TableProperties, CalendarDays, HelpCircle, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";

const tools=[
 {to:"/lab",title:"المختبر التفاعلي",note:"استكشف النماذج الجزيئية ثلاثية الأبعاد وتفاعل مع الذرات والروابط.",icon:FlaskConical,tag:"نماذج ومحاكاة"},
 {to:"/periodic-table",title:"الجدول الدوري التفاعلي",note:"استكشف العناصر الـ118 وخصائصها واستخداماتها.",icon:TableProperties,tag:"استكشاف العناصر"},
 {to:"/chemistry-history",title:"تاريخ الكيمياء",note:"تتبع تطور علم الكيمياء عبر العصور والعلماء والاكتشافات.",icon:BookOpen,tag:"خط زمني تفاعلي"},
 {to:"/what-if-element",title:"ماذا لو اختفى هذا العنصر؟",note:"حلّل أثر غياب عنصر كيميائي بمساعدة فَهْم الذكي.",icon:HelpCircle,tag:"تفكير علمي"},
 {to:"/daily-challenge",title:"تحدي فَهْم اليوم",note:"اخض تحديًا كيميائيًا بمستويات وأسئلة وتفسير فوري.",icon:CalendarDays,tag:"تحدٍ يومي"},
 {to:"/learning-hub",title:"تقدمي وإنجازاتي",note:"تابع الدروس المكتملة ونسبة تقدمك والأوسمة.",icon:Award,tag:"رحلتك التعليمية"},
 {to:"/flashcards",title:"بطاقات المراجعة",note:"راجع المفاهيم والمصطلحات بطريقة تفاعلية.",icon:Layers3,tag:"مراجعة سريعة"},
 {to:"/practice-hub",title:"التدريب والاختبارات",note:"انتقل بين حل المسائل واختبارات الدروس من مساحة واحدة.",icon:BrainCircuit,tag:"تدريب وقياس"}
] as const;

export function ExplorePage(){
 return <><PageHeader eyebrow="مساحة الأدوات التفاعلية" title="استكشف الكيمياء" subtitle="Explore Chemistry" description="اختر الأداة التي تناسب هدفك: استكشاف الجزيئات والعناصر، أو التعرف إلى تاريخ العلم، أو التدريب والمراجعة." icon={Atom}/>
 <section className="container-page py-8 md:py-12">
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
   {tools.map(({to,title,note,icon:Icon,tag})=><Link key={to} to={to as never} className="group flex min-h-40 flex-col rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:min-h-44 sm:rounded-2xl sm:p-5">
    <div className="flex items-start justify-between gap-2"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-5"/></span><span className="rounded-full bg-secondary/70 px-2 py-1 text-[10px] font-semibold text-muted-foreground">{tag}</span></div>
    <h2 className="mt-3 text-base font-extrabold leading-6">{title}</h2><p className="mt-1 flex-1 text-xs leading-6 text-muted-foreground">{note}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">افتح الأداة <ArrowLeft className="size-3.5"/></span>
   </Link>)}
  </div>
  <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-4 text-center sm:p-5"><p className="text-sm font-bold">مساحة واحدة لكل أدوات فَهْم</p><p className="mt-1 text-xs leading-6 text-muted-foreground">الأدوات التعليمية السابقة ما زالت متاحة، وقد أُفرد تاريخ الكيمياء والجدول الدوري عن المختبر الجزيئي لتسهيل الوصول.</p></div>
 </section></>;
}
