import { createFileRoute } from "@tanstack/react-router";
import { PeriodicTablePage } from "@/components/sections/PeriodicTablePage";
export const Route = createFileRoute("/periodic-table")({
 head: () => ({ meta: [{ title: "الجدول الدوري التفاعلي | فَهْم" }, { name: "description", content: "استكشف العناصر الكيميائية الـ118." }] }),
 component: PeriodicTablePage,
});
