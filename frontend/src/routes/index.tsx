import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Atom, Sparkles, Compass, Bot, ChartNoAxesCombined } from "lucide-react";
import { MoleculeArt } from "@/components/decor/MoleculeArt";
import { SectionCard } from "@/components/sections/SectionCard";
import { Button } from "@/components/ui/button";
import { sections } from "@/data/sections";
export const Route=createFileRoute("/")({head:()=>({meta:[{title:"فَهْم | FAHM — منصة تعليم الكيمياء والأولمبياد"},{name:"description",content:"منصة تعليمية متخصصة في تعليم الكيمياء والاستعداد لأولمبيادات الكيمياء."},{property:"og:title",content:"فَهْم | FAHM"},{property:"og:description",content:"منصة فَهْم لتعليم الكيمياء والاستعداد للأولمبياد."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),component:HomePage});
function HomePage(){
 const mainPaths=["/basics","/olympiad-topics","/assistant","/progress","/explore"];
 const mainSections=sections.filter(s=>mainPaths.includes(s.to));
 return <>
 <section className="relative overflow-hidden bg-hero"><div className="container-page grid items-center gap-8 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr]">
 <div><span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-bold text-ink"><Sparkles className="size-3.5 text-gold"/> الكيمياء وأولمبياداتها في مكان واحد</span>
 <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">أهلًا بك في <span className="text-primary">فَهْم</span><br/><span className="text-3xl sm:text-4xl">حيث تُفهم الكيمياء</span></h1>
 <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">ابنِ فهمًا عميقًا للكيمياء، وتدرّب على التفكير والتحليل والاستعداد لأولمبيادات الكيمياء خطوة بخطوة.</p>
 <div className="mt-6 flex flex-wrap gap-3"><Button asChild variant="hero" size="lg"><Link to="/basics">ابدأ التعلم <ArrowLeft/></Link></Button><Button asChild variant="soft" size="lg"><Link to="/explore"><Compass/> استكشف الأدوات</Link></Button></div></div>
 <div className="mx-auto w-full max-w-xs sm:max-w-sm"><MoleculeArt/></div></div></section>
 <section id="sections" className="scroll-mt-20 bg-lab-dots py-10 md:py-14"><div className="container-page">
 <div className="mx-auto max-w-xl text-center"><h2 className="title-rule-center text-2xl font-extrabold sm:text-3xl">ابدأ من هنا</h2><p className="mt-3 text-sm text-muted-foreground">الوصول المباشر إلى أهم مسارات المنصة.</p></div>
 <ul className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">{mainSections.map((section,i)=><li key={section.to}><SectionCard section={section} index={i}/></li>)}</ul>
 <div className="mt-6 grid gap-3 sm:grid-cols-2"><Link to="/daily-challenge" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/40"><span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary"><Sparkles className="size-5"/></span><span className="min-w-0 flex-1"><strong className="block text-sm">تحدي فَهْم اليومي</strong><span className="text-xs text-muted-foreground">اختبر نفسك بسؤال اليوم</span></span><ArrowLeft className="size-4 text-primary"/></Link><Link to="/periodic-table" className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/40"><span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary"><Atom className="size-5"/></span><span className="min-w-0 flex-1"><strong className="block text-sm">الجدول الدوري التفاعلي</strong><span className="text-xs text-muted-foreground">استكشف العناصر الـ118</span></span><ArrowLeft className="size-4 text-primary"/></Link></div>
 </div></section></>;
}
