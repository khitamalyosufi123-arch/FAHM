import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sections } from "@/data/sections";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(makeRouter().matchRoutes("/").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("has exactly the currently registered primary sections", () => {
    expect(sections.map((s) => s.to)).toEqual([
      "/basics",
      "/olympiad-topics",
      "/lab",
      "/tests",
      "/assistant",
      "/daily-challenge",
      "/periodic-table",
      "/progress",
      "/explore",
    ]);
  });

  it.each(sections.map((s) => s.to))("matches a real page for %s", (path) => {
    expect(makeRouter().matchRoutes(path).at(-1)?.routeId).toBe(path);
  });

  it("matches the lesson template route", () => {
    expect(makeRouter().matchRoutes("/lessons/1").at(-1)?.routeId).toBe("/lessons/$lessonId");
  });
});
