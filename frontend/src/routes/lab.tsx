import { createFileRoute } from "@tanstack/react-router";

import { LabPage } from "@/components/sections/LabPage";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: "المختبر التفاعلي | فَهْم FAHM" },
      { name: "description", content: "المختبر التفاعلي في منصة فهم — Interactive Lab." },
      { property: "og:title", content: "المختبر التفاعلي | فَهْم FAHM" },
      { property: "og:description", content: "المختبر التفاعلي في منصة فهم — Interactive Lab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LabPage,
});
