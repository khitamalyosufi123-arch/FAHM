import { createFileRoute } from "@tanstack/react-router";
import { PracticeHubPage } from "@/components/sections/PracticeHubPage";

export const Route = createFileRoute("/practice-hub")({
  head: () => ({ meta: [{ title: "التدريب والاختبارات | فَهْم" }] }),
  component: PracticeHubPage,
});
