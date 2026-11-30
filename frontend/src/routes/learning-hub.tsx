import { createFileRoute } from "@tanstack/react-router";
import { LearningHubPage } from "@/components/sections/LearningHubPage";

export const Route = createFileRoute("/learning-hub")({
  head: () => ({ meta: [{ title: "تقدمي وإنجازاتي | فَهْم" }] }),
  component: LearningHubPage,
});
