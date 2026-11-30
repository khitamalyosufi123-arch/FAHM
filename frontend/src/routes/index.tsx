import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, Compass, GraduationCap, BookOpen, Atom, Trophy, Bot, MessageCircle, FlaskConical } from "lucide-react";
import { MoleculeArt } from "@/components/decor/MoleculeArt";
import { Button } from "@/components/ui/button";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"فَهْم | FAHM — منصة تعليم الكيمياء والأولمبياد"},{name:"description",content:"منصة تعليمية متخصصة في تعليم الكيمياء والاستعداد لأولمبيادات الكيمياء."},{property:"og:title",content:"فَهْم | FAHM"},{property:"og:description",content:"منصة فَهْم لتعليم الكيمياء والاستعداد للأولمبياد."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),component:HomePage});
function HomePage(){
 return <>
  <section className="relative overflow-hidden bg-hero"><div className="container-page grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr]">
   <div><span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-bold text-ink"><Sparkles className="size-3.5 text-gold"/> الكيمياء وأولمبياداتها في مكان واحد</span>
    <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">أهلًا بك في <span className="text-primary">فَهْم</span><br/><span className="text-3xl sm:text-4xl">حيث تُفهم الكيمياء</span></h1>
    <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">ابدأ من الأساسيات أو انتقل إلى موضوعات الأولمبياد، واستكشف الكيمياء بالتجربة والتحليل والممارسة.</p>
    <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="hero" size="lg"><Link to="/learning-start"><GraduationCap/> اختبر مستواك (اختياري) <ArrowLeft/></Link></Button><Button asChild variant="soft" size="lg"><Link to="/explore"><Compass/> استكشف الأدوات</Link></Button></div>
   </div><div className="mx-auto w-full max-w-xs sm:max-w-sm"><MoleculeArt/></div>
  </div></section>
  <section className="container-page py-9 md:py-12">
   <div className="mb-6 text-center"><p className="text-xs font-bold text-primary">اختر مسارك</p><h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">من أين تبدأ رحلتك؟</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">مساران منفصلان، اختر ما يناسب هدفك ويمكنك الانتقال بينهما في أي وقت.</p></div>
   <div className="grid gap-4 md:grid-cols-2">
    <article className="rounded-2xl border border-primary/25 bg-card p-5 shadow-card sm:p-7"><span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary"><Atom className="size-6"/></span><h3 className="mt-4 text-xl font-extrabold">أساسيات الكيمياء</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">ابنِ فهمًا متدرجًا للمفاهيم الأساسية، من المادة والذرة إلى الجدول الدوري والروابط الكيميائية.</p><Button asChild className="mt-5 w-full sm:w-auto"><Link to="/basics">ادخل إلى الأساسيات <ArrowLeft/></Link></Button></article>
    <article className="rounded-2xl border border-gold/40 bg-card p-5 shadow-card sm:p-7"><span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-amber-700"><Trophy className="size-6"/></span><h3 className="mt-4 text-xl font-extrabold">موضوعات الأولمبياد</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">انتقل إلى موضوعات أكثر تقدمًا تطور التحليل والاستنتاج وربط المفاهيم وحل المسائل الكيميائية.</p><Button asChild variant="outline" className="mt-5 w-full sm:w-auto"><Link to="/olympiad-topics">ادخل إلى موضوعات الأولمبياد <ArrowLeft/></Link></Button></article>
   </div>
   <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-5 text-center sm:p-6"><GraduationCap className="mx-auto size-7 text-primary"/><h3 className="mt-2 font-extrabold">لست متأكدًا من مستواك؟</h3><p className="mt-1 text-sm text-muted-foreground">اختبار تحديد المستوى اختياري، ويساعدك على معرفة نقطة بداية مقترحة.</p><Button asChild variant="soft" className="mt-4"><Link to="/learning-start">اختبر مستواك اختياريًا <ArrowLeft/></Link></Button></div>
  </section>
  <section className="bg-lab-dots py-9 md:py-12"><div className="container-page">
   <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-card">
    <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7">
     <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><Bot className="size-8"/></span>
     <div><p className="text-xs font-bold text-primary">متاح لمساعدتك في رحلتك</p><h2 className="mt-1 text-xl font-extrabold sm:text-2xl">مساعد فَهْم الذكي</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">افهم المفاهيم الكيميائية، واطلب تفسير الإجابات، وحلّل المسائل خطوة بخطوة، واسأل عن أي فكرة علمية تواجهك.</p></div>
     <Button asChild size="lg" className="w-full sm:w-auto"><Link to="/assistant"><MessageCircle className="size-4"/> ابدأ المحادثة <ArrowLeft/></Link></Button>
    </div>
   </div>
  </div></section>
  <section className="container-page py-9 md:py-12"><div className="grid gap-4 sm:grid-cols-2">
   <Link to="/lab" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/40"><span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"><FlaskConical className="size-5"/></span><span className="min-w-0 flex-1"><b className="block">المختبر التفاعلي</b><span className="text-xs text-muted-foreground">نماذج وتجارب كيميائية مرئية</span></span><ArrowLeft className="size-4 text-primary"/></Link>
   <Link to="/explore" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/40"><span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"><BookOpen className="size-5"/></span><span className="min-w-0 flex-1"><b className="block">استكشف الكيمياء</b><span className="text-xs text-muted-foreground">التحديات والأدوات التعليمية</span></span><ArrowLeft className="size-4 text-primary"/></Link>
  </div></section>
 </>;
}
