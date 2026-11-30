import { createFileRoute } from "@tanstack/react-router";
import { WhatIfElementPage } from "@/components/sections/WhatIfElementPage";
export const Route = createFileRoute("/what-if-element")({
 head: () => ({ meta: [{ title: "ماذا لو اختفى هذا العنصر؟ | فَهْم" }, { name: "description", content: "استكشف أهمية العناصر الكيميائية عبر سيناريو علمي افتراضي." }] }),
 component: WhatIfElementPage,
});
