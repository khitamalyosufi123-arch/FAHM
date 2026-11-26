import { createFileRoute } from "@tanstack/react-router";

import { LibraryPage } from "@/components/sections/LibraryPage";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "مكتبة الأولمبياد | فَهْم FAHM" },
      {
        name: "description",
        content: "مكتبة فهم للمراجع العلمية في الكيمياء: الكتب والمراجع، وأرشيف الأولمبيادات السابقة، والمقالات والأبحاث، وقواعد البيانات العلمية.",
      },
      { property: "og:title", content: "مكتبة الأولمبياد | فَهْم FAHM" },
      {
        property: "og:description",
        content: "مكتبة فهم للمراجع العلمية في الكيمياء: الكتب والمراجع، وأرشيف الأولمبيادات السابقة، والمقالات والأبحاث، وقواعد البيانات العلمية.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryPage,
});
