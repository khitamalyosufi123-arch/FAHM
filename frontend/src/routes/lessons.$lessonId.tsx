import { createFileRoute, notFound } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { PLACEHOLDER_LESSON_COUNT } from "@/data/sections";

export const Route = createFileRoute("/lessons/$lessonId")({
  loader: ({ params }) => {
    const lessonNumber = Number(params.lessonId);
    if (!Number.isInteger(lessonNumber) || lessonNumber < 1 || lessonNumber > PLACEHOLDER_LESSON_COUNT) {
      throw notFound();
    }
    return { lessonNumber };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `الدرس ${loaderData.lessonNumber} | فَهْم FAHM` },
          { name: "description", content: "قالب عرض الدروس في منصة فهم لتعليم الكيمياء." },
          { property: "og:title", content: `الدرس ${loaderData.lessonNumber} | فَهْم FAHM` },
          { property: "og:description", content: "قالب عرض الدروس في منصة فهم لتعليم الكيمياء." },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "غير متاح | فَهْم FAHM" }, { name: "robots", content: "noindex" }],
  }),
  component: LessonRoute,
});

function LessonRoute() {
  const { lessonNumber } = Route.useLoaderData();
  return <LessonTemplate key={lessonNumber} lessonNumber={lessonNumber} />;
}
