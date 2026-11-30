import { Link } from "@tanstack/react-router";
import { Atom, Award, BookOpen, BrainCircuit, CalendarDays, ChartNoAxesCombined, ClipboardCheck, FlaskConical, Layers3, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";

const tools = [
 { to:"/daily-challenge", title:"تحدي فَهْم اليومي", note:"اختبر فهمك بسؤال يتجدد كل يوم.", icon:CalendarDays, tag:"تحدٍّ يومي" },
 { to:"/periodic-table", title:"الجدول الدوري", note:"استكشف العناصر الـ118 وخصائصها.", icon:Atom, tag:"مرجع تفاعلي" },
 { to:"/lab", title:"المختبر ثلاثي الأبعاد", note:"شاهد نموذج الإيثين وتعرّف إلى ذراته وروابطه.", icon:FlaskConical, tag:"تجربة تفاعلية" },
 { to:"/achievements", title:"إنجازاتي وأوسمتي", note:"تابع ما حققته واجمع أوسمة التعلم.", icon:Award, tag:"إنجازاتك" },
 { to:"/flashcards", title:"بطاقات المراجعة", note:"راجع المفاهيم والمصطلحات بطريقة تفاعلية.", icon:Layers3, tag:"مراجعة سريعة" },
 { to:"/problem-arena", title:"ساحة حل المسائل", note:"تدرّب على مسائل كيميائية متدرجة مع تفسير الحل.", icon:BrainCircuit, tag:"تدريب وتحليل" },
 { to:"/tests", title:"الاختبارات", note:"اختبارات الدروس وتقييم فهمك للمحتوى.", icon:ClipboardCheck, tag:"قياس الفهم" },
 { to:"/progress", title:"مستوى التقدم", note:"اعرف الدروس التي أكملتها ونسبة إنجازك.", icon:ChartNoAxesCombined, tag:"رحلتك التعليمية" },
] as const;

export function ExplorePage(){
 return <>
  <PageHeader eyebrow="مساحة الأدوات التفاعلية" title="استكشف الكيمياء" subtitle="Explore Chemistry" description="كل أدوات فَهْم وتجاربها التعليمية في مكان واحد، لتصل إلى ما تحتاجه دون ازدحام الواجهة الرئيسية." icon={Atom}/>
  <section className="container-page py-8 md:py-12">
   <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
    {tools.map(({to,title,note,icon:Icon,tag})=><Link key={to} to={to as never} className="group flex min-h-40 flex-col rounded-xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:min-h-44 sm:rounded-2xl sm:p-4">
      <div className="flex items-start justify-between gap-2"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary sm:size-10 sm:rounded-xl"><Icon className="size-5"/></span><span className="rounded-full bg-secondary/70 px-2 py-1 text-[9px] font-semibold text-muted-foreground sm:text-[10px]">{tag}</span></div>
      <h2 className="mt-3 text-sm font-extrabold leading-6 sm:text-base">{title}</h2>
      <p className="mt-1 line-clamp-2 flex-1 text-[11px] leading-5 text-muted-foreground sm:text-xs sm:leading-6">{note}</p>
      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-primary sm:text-xs">افتح الأداة <ArrowLeft className="size-3.5"/></span>
    </Link>)}
   </div>
   <p className="mt-5 text-center text-xs text-muted-foreground">بعض الأدوات تحفظ تقدمك على هذا الجهاز فقط، دون إنشاء حساب أو إضافة قاعدة بيانات.</p>
  </section>
 </>;
}
