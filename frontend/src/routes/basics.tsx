import { createFileRoute } from "@tanstack/react-router";

import { SectionPage } from "@/components/sections/SectionPage";

export const Route = createFileRoute("/basics")({
  head: () => ({
    meta: [
      { title: "أساسيات الكيمياء | فَهْم FAHM" },
      { name: "description", content: "قسم أساسيات الكيمياء في منصة فهم — Chemistry Basics." },
      { property: "og:title", content: "أساسيات الكيمياء | فَهْم FAHM" },
      { property: "og:description", content: "قسم أساسيات الكيمياء في منصة فهم — Chemistry Basics." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <SectionPage path="/basics" />,
});
