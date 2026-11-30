import { createFileRoute } from "@tanstack/react-router";
import { DailyChallengePage } from "@/components/sections/DailyChallengePage";
export const Route = createFileRoute("/daily-challenge")({
  head: () => ({ meta: [{ title: "تحدي فَهْم اليومي | فَهْم" }, { name: "description", content: "سؤال كيميائي يومي بمستويات صعوبة مختلفة." }] }),
  component: DailyChallengePage,
});
