import { CircleCheckBig, ClipboardList, Compass, FlaskRound, ListChecks, MessageSquareText } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Panel, SoonTag } from "@/components/common/Panel";
import { Button } from "@/components/ui/button";
import { getSection } from "@/data/sections";

const testKinds = [
  {
    icon: Compass,
    title: "اختبار تحديد المستوى",
    en: "Placement Test",
    note: "يساعد على معرفة نقطة البداية المناسبة للمتعلم. سيُضاف لاحقًا.",
  },
  {
    icon: ClipboardList,
    title: "اختبارات الدروس",
    en: "Lesson Quizzes",
    note: "اختبارات قصيرة مرتبطة بكل درس. ستُضاف مع المحتوى المعتمد.",
  },
  {
    icon: FlaskRound,
    title: "التحديات الكيميائية",
    en: "Chemistry Challenges",
    note: "مسائل وتحديات للاستعداد للأولمبياد. ستُضاف لاحقًا.",
  },
] as const;

const choiceLetters = ["أ", "ب", "ج", "د"] as const;

/** Tests & Challenges: three test-type cards plus an empty question/choices/result area. Interface only. */
export function TestsPage() {
  const section = getSection("/tests");

  return (
    <>
      <PageHeader
        eyebrow="قسم التقييم"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <h2 className="title-rule text-2xl font-bold">أنواع الاختبارات</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testKinds.map(({ icon: Icon, title, en, note }) => (
            <article key={en} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card md:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-brand">
                  <Icon className="size-6" />
                </span>
                <SoonTag />
              </div>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="text-xs font-semibold text-primary/70" dir="ltr" lang="en">
                {en}
              </p>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{note}</p>
              <Button type="button" variant="soft" size="touch" disabled className="mt-5 w-full">
                ابدأ الاختبار
              </Button>
            </article>
          ))}
        </div>

        <h2 className="title-rule mt-14 text-2xl font-bold">مساحة الاختبار</h2>
        <p className="mt-4 text-sm text-muted-foreground">
          هذا شكل مبدئي لطريقة عرض الأسئلة، ولا يحتوي على أسئلة حقيقية بعد.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
          <Panel icon={MessageSquareText} title="السؤال" subtitle="Question">
            <div className="placeholder-slot p-5 text-sm text-muted-foreground">
              مكان مخصص لنص السؤال عند إضافة الأسئلة المعتمدة.
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm font-bold">
              <ListChecks className="size-4 text-primary" />
              الاختيارات
              <span className="text-xs font-semibold text-primary/70" dir="ltr" lang="en">
                Choices
              </span>
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {choiceLetters.map((l) => (
                <li
                  key={l}
                  className="flex items-center gap-3 rounded-xl border border-dashed border-primary/25 bg-surface p-3 text-sm text-muted-foreground"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary font-bold text-primary">
                    {l}
                  </span>
                  مكان مخصص للاختيار
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button type="button" variant="soft" size="touch" disabled>
                السؤال السابق
              </Button>
              <Button type="button" variant="hero" size="touch" disabled>
                تأكيد الإجابة
              </Button>
            </div>
          </Panel>

          <Panel icon={CircleCheckBig} title="النتيجة" subtitle="Result">
            <div className="placeholder-slot grid min-h-40 place-items-center p-5 text-center text-sm text-muted-foreground">
              ستظهر هنا نتيجة الاختبار بعد الإجابة عن الأسئلة.
            </div>
          </Panel>
        </div>
      </section>
    </>
  );
}
