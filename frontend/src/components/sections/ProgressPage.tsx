import { BookCheck, ChartNoAxesColumn, CircleGauge, Inbox, RotateCcw } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Panel } from "@/components/common/Panel";
import { getSection, sections } from "@/data/sections";

const NO_DATA = "لا توجد بيانات بعد";

function EmptyState({ text }: { text: string }) {
  return (
    <div className="placeholder-slot flex items-center gap-3 p-4 text-sm text-muted-foreground">
      <Inbox className="size-5 shrink-0 text-primary/60" />
      {text}
    </div>
  );
}

/** Learning Progress dashboard. Shows empty states only; no numbers until real learner data exists. */
export function ProgressPage() {
  const section = getSection("/progress");
  const tracked = sections.filter((s) => s.to !== "/progress");

  return (
    <>
      <PageHeader
        eyebrow="لوحة المتابعة"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <p className="rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm font-semibold">
          هذه اللوحة واجهة مبدئية. ستظهر الأرقام والنتائج الحقيقية بعد ربط المنصة ببيانات المتعلم.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Panel icon={CircleGauge} title="نسبة التقدم" subtitle="Overall progress" className="lg:col-span-1">
            <div className="grid place-items-center py-4">
              <div className="grid size-36 place-items-center rounded-full border-[10px] border-secondary">
                <span className="text-3xl font-extrabold text-muted-foreground" aria-label={NO_DATA}>
                  —
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{NO_DATA}</p>
            </div>
          </Panel>

          <Panel icon={BookCheck} title="الدروس المكتملة" subtitle="Completed lessons" className="lg:col-span-2">
            <EmptyState text="ستظهر هنا الدروس التي أكملها المتعلم." />
          </Panel>

          <Panel icon={ChartNoAxesColumn} title="نتائج الاختبارات" subtitle="Test results" className="lg:col-span-2">
            <EmptyState text="ستظهر هنا نتائج اختبارات تحديد المستوى والدروس والتحديات." />
          </Panel>

          <Panel icon={RotateCcw} title="موضوعات تحتاج إلى مراجعة" subtitle="Topics to review">
            <EmptyState text="ستظهر هنا الموضوعات المقترح مراجعتها." />
          </Panel>
        </div>

        <Panel title="التقدم حسب القسم" subtitle="Progress by section" className="mt-6">
          <ul className="grid gap-4 sm:grid-cols-2">
            {tracked.map(({ to, titleAr, icon: Icon }) => (
              <li key={to} className="rounded-xl border border-border p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm font-bold">
                    <Icon className="size-4 text-primary" />
                    {titleAr}
                  </span>
                  <span className="text-xs text-muted-foreground">{NO_DATA}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-secondary" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  );
}
