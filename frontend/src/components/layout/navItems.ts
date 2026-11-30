import { sections } from "@/data/sections";

export const navItems = [
  { to: "/" as const, label: "الرئيسية" },
  ...sections.map((s) => ({ to: s.to, label: s.titleAr })),
  { to: "/progress" as const, label: "مستوى التقدم" },
];
