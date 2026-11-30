import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Atom, BookOpen, FlaskConical, Scale, TableProperties, Microscope, ScrollText, Lightbulb, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";

const milestones=[
{year:"العصور القديمة",title:"البدايات العملية والفلسفية",person:"حضارات قديمة وفلاسفة يونانيون",icon:FlaskConical,description:"مارس الإنسان صهر المعادن وصناعة الزجاج والأصباغ والتخمير. وفي اليونان القديمة ظهرت تصورات فلسفية عن طبيعة المادة، لكنها لم تكن مبنية على المنهج التجريبي الحديث.",connection:"الفكرة اليوم: ملاحظة خواص المواد والتمييز بين التفسير الفلسفي والدليل التجريبي."},
{year:"قبل آلاف السنين",title:"الكيمياء في الحضارات",person:"مصر وبلاد الرافدين وحضارات أخرى",icon:ScrollText,description:"تطورت تقنيات عملية مثل التعدين وصناعة السبائك والزجاج والأدوية والأصباغ. كانت هذه الخبرات أساسًا عمليًا تراكمت فوقه المعرفة اللاحقة.",connection:"الفكرة اليوم: خواص المواد والتغيرات الفيزيائية والكيميائية."},
{year:"القرنان 8–10م",title:"التراث العلمي العربي والإسلامي",person:"الرازي وجابر بن حيان ونصوص كيميائية متعددة",icon:BookOpen,description:"أسهم علماء من الحضارة الإسلامية في وصف المواد والأدوات والعمليات المخبرية وتنظيم المعرفة بها. ونسبة مجموعة من النصوص الكيميائية إلى جابر بن حيان موضع نقاش تاريخي، لذلك ينبغي تجنب إسناد اكتشاف محدد إليه دون دليل.",connection:"الفكرة اليوم: التوثيق وتصنيف المواد وتكرار التجربة."},
{year:"1661م",title:"الكيمياء تتجه إلى التجربة",person:"روبرت بويل",icon:FlaskConical,description:"في كتابه الكيميائي الشهير دعا بويل إلى دراسة المادة بالتجربة والنقد، وأسهم في تطوير مفهوم العنصر بعيدًا عن بعض التصورات القديمة.",connection:"الفكرة اليوم: اختبار الفرضيات بالقياس والتجربة القابلة للتكرار."},
{year:"1789م",title:"الكيمياء الكمية الحديثة",person:"أنطوان لافوازييه",icon:Scale,description:"عزز لافوازييه استخدام الميزان والقياس الكمي في دراسة التفاعلات، وأسهم عمله في ترسيخ قانون حفظ الكتلة وتطوير تسمية كيميائية أكثر تنظيمًا.",connection:"الفكرة اليوم: كتلة المتفاعلات تساوي كتلة النواتج في نظام مغلق."},
{year:"1803م",title:"النظرية الذرية",person:"جون دالتون",icon:Atom,description:"قدم دالتون نظرية ذرية تفسر جانبًا من قوانين الاتحاد الكيميائي، واقترح أن المركبات تتكون من ذرات العناصر بنسب عددية محددة. تطور فهم الذرة لاحقًا مع اكتشاف الجسيمات دون الذرية.",connection:"الفكرة اليوم: الذرات والصيغ الكيميائية والنسب في المركبات."},
{year:"1869م",title:"تنظيم العناصر",person:"ديميتري مندليف",icon:TableProperties,description:"نظم مندليف العناصر المعروفة وفق أنماط خواصها وكتلها الذرية، وترك فراغات لعناصر لم تكن قد اكتشفت بعد، وتنبأ ببعض خصائصها. تطور الجدول الدوري لاحقًا وفق العدد الذري.",connection:"الفكرة اليوم: دورية خواص العناصر وعلاقة موقع العنصر بخصائصه."},
{year:"1898م",title:"أبحاث النشاط الإشعاعي",person:"ماري وبيير كوري",icon:Microscope,description:"أعلن ماري وبيير كوري اكتشاف البولونيوم والراديوم بعد أبحاث على خامات اليورانيوم. وأسهمت أبحاثهما في توسيع فهم العلماء للإشعاع وبنية المادة.",connection:"الفكرة اليوم: النظائر والنواة الذرية والتحولات النووية."}
] as const;

export function ChemistryHistoryPage(){
 const [active,setActive]=useState(0);
 const item=milestones[active]; const Icon=item.icon;
 return <><PageHeader eyebrow="أداة معرفية تفاعلية" title="تاريخ الكيمياء" subtitle="History of Chemistry" description="رحلة زمنية تفاعلية تتتبع كيف تطورت أفكار الإنسان عن المادة حتى تشكل علم الكيمياء الحديث." icon={BookOpen} actions={<BackHomeLink/>}/>
 <section className="container-page py-7 md:py-10">
  <div className="mb-6 rounded-2xl border border-border bg-secondary/40 p-4 sm:p-5"><p className="text-sm font-bold text-primary">من الحرفة إلى العلم</p><p className="mt-1 text-sm leading-7 text-muted-foreground">اختر محطة زمنية لتتعرف إلى سياقها والعلماء المرتبطين بها والفكرة الكيميائية التي بقي أثرها في العلم المعاصر.</p></div>
  <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
   <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" role="tablist" aria-label="الخط الزمني لتاريخ الكيمياء">
    {milestones.map((m,i)=>{const I=m.icon;return <button key={m.year+m.title} type="button" role="tab" aria-selected={active===i} onClick={()=>setActive(i)} className={`flex min-h-16 items-center gap-3 rounded-xl border p-3 text-start transition ${active===i?"border-primary bg-secondary shadow-sm":"border-border bg-card hover:border-primary/40"}`}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><I className="size-5"/></span><span className="min-w-0 flex-1"><span className="block text-xs font-bold text-primary">{m.year}</span><span className="mt-0.5 block text-sm font-extrabold">{m.title}</span><span className="block text-xs text-muted-foreground">{m.person}</span></span><ChevronLeft className="size-4 shrink-0 text-muted-foreground"/></button>})}
   </div>
   <article className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7" role="tabpanel" aria-live="polite">
    <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{item.year}</span><span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-6"/></span></div>
    <h2 className="mt-5 text-xl font-extrabold sm:text-2xl">{item.title}</h2><p className="mt-1 text-sm font-bold text-muted-foreground">{item.person}</p>
    <p className="mt-5 text-sm leading-8">{item.description}</p>
    <div className="mt-5 rounded-xl border border-primary/15 bg-secondary/50 p-4"><p className="flex items-center gap-2 text-xs font-extrabold text-primary"><Lightbulb className="size-4"/> صلتها بالكيمياء اليوم</p><p className="mt-2 text-sm leading-7">{item.connection}</p></div>
    <div className="mt-6 flex items-center justify-between gap-3"><span className="text-xs text-muted-foreground">المحطة {active+1} من {milestones.length}</span><div className="flex gap-2"><button type="button" onClick={()=>setActive(v=>Math.max(0,v-1))} disabled={active===0} className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-bold disabled:opacity-40"><ChevronRight className="size-4"/> السابقة</button><button type="button" onClick={()=>setActive(v=>Math.min(milestones.length-1,v+1))} disabled={active===milestones.length-1} className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground disabled:opacity-40">التالية <ChevronLeft className="size-4"/></button></div></div>
   </article>
  </div>
  <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">هذا الخط الزمني مختصر، وبعض الإسهامات التاريخية تراكمية شارك فيها علماء ومجتمعات متعددة. تُعرض النسب التاريخية بحذر عند وجود خلاف علمي.</p>
 </section></>;
}

export const Route=createFileRoute("/chemistry-history")({head:()=>({meta:[{title:"تاريخ الكيمياء | فَهْم"},{name:"description",content:"خط زمني تفاعلي لتطور علم الكيمياء والعلماء وإسهاماتهم."}]}),component:ChemistryHistoryPage});
