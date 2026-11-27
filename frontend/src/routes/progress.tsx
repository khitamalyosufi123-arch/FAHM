import { createFileRoute } from "@tanstack/react-router";

import { ProgressPage } from "@/components/sections/ProgressPage";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "مستوى التقدم | فَهْم FAHM" },
      { name: "description", content: "صفحة مستوى التقدم في منصة فهم — Learning Progress." },
      { property: "og:title", content: "مستوى التقدم | فَهْم FAHM" },
      { property: "og:description", content: "صفحة مستوى التقدم في منصة فهم — Learning Progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressPage,
});
