import { Link } from "@tanstack/react-router";
import { Atom, Award, BrainCircuit, FlaskConical, Layers3, ArrowLeft, TableProperties, CalendarDays, HelpCircle, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";

const tools = [
  { to: "/lab", title: "المختبر التفاعلي", note: "استكشف النماذج الجزيئية ثلاثية الأبعاد وتفاعل مع الذرات والروابط.", icon: FlaskConical, tag: "نماذج ومحاكاة", group: "explore" },
  { to: "/periodic-table", title: "الجدول الدوري التفاعلي", note: "استكشف العناصر الـ118 وخصائصها واستخداماتها.", icon: TableProperties, tag: "استكشاف العناصر", group: "explore" },
  { to: "/chemistry-history", title: "تاريخ الكيمياء", note: "تتبع تطور علم الكيمياء عبر العصور والعلماء والاكتشافات.", icon: BookOpen, tag: "خط زمني تفاعلي", group: "explore" },
  { to: "/what-if-element", title: "ماذا لو اختفى هذا العنصر؟", note: "حلّل أثر غياب عنصر كيميائي بمساعدة فَهْم الذكي.", icon: HelpCircle, tag: "تفكير علمي", group: "explore" },
  { to: "/daily-challenge", title: "تحدي فَهْم اليوم", note: "اخض تحديًا كيميائيًا بمستويات وأسئلة وتفسير فوري.", icon: CalendarDays, tag: "تحدٍ يومي", group: "learn" },
  { to: "/learning-hub", title: "تقدمي وإنجازاتي", note: "تابع الدروس المكتملة ونسبة تقدمك والأوسمة.", icon: Award, tag: "رحلتك التعليمية", group: "learn" },
  { to: "/flashcards", title: "بطاقات المراجعة", note: "راجع المفاهيم والمصطلحات بطريقة تفاعلية.", icon: Layers3, tag: "مراجعة سريعة", group: "learn" },
  { to: "/practice-hub", title: "التدريب والاختبارات", note: "انتقل بين حل المسائل واختبارات الدروس من مساحة واحدة.", icon: BrainCircuit, tag: "تدريب وقياس", group: "learn" },
] as const;

function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  const Icon = tool.icon;
  return (
    <Link to={tool.to as never} className="group flex min-h-40 min-w-0 flex-col rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-44 sm:rounded-2xl sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-5" /></span>
        <span className="max-w-[65%] truncate rounded-full bg-secondary/70 px-2 py-1 text-[10px] font-semibold text-muted-foreground">{tool.tag}</span>
      </div>
      <h3 className="mt-3 break-words text-base font-extrabold leading-6">{tool.title}</h3>
      <p className="mt-1 flex-1 text-xs leading-6 text-muted-foreground">{tool.note}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">افتح الأداة <ArrowLeft className="size-3.5" /></span>
    </Link>
  );
}

export function ExplorePage() {
  const discoveryTools = tools.filter((tool) => tool.group === "explore");
  const learningTools = tools.filter((tool) => tool.group === "learn");

  return (
    <>
      <PageHeader eyebrow="مساحة الأدوات التفاعلية" title="استكشف الكيمياء" subtitle="Explore Chemistry" description="اختر الأداة التي تناسب هدفك: استكشاف الجزيئات والعناصر، أو التعرف إلى تاريخ العلم، أو التدريب والمراجعة." icon={Atom} />
      <section className="container-page space-y-9 py-7 sm:py-9 md:py-12">
        <div>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div><p className="text-xs font-bold text-primary">استكشاف وتجربة</p><h2 className="mt-1 text-xl font-extrabold sm:text-2xl">الأدوات العلمية</h2></div>
            <span className="text-xs text-muted-foreground">{discoveryTools.length} أدوات</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">{discoveryTools.map((tool) => <ToolCard key={tool.to} tool={tool} />)}</div>
        </div>
        <div>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div><p className="text-xs font-bold text-primary">مراجعة وتقييم</p><h2 className="mt-1 text-xl font-extrabold sm:text-2xl">أدوات التعلم والتدريب</h2></div>
            <span className="text-xs text-muted-foreground">{learningTools.length} أدوات</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">{learningTools.map((tool) => <ToolCard key={tool.to} tool={tool} />)}</div>
        </div>
        <div className="rounded-2xl border border-border bg-secondary/40 p-4 text-center sm:p-5"><p className="text-sm font-bold">كل أداة في مكانها الواضح</p><p className="mt-1 text-xs leading-6 text-muted-foreground">الأدوات العلمية منفصلة عن أدوات المراجعة والتقييم، مع الحفاظ على جميع الأدوات الموجودة.</p></div>
      </section>
    </>
  );
}
