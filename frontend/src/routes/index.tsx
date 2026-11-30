import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, Compass, GraduationCap } from "lucide-react";
import { MoleculeArt } from "@/components/decor/MoleculeArt";
import { Button } from "@/components/ui/button";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"فَهْم | FAHM — منصة تعليم الكيمياء والأولمبياد"},{name:"description",content:"منصة تعليمية متخصصة في تعليم الكيمياء والاستعداد لأولمبيادات الكيمياء."},{property:"og:title",content:"فَهْم | FAHM"},{property:"og:description",content:"منصة فَهْم لتعليم الكيمياء والاستعداد للأولمبياد."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),component:HomePage});
function HomePage(){
 return <>
 <section className="relative overflow-hidden bg-hero"><div className="container-page grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr]">
 <div><span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-bold text-ink"><Sparkles className="size-3.5 text-gold"/> الكيمياء وأولمبياداتها في مكان واحد</span>
 <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">أهلًا بك في <span className="text-primary">فَهْم</span><br/><span className="text-3xl sm:text-4xl">حيث تُفهم الكيمياء</span></h1>
 <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">ابدأ باختبار قصير يحدد مستواك، ثم اتبع مسارًا تعليميًا يناسب معرفتك ويقودك خطوة بخطوة.</p>
 <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="hero" size="lg"><Link to="/learning-start"><GraduationCap/> ابدأ بتحديد مستواك <ArrowLeft/></Link></Button><Button asChild variant="soft" size="lg"><Link to="/explore"><Compass/> استكشف الأدوات</Link></Button></div></div>
 <div className="mx-auto w-full max-w-xs sm:max-w-sm"><MoleculeArt/></div></div></section>
 <section className="bg-lab-dots py-10 md:py-14"><div className="container-page"><div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 text-center shadow-card md:p-8"><span className="mx-auto grid size-12 place-items-center rounded-xl bg-secondary text-primary"><GraduationCap className="size-6"/></span><h2 className="mt-4 text-2xl font-extrabold">مستويات الكيمياء</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">لنبدأ من المستوى المناسب لك. أجب عن اختبار تحديد المستوى، وسنقترح درس البداية من الدروس المتاحة في المنصة.</p><Button asChild size="xl" className="mt-5"><Link to="/learning-start">ابدأ اختبار تحديد المستوى <ArrowLeft/></Link></Button></div></div></section>
 </>;
}
