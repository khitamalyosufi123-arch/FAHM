import { createFileRoute } from "@tanstack/react-router";

import { TestsPage } from "@/components/sections/TestsPage";

export const Route = createFileRoute("/tests")({
  head: () => ({
    meta: [
      { title: "الاختبارات والتحديات | فَهْم FAHM" },
      { name: "description", content: "الاختبارات والتحديات في منصة فهم — Tests & Challenges." },
      { property: "og:title", content: "الاختبارات والتحديات | فَهْم FAHM" },
      { property: "og:description", content: "الاختبارات والتحديات في منصة فهم — Tests & Challenges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TestsPage,
});
