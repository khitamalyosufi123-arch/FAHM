import { createFileRoute } from "@tanstack/react-router";

import { WhatIfElementPage } from "@/components/sections/WhatIfElementPage";

export const Route = createFileRoute("/what-if")({
  head: () => ({
    meta: [
      { title: "ماذا لو اختفى هذا العنصر؟ | فَهْم FAHM" },
      {
        name: "description",
        content: "اكتشف أثر اختفاء العناصر الكيميائية من عالمنا عبر تجربة تفكير علمي تفاعلية.",
      },
    ],
  }),
  component: WhatIfElementPage,
});
