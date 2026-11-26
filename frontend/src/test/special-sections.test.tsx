import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { LabPage } from "@/components/sections/LabPage";
import { ProgressPage } from "@/components/sections/ProgressPage";
import { TestsPage } from "@/components/sections/TestsPage";
import { routeTree } from "@/routeTree.gen";

const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

describe("Lab, tests and progress pages", () => {
  it.each([
    ["/lab", LabPage],
    ["/tests", TestsPage],
    ["/progress", ProgressPage],
  ] as const)("%s uses its own page, not the shared lesson-style section page", (path, Comp) => {
    const match = makeRouter().matchRoutes(path).at(-1);
    const route = makeRouter().routesById[match!.routeId as keyof ReturnType<typeof makeRouter>["routesById"]];
    expect(route.options.component).toBe(Comp);
  });
});
