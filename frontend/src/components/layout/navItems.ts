import { sections } from "@/data/sections";
const primaryPaths = ["/basics", "/olympiad-topics", "/assistant", "/progress", "/explore"] as const;
export const navItems = [
 { to: "/" as const, label: "الرئيسية" },
 ...sections.filter(s => (primaryPaths as readonly string[]).includes(s.to)).map(s => ({to:s.to,label:s.titleAr})),
];
