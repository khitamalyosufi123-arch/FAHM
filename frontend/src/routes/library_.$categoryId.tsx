import { createFileRoute, notFound } from "@tanstack/react-router";

import { LibraryCategoryPage } from "@/components/sections/LibraryCategoryPage";
import { getLibraryCategory } from "@/data/library";

export const Route = createFileRoute("/library_/$categoryId")({
  loader: ({ params }) => {
    const category = getLibraryCategory(params.categoryId);
    if (!category) throw notFound();
    return { categoryId: category.id };
  },
  head: ({ loaderData }) => {
    const category = loaderData ? getLibraryCategory(loaderData.categoryId) : undefined;
    if (!category) return { meta: [{ title: "غير متاح | فَهْم FAHM" }, { name: "robots", content: "noindex" }] };
    const title = `${category.titleAr} | مكتبة الأولمبياد | فَهْم FAHM`;
    const description = `${category.titleAr} في مكتبة فهم للمراجع العلمية في الكيمياء: ${category.purpose}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: LibraryCategoryRoute,
});

function LibraryCategoryRoute() {
  const { categoryId } = Route.useLoaderData();
  const category = getLibraryCategory(categoryId)!;
  return <LibraryCategoryPage key={category.id} category={category} />;
}
