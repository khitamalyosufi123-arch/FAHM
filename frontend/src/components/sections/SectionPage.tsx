import { Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, LayoutGrid, ListChecks } from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { PlaceholderBlock } from "@/components/common/PlaceholderBlock";
import { Button } from "@/components/ui/button";
import { getSection, type SectionPath } from "@/data/sections";

/** Shared layout for the six section pages: header, organised content slots, lesson-template entry. */
export function SectionPage({ path }: { path: SectionPath }) {
  const section = getSection(path);

  return (
    <>
      <PageHeader
        eyebrow="قسم تعليمي"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="title-rule text-2xl font-bold">محتوى القسم</h2>
          <Button asChild variant="hero" size="touch">
            <Link to="/lessons/$lessonId" params={{ lessonId: "1" }}>
              استعرض قالب الدرس
              <ArrowLeft />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <PlaceholderBlock icon={LayoutGrid} title="الوحدات" note="ستُعرض وحدات هذا القسم هنا لاحقًا." />
          <PlaceholderBlock icon={FileText} title="الدروس" note="ستُعرض قائمة الدروس المعتمدة هنا لاحقًا." />
          <PlaceholderBlock icon={ListChecks} title="الأنشطة" note="ستُعرض الأنشطة المرتبطة بهذا القسم هنا لاحقًا." />
        </div>

        <PlaceholderBlock
          className="mt-5 min-h-48"
          title="مساحة المحتوى الرئيسية"
          note="مكان منظم لعرض المحتوى التفصيلي لهذا القسم عند اعتماده من الفريق."
        />
      </section>
    </>
  );
}
