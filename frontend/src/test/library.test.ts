import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { filterResources, libraryCategories, libraryResources, type LibraryResource } from "@/data/library";
import { routeTree } from "@/routeTree.gen";

const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("Olympiad library", () => {
  it("has exactly the four reference sections", () => {
    expect(libraryCategories.map((c) => c.titleAr)).toEqual([
      "الكتب والمراجع العلمية",
      "أرشيف الأولمبيادات السابقة",
      "المقالات والأبحاث العلمية",
      "قواعد البيانات العلمية",
    ]);
  });

  it("ships no sample or invented resources", () => {
    expect(libraryResources).toHaveLength(0);
  });

  it.each(libraryCategories.map((c) => c.id))("opens its own page for /library/%s", (id) => {
    expect(makeRouter().matchRoutes(`/library/${id}`).at(-1)?.routeId).toBe("/library_/$categoryId");
  });

  it("search matches title or source, and can be limited to one section", () => {
    const items: LibraryResource[] = [
      { id: "a", categoryId: "books", title: "Alpha", type: "كتاب", source: "Publisher X", description: "" },
      { id: "b", categoryId: "databases", title: "Beta", type: "قاعدة بيانات", source: "Org Y", description: "" },
    ];
    expect(filterResources(items, { query: "publisher x" }).map((r) => r.id)).toEqual(["a"]);
    expect(filterResources(items, { query: "", category: "databases" }).map((r) => r.id)).toEqual(["b"]);
    expect(filterResources(items, { query: "alpha", category: "databases" })).toEqual([]);
  });
});
