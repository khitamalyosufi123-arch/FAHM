import { createFileRoute, notFound } from "@tanstack/react-router";

import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { apiFetch, ApiError } from "@/lib/api";

export type Lesson = {
  id: number;
  title: string;
  section: string;
  description: string | null;
  objectives: string[] | null;
  content: string | null;
  video_url: string | null;
  summary_url: string | null;
  sort_order: number;
  unit_id: number;
};

export const Route = createFileRoute("/lessons/$lessonId")({
  loader: async ({ params }) => {
    const lessonId = Number(params.lessonId);

    if (!Number.isInteger(lessonId) || lessonId <= 0) {
      throw notFound();
    }

    try {
      return await apiFetch<Lesson>(`/api/lessons/${lessonId}`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        throw notFound();
      }

      throw error;
    }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | فَهْم FAHM` },
          {
            name: "description",
            content: loaderData.description || "درس تعليمي في منصة فَهْم.",
          },
        ]
      : [{ title: "غير متاح | فَهْم FAHM" }],
  }),
  component: LessonRoute,
});

function LessonRoute() {
  const lesson = Route.useLoaderData();

  return <LessonTemplate lesson={lesson} />;
}