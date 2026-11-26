import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";

import { MoleculeArt } from "@/components/decor/MoleculeArt";
import { SectionCard } from "@/components/sections/SectionCard";
import { Button } from "@/components/ui/button";
import { sections } from "@/data/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "فَهْم | FAHM — منصة تعليم الكيمياء والأولمبياد" },
      {
        name: "description",
        content: "فَهْم منصة تعليمية متخصصة في تعليم الكيمياء والاستعداد لأولمبيادات الكيمياء.",
      },
      { property: "og:title", content: "فَهْم | FAHM — منصة تعليم الكيمياء والأولمبياد" },
      {
        property: "og:description",
        content: "فَهْم منصة تعليمية متخصصة في تعليم الكيمياء والاستعداد لأولمبيادات الكيمياء.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="container-page grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-bold text-ink">
              <Sparkles className="size-3.5 text-gold" />
              الكيمياء وأولمبياداتها في مكان واحد
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              أهلًا بك في <span className="text-primary">فَهْم</span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl">حيث تُفهم الكيمياء</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              منصة تعليمية متخصصة تساعدك على بناء فهم عميق للكيمياء، والاستعداد بثقة لأولمبيادات
              الكيمياء خطوة بخطوة.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/basics">
                  ابدأ التعلم
                  <ArrowLeft />
                </Link>
              </Button>
              <Button asChild variant="soft" size="xl">
                <a href="#sections">استكشف الأقسام</a>
              </Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <MoleculeArt />
          </div>
        </div>
      </section>

      <section id="sections" className="relative scroll-mt-20 bg-lab-dots py-14 md:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="title-rule-center text-3xl font-extrabold">الأقسام التعليمية</h2>
            <p className="mt-4 text-muted-foreground">
              ستة أقسام مترابطة تأخذك من الأساسيات حتى مستوى الأولمبياد.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, i) => (
              <li key={section.to}>
                <SectionCard section={section} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
