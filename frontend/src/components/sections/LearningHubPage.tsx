import { useState } from "react";
import { Award, ChartNoAxesCombined } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { ProgressPage } from "@/components/sections/ProgressPage";
import { AchievementsPage } from "@/components/sections/AchievementsPage";

type LearningTab = "progress" | "achievements";

export function LearningHubPage() {
  const [activeTab, setActiveTab] = useState<LearningTab>("progress");

  return (
    <>
      <PageHeader
        eyebrow="متابعة رحلتك التعليمية"
        title="تقدمي وإنجازاتي"
        subtitle="My Learning Journey"
        description="تابع الدروس التي أكملتها، ونسبة تقدمك، والأوسمة التي فتحتها خلال رحلتك في فَهْم."
        icon={Award}
        actions={<BackHomeLink />}
      />
      <section className="container-page pt-6 md:pt-8">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-secondary/50 p-1.5" role="tablist" aria-label="متابعة التعلم">
          <button
            type="button"
            role="tab"
            id="learning-progress-tab"
            aria-controls="learning-tabpanel"
            tabIndex={activeTab === "progress" ? 0 : -1}
            aria-selected={activeTab === "progress"}
            onClick={() => setActiveTab("progress")}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${activeTab === "progress" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <ChartNoAxesCombined className="size-4" />
            مستوى التقدم
          </button>
          <button
            type="button"
            role="tab"
            id="learning-achievements-tab"
            aria-controls="learning-tabpanel"
            tabIndex={activeTab === "achievements" ? 0 : -1}
            aria-selected={activeTab === "achievements"}
            onClick={() => setActiveTab("achievements")}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition ${activeTab === "achievements" ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Award className="size-4" />
            الأوسمة والإنجازات
          </button>
        </div>
        <div id="learning-tabpanel" role="tabpanel" aria-labelledby={activeTab === "progress" ? "learning-progress-tab" : "learning-achievements-tab"} className="mt-2">
          {activeTab === "progress" ? <ProgressPage embedded /> : <AchievementsPage embedded />}
        </div>
      </section>
    </>
  );
}
