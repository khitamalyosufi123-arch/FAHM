import { lazy, Suspense } from "react";
import { BasicsModels } from "@/components/lab/BasicsModels";
import { PeriodicTablePage } from "@/components/sections/PeriodicTablePage";
import { ClientOnly } from "@tanstack/react-router";
import { Atom, Box, Info, Link2 } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Panel, SoonTag } from "@/components/common/Panel";
import { elementInfo, etheneAtoms, etheneBonds, type AtomElement } from "@/data/ethene";
import { getSection } from "@/data/sections";

const EtheneViewer = lazy(() => import("@/components/lab/EtheneViewer"));

function ViewerFallback() {
  return (
    <div className="placeholder-slot bg-lab-dots grid aspect-[4/3] place-items-center p-6 sm:aspect-video">
      <div className="text-center">
        <Box className="mx-auto size-8 animate-pulse text-primary" />
        <p className="mt-2 text-sm text-muted-foreground">جارٍ تحميل النموذج ثلاثي الأبعاد…</p>
      </div>
    </div>
  );
}

const infoFields = [
  { label: "اسم الجزيء", en: "Molecule", value: "Ethene (C₂H₄)", ltr: true },
  { label: "الصيغة الجزيئية", en: "Molecular formula", value: "C₂H₄", ltr: true },
  {
    label: "الشكل الهندسي",
    en: "Geometry",
    value: "مستوٍ (Planar) — الترتيب حول كل ذرة كربون مثلثي مستوٍ (Trigonal Planar)، وزوايا الروابط تقارب 120°",
    ltr: false,
  },
  {
    label: "الوصف",
    en: "Description",
    value: "الإيثين مركب هيدروكربوني غير مشبع، يتكون من ذرتي كربون وأربع ذرات هيدروجين، وترتبط ذرتا الكربون برابطة تساهمية مزدوجة.",
    ltr: false,
  },
] as const;

/** Element summary rows derived from the shared ethene data (no duplicated numbers). */
const atomSummary = (["C", "H"] as AtomElement[]).map((el) => ({
  element: el,
  info: elementInfo[el],
  count: etheneAtoms.filter((a) => a.element === el).length,
}));

const doubleBonds = etheneBonds.filter((b) => b.order === 2).length;
const singleBonds = etheneBonds.filter((b) => b.order === 1).length;

const bondSummary = [
  {
    formula: "C=C",
    title: "رابطة تساهمية مزدوجة",
    count: doubleBonds,
    note: "تربط ذرتي الكربون ببعضهما، وهي أقوى وأقصر من الرابطة الأحادية وتمنع دوران الذرتين حولها.",
    lines: 2,
  },
  {
    formula: "C–H",
    title: "رابطة تساهمية أحادية",
    count: singleBonds,
    note: "تربط كل ذرة كربون بذرتي هيدروجين، وتتشارك فيها الذرتان بزوج واحد من الإلكترونات.",
    lines: 1,
  },
] as const;

/** Interactive Lab: 3D ethene (C2H4) ball-and-stick viewer plus molecule info panels. */
export function LabPage() {
  const section = getSection("/lab");

  return (
    <>
      <PageHeader
        eyebrow="قسم تفاعلي"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <BasicsModels />
      <PeriodicTablePage embedded />

      <div className="container-page grid gap-6 pb-10 md:pb-14 xl:grid-cols-[1fr_22rem] xl:items-start">
        <section className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">نموذج جزيء الإيثين</h2>
              <p className="text-sm font-semibold text-primary/70" dir="ltr" lang="en">
                Ethene · C₂H₄ · 3D Model
              </p>
            </div>
            <SoonTag>Ball and Stick</SoonTag>
          </div>

          <div className="mt-4">
            <ClientOnly fallback={<ViewerFallback />}>
              <Suspense fallback={<ViewerFallback />}>
                <EtheneViewer />
              </Suspense>
            </ClientOnly>
          </div>
        </section>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
          <Panel icon={Info} title="معلومات الجزيء" subtitle="Molecule info" className="sm:col-span-2 xl:col-span-1">
            <dl className="grid gap-3">
              {infoFields.map((f) => (
                <div key={f.en} className="flex items-start justify-between gap-3 border-b border-border pb-2 last:border-0">
                  <dt className="shrink-0 text-sm font-semibold">
                    {f.label}
                    <span className="block text-xs font-normal text-muted-foreground" dir="ltr" lang="en">
                      {f.en}
                    </span>
                  </dt>
                  <dd className="text-end">
                    <span className="text-sm font-bold text-primary" dir={f.ltr ? "ltr" : undefined}>
                      {f.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel icon={Atom} title="الذرات" subtitle="Atoms">
            <ul className="grid gap-3">
              {atomSummary.map(({ element, info, count }) => (
                <li key={element} className="flex items-center gap-3 rounded-xl border border-border bg-mint p-3">
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full border border-border text-sm font-bold ${element === "H" ? "text-ink" : "text-primary-foreground"}`}
                    style={{ backgroundColor: info.color }}
                    dir="ltr"
                  >
                    {element}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">
                      {info.nameAr} <span dir="ltr" lang="en" className="text-xs font-semibold text-muted-foreground">({info.nameEn})</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      العدد الذري: <span dir="ltr" className="font-bold text-foreground">{info.atomicNumber}</span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-primary">
                    {count === 2 ? "ذرتان" : `${count} ذرات`}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              اضغط على أي ذرة في النموذج ثلاثي الأبعاد لعرض تفاصيلها في لوحة «معلومات الذرة المحددة».
            </p>
          </Panel>

          <Panel icon={Link2} title="الروابط" subtitle="Bonds">
            <ul className="grid gap-3">
              {bondSummary.map((b) => (
                <li key={b.formula} className="rounded-xl border border-border bg-surface p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-bold">
                      <span dir="ltr" className="font-bold text-primary">{b.formula}</span>
                      {b.title}
                    </p>
                    <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-bold text-primary">
                      {b.count === 1 ? "رابطة واحدة" : `${b.count} روابط`}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5" aria-hidden="true" dir="ltr">
                    <span className="size-2.5 rounded-full bg-ink" />
                    <span className="flex flex-col gap-0.5">
                      {Array.from({ length: b.lines }).map((_, i) => (
                        <span key={i} className="h-0.5 w-16 rounded-full bg-gold" />
                      ))}
                    </span>
                    <span className="size-2.5 rounded-full bg-ink" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{b.note}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
