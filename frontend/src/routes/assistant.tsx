
import { createFileRoute } from "@tanstack/react-router";

import { AssistantPage } from "@/components/sections/AssistantPage";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "المساعد الذكي | فَهْم FAHM" },
      {
        name: "description",
        content: "المساعد التعليمي الذكي لمنصة فَهْم",
      },
    ],
  }),
  component: AssistantPage,
});
