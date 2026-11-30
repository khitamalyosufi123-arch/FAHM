import { createFileRoute } from "@tanstack/react-router";
import { LearningStartPage } from "@/components/sections/LearningStartPage";
export const Route = createFileRoute("/learning-start")({
  head: () => ({ meta: [{ title: "اختبار تحديد المستوى | فَهْم" }] }),
  component: LearningStartPage,
});
