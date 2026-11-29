
import { useState } from "react";
import {
  Atom,
  Lightbulb,
  Search,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";

const stages = [
  {
    number: 1,
    title: "المفاجأة",
    description: "تخيّل عالمًا اختفى منه العنصر",
    icon: Lightbulb,
  },
  {
    number: 2,
    title: "البحث",
    description: "اكتشف الأسباب والنتائج",
    icon: Search,
  },
  {
    number: 3,
    title: "الحلول",
    description: "فكّر في البدائل والحلول",
    icon: FlaskConical,
  },
];

export function WhatIfPage() {
  const [stage, setStage] = useState(0);
  const [answer, setAnswer] = useState("");
  const [element] = useState("الحديد (Fe)");

  const stageContent = [
    {
      heading: "ماذا لو اختفى الحديد من العالم؟",
      description:
        "تخيّل أن جميع ذرات الحديد اختفت فجأة من الأرض. كيف ستتغير حياتنا؟ ماذا سيحدث للصناعة وللكائنات الحية؟",
      question: "ما أول شيء تتوقع أن يتأثر باختفاء الحديد؟",
    },
    {
      heading: "لنبحث عن الأسباب",
      description:
        "الحديد يدخل في صناعة المباني والآلات ووسائل النقل، كما يؤدي دورًا مهمًا في جسم الإنسان.",
      question: "لماذا تعتقد أن اختفاء الحديد سيؤثر في هذه المجالات؟",
    },
    {
      heading: "حان وقت التفكير في الحلول",
      description:
        "بعد أن تعرفت على بعض آثار اختفاء الحديد، حاول التفكير في البدائل الممكنة. هل يمكن الاستغناء عنه تمامًا؟",
      question: "ما البدائل التي تقترحها لتعويض بعض استخدامات الحديد؟",
    },
  ];

  const current = stageContent[stage];

  return (
    <>
      <PageHeader
        eyebrow="تجربة التفكير العلمي"
        title="ماذا لو اختفى هذا العنصر؟"
        subtitle="What If This Element Disappeared?"
        description="رحلة علمية تكتشف فيها أثر اختفاء العناصر الكيميائية من عالمنا."
        icon={Atom}
        actions={<BackHomeLink />}
      />

      <main className="container-page py-10 md:py-14">
        <section className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary">
                <Atom className="size-7" />
              </span>
              <div>
                <p className="text-sm text-muted-foreground">العنصر المختار</p>
                <h2 className="text-xl font-bold">{element}</h2>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2">
              {stages.map((item, index) => {
                const Icon = item.icon;
                const active = stage === index;
                const completed = stage > index;

                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => {
                      setStage(index);
                      setAnswer("");
                    }}
                    className={`rounded-xl border p-3 text-center transition-colors ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : completed
                          ? "border-primary/30 bg-secondary"
                          : "border-border bg-background"
                    }`}
                  >
                    <Icon className="mx-auto size-5" />
                    <span className="mt-2 block text-sm font-bold">
                      {item.title}
                    </span>
                    <span className="mt-1 hidden text-xs text-muted-foreground sm:block">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl bg-secondary/40 p-5 md:p-7">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="size-5" />
                <span className="text-sm font-bold">
                  المرحلة {stage + 1} من 3
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold">
                {current.heading}
              </h2>

              <p className="mt-4 leading-8 text-muted-foreground">
                {current.description}
              </p>

              <div className="mt-6 rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="size-5 text-primary" />
                  <span className="font-bold">سؤال للتفكير</span>
                </div>
                <p className="mt-3 leading-7">{current.question}</p>
              </div>

              <label
                htmlFor="student-answer"
                className="mt-6 block font-semibold"
              >
                ما رأيك؟
              </label>

              <textarea
                id="student-answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="اكتب فكرتك هنا..."
                rows={4}
                className="mt-3 w-full rounded-xl border border-border bg-card p-4 outline-none focus:border-primary"
              />

              <div className="mt-5 flex flex-wrap justify-between gap-3">
                <Button
                  variant="outline"
                  disabled={stage === 0}
                  onClick={() => {
                    setStage((value) => value - 1);
                    setAnswer("");
                  }}
                >
                  <ArrowRight className="ml-2 size-4" />
                  المرحلة السابقة
                </Button>

                <Button
                  disabled={stage === 2}
                  onClick={() => {
                    setStage((value) => value + 1);
                    setAnswer("");
                  }}
                >
                  المرحلة التالية
                  <ArrowLeft className="mr-2 size-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
