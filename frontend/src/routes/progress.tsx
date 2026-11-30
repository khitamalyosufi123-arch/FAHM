import { createFileRoute } from "@tanstack/react-router";

import { ProgressPage } from "@/components/sections/ProgressPage";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "مستوى التقدم | فَهْم FAHM" },
      { name: "description", content: "تابع الدروس التي أكملتها في منصة فَهْم." },
    ],
  }),
  component: ProgressPage,
});
