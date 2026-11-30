import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Atom,
  Award,
  BrainCircuit,
  BookOpen,
  FlaskConical,
  Layers3,
  ArrowLeft,
  Lightbulb,
  ScrollText,
  Scale,
  TableProperties,
  Microscope,
  CalendarDays,
  HelpCircle,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";

const tools = [
  { to: "/lab", title: "المختبر التفاعلي", note: "استكشف النماذج التعليمية والجدول الدوري الكامل وجزيء الإيثين بالتفاعل المباشر.", icon: FlaskConical, tag: "تجربة تفاعلية" },
  { to: "/periodic-table", title: "الجدول الدوري التفاعلي", note: "استكشف العناصر الـ118 وخصائصها واستخداماتها.", icon: TableProperties, tag: "استكشاف العناصر" },
  { to: "/what-if-element", title: "ماذا لو اختفى هذا العنصر؟", note: "حلّل أثر غياب عنصر كيميائي على الإنسان والطبيعة والتقنية بمساعدة فَهْم الذكي.", icon: HelpCircle, tag: "تفكير علمي" },
  { to: "/daily-challenge", title: "تحدي فَهْم اليوم", note: "اخض تحديًا كيميائيًا متجددًا بمستويات وأسئلة وتفسير فوري.", icon: CalendarDays, tag: "تحدٍ يومي" },
  { to: "/learning-hub", title: "تقدمي وإنجازاتي", note: "تابع الدروس المكتملة ونسبة تقدمك والأوسمة التي حصلت عليها.", icon: Award, tag: "رحلتك التعليمية" },
  { to: "/flashcards", title: "بطاقات المراجعة", note: "راجع المفاهيم والمصطلحات بطريقة تفاعلية.", icon: Layers3, tag: "مراجعة سريعة" },
  { to: "/practice-hub", title: "التدريب والاختبارات", note: "انتقل بين حل المسائل واختبارات الدروس من مساحة واحدة.", icon: BrainCircuit, tag: "تدريب وقياس" },
] as const;

const milestones = [
  {
    year: "قبل آلاف السنين",
    title: "البدايات العملية",
    subtitle: "من الحِرفة إلى الملاحظة",
    icon: FlaskConical,
    description: "تعلم الإنسان صهر المعادن وصناعة الزجاج والأصباغ ومعالجة المواد. لم تكن الكيمياء علمًا مستقلًا بعد، لكن التجربة والملاحظة كانتا تبنيان معرفة عملية بخصائص المواد وتغيراتها.",
    connection: "الفكرة الكيميائية اليوم: خواص المواد والتغيرات الفيزيائية والكيميائية.",
  },
  {
    year: "القرنان 8–10م",
    title: "التراث الكيميائي العربي",
    subtitle: "المختبر والتصنيف والتجريب",
    icon: ScrollText,
    description: "أسهم علماء من الحضارة الإسلامية، ومنهم الرازي، في وصف المواد والأدوات والعمليات المخبرية وتنظيم المعرفة بها. وترتبط بجابر بن حيان مجموعة واسعة من النصوص الكيميائية، لكن نسبة بعض هذه المؤلفات إليه محل نقاش تاريخي؛ لذلك لا ننسب إليه اكتشافًا محددًا بلا دليل.",
    connection: "الفكرة الكيميائية اليوم: أهمية التوثيق، وتصنيف المواد، وتكرار التجربة.",
  },
  {
    year: "1789م",
    title: "الكيمياء تصبح علمًا كميًا",
    subtitle: "أنطوان لافوازييه",
    icon: Scale,
    description: "دفع لافوازييه الكيمياء نحو القياس الدقيق واستخدام الميزان في دراسة التفاعلات. وأسهم عمله في ترسيخ قانون حفظ الكتلة وصياغة أسس مهمة للكيمياء الحديثة.",
    connection: "الفكرة الكيميائية اليوم: كتلة المتفاعلات تساوي كتلة النواتج في نظام مغلق.",
  },
  {
    year: "1869م",
    title: "ترتيب العناصر",
    subtitle: "ديميتري مندليف",
    icon: TableProperties,
    description: "نظّم مندليف العناصر المعروفة وفق أنماط خواصها وكتلها الذرية، وترك فراغات لعناصر لم تكن قد اكتُشفت بعد، وتنبأ ببعض خصائصها. ساعد ذلك في بناء الجدول الدوري بصورته العلمية المتطورة.",
    connection: "الفكرة الكيميائية اليوم: دورية خواص العناصر وعلاقة موقع العنصر بخصائصه.",
  },
  {
    year: "1898م",
    title: "أبحاث النشاط الإشعاعي",
    subtitle: "ماري وبيير كوري",
    icon: Microscope,
    description: "أعلن ماري وبيير كوري اكتشاف البولونيوم والراديوم بعد أبحاث مكثفة على خامات اليورانيوم. وأسهمت أبحاثهما في توسيع فهم العلماء للذرة والإشعاع.",
    connection: "الفكرة الكيميائية اليوم: النواة الذرية والنظائر والتحولات النووية.",
  },
] as const;

const challengeOptions = [
  "ترتيب العناصر حسب أسمائها",
  "استخدام القياس الدقيق للكتلة في دراسة التفاعلات",
  "الاعتماد على لون المادة وحده",
];

export function ExplorePage() {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [showChallengeAnswer, setShowChallengeAnswer] = useState(false);
  const active = milestones[activeMilestone];
  const ActiveIcon = active.icon;

  return (
    <>
      <PageHeader
        eyebrow="مساحة الأدوات التفاعلية"
        title="استكشف الكيمياء"
        subtitle="Explore Chemistry"
        description="أدوات تساعدك على التدريب والمراجعة، وتجربة قصيرة تربط تاريخ الكيمياء بالمفاهيم التي تتعلمها اليوم."
        icon={Atom}
      />

      <section className="container-page py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map(({ to, title, note, icon: Icon, tag }) => (
            <Link
              key={to}
              to={to as never}
              className="group flex min-h-40 flex-col rounded-xl border border-border bg-card p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:min-h-44 sm:rounded-2xl sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary sm:size-10 sm:rounded-xl">
                  <Icon className="size-5" />
                </span>
                <span className="rounded-full bg-secondary/70 px-2 py-1 text-[9px] font-semibold text-muted-foreground sm:text-[10px]">
                  {tag}
                </span>
              </div>
              <h2 className="mt-3 text-sm font-extrabold leading-6 sm:text-base">{title}</h2>
              <p className="mt-1 line-clamp-2 flex-1 text-[11px] leading-5 text-muted-foreground sm:text-xs sm:leading-6">
                {note}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-primary sm:text-xs">
                افتح الأداة <ArrowLeft className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-12 border-t border-border pt-9 md:mt-16 md:pt-12" aria-labelledby="chemistry-history-title">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
              <BookOpen className="size-6" />
            </span>
            <p className="mt-4 text-xs font-bold tracking-wide text-primary">رحلة عبر الزمن</p>
            <h2 id="chemistry-history-title" className="mt-2 text-2xl font-extrabold sm:text-3xl">
              حكاية الكيمياء
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              من تجارب الإنسان الأولى إلى فهم الذرة والجدول الدوري. اختر محطة من الخط الزمني واكتشف كيف تغيّر العلم، وما صلتها بما تدرسه الآن.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1" role="group" aria-label="محطات تاريخ الكيمياء">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const selected = activeMilestone === index;
                return (
                  <button
                    key={milestone.title}
                    type="button"
                    onClick={() => setActiveMilestone(index)}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-start transition-colors sm:p-4 ${selected ? "border-primary bg-secondary/70 shadow-sm" : "border-border bg-card hover:border-primary/40"}`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold text-primary">{milestone.year}</span>
                      <span className="mt-0.5 block text-sm font-extrabold">{milestone.title}</span>
                      <span className="block text-xs text-muted-foreground">{milestone.subtitle}</span>
                    </span>
                    <ArrowLeft className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                );
              })}
            </div>

            <article className="rounded-2xl border border-border bg-card p-5 shadow-sm md:p-7" aria-live="polite">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{active.year}</span>
                <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                  <ActiveIcon className="size-5" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold">{active.title}</h3>
              <p className="mt-1 text-sm font-semibold text-muted-foreground">{active.subtitle}</p>
              <p className="mt-4 text-sm leading-8 text-foreground">{active.description}</p>
              <div className="mt-5 rounded-xl border border-primary/15 bg-secondary/50 p-4">
                <p className="text-xs font-extrabold text-primary">اربط الماضي بما تتعلمه</p>
                <p className="mt-2 text-sm leading-7">{active.connection}</p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">المحطة {activeMilestone + 1} من {milestones.length}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMilestone((current) => Math.max(0, current - 1))}
                    disabled={activeMilestone === 0}
                    className="rounded-lg border border-border px-3 py-2 text-xs font-bold transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    السابقة
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMilestone((current) => Math.min(milestones.length - 1, current + 1))}
                    disabled={activeMilestone === milestones.length - 1}
                    className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    التالية
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-card p-5 md:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Lightbulb className="size-5" />
              </span>
              <div>
                <h3 className="font-extrabold">اختبر فهمك للتاريخ العلمي</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  ما الذي ساعد لافوازييه على جعل دراسة التفاعلات الكيميائية أكثر دقة؟
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {challengeOptions.map((option, index) => (
                <div
                  key={option}
                  className={`rounded-xl border p-3 text-sm leading-6 ${showChallengeAnswer && index === 1 ? "border-primary bg-secondary/60 font-bold" : "border-border bg-background"} `}
                >
                  <span className="me-2 font-extrabold text-primary">{["أ", "ب", "ج"][index]}.</span>
                  {option}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowChallengeAnswer((shown) => !shown)}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90"
              aria-expanded={showChallengeAnswer}
            >
              {showChallengeAnswer ? "إخفاء التفسير" : "اكشف الإجابة والتفسير"}
              <Lightbulb className="size-4" />
            </button>
            {showChallengeAnswer && (
              <p className="mt-3 rounded-xl bg-secondary/50 p-4 text-sm leading-7" role="status">
                الإجابة الصحيحة هي (ب). ساعد استخدام الميزان والقياس الكمي الدقيق على مقارنة كتل المواد قبل التفاعل وبعده، وهذا دعم ترسيخ قانون حفظ الكتلة.
              </p>
            )}
          </div>
          <p className="mt-5 text-center text-xs leading-6 text-muted-foreground">
            هذه المحطات مدخل مختصر وليست سردًا كاملًا لتاريخ الكيمياء. أُخذت في الاعتبار دقة نسبة الأعمال التاريخية، خصوصًا النصوص المنسوبة إلى جابر بن حيان.
          </p>
        </section>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          بعض الأدوات تحفظ تقدمك على هذا الجهاز فقط، دون إنشاء حساب أو إضافة قاعدة بيانات.
        </p>
      </section>
    </>
  );
}
