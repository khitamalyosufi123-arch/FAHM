import { useState } from "react";
import { BrainCircuit, ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { ProblemArenaPage } from "@/components/sections/ProblemArenaPage";
import { TestsPage } from "@/components/sections/TestsPage";

type PracticeTab = "problems" | "tests";

export function PracticeHubPage() {
  const [activeTab, setActiveTab] = useState<PracticeTab>("problems");

  return (
    <>
      <PageHeader
        eyebrow="مساحة التدريب والتقييم"
        title="التدريب والاختبارات"
        subtitle="Practice & Tests"
        description="تدرّب على المسائل الكيميائية، أو انتقل إلى اختبارات الدروس لقياس فهمك."
        icon={BrainCircuit}
        actions={<BackHomeLink />}
      />
      <section className="container-page pt-6 md:pt-8">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-secondary/50 p-1.5" role="tablist" aria-label="أقسام التدريب">
          <button
            type="button"
            role="tab"
            id="practice-problems-tab"
            aria-controls="practice-tabpanel"
            tabIndex={activeTab === "problems" ? 0 : -1}
            aria-selected={activeTab === "problems"}
            onClick={() => setActiveTab("problems")}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${activeTab === "problems" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <BrainCircuit className="size-4" />
            ساحة حل المسائل
          </button>
          <button
            type="button"
            role="tab"
            id="practice-tests-tab"
            aria-controls="practice-tabpanel"
            tabIndex={activeTab === "tests" ? 0 : -1}
            aria-selected={activeTab === "tests"}
            onClick={() => setActiveTab("tests")}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${activeTab === "tests" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <ClipboardCheck className="size-4" />
            اختبارات الدروس
          </button>
        </div>
        <div id="practice-tabpanel" role="tabpanel" aria-labelledby={activeTab === "problems" ? "practice-problems-tab" : "practice-tests-tab"} className="mt-2">
          {activeTab === "problems" ? <ProblemArenaPage embedded /> : <TestsPage embedded />}
        </div>
      </section>
    </>
  );
}
