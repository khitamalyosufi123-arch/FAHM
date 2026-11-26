import { createFileRoute } from "@tanstack/react-router";

import { SectionPage } from "@/components/sections/SectionPage";

export const Route = createFileRoute("/olympiad-topics")({
  head: () => ({
    meta: [
      { title: "موضوعات الأولمبياد | فَهْم FAHM" },
      { name: "description", content: "قسم موضوعات أولمبياد الكيمياء في منصة فهم — Olympiad Topics." },
      { property: "og:title", content: "موضوعات الأولمبياد | فَهْم FAHM" },
      { property: "og:description", content: "قسم موضوعات أولمبياد الكيمياء في منصة فهم — Olympiad Topics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <SectionPage path="/olympiad-topics" />,
});
