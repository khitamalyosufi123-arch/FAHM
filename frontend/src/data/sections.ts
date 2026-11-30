import { Atom, ClipboardCheck, FlaskConical, Trophy, Bot, ChartNoAxesCombined, CalendarDays, Compass, type LucideIcon } from "lucide-react";
export type SectionPath = "/basics" | "/olympiad-topics" | "/lab" | "/tests" | "/assistant" | "/progress" | "/daily-challenge" | "/periodic-table" | "/explore";
export interface Section { to: SectionPath; titleAr: string; titleEn: string; summary: string; icon: LucideIcon; }
export const sections: readonly Section[] = [
 {to:"/basics",titleAr:"أساسيات الكيمياء",titleEn:"Chemistry Basics",summary:"ابدأ ببناء فهمك للمفاهيم الكيميائية الأساسية.",icon:Atom},
 {to:"/olympiad-topics",titleAr:"موضوعات الأولمبياد",titleEn:"Olympiad Topics",summary:"تدرّج في موضوعات الكيمياء والاستعداد للأولمبياد.",icon:Trophy},
 {to:"/lab",titleAr:"المختبر التفاعلي",titleEn:"Interactive Lab",summary:"استكشف النماذج والتجارب الكيميائية التفاعلية.",icon:FlaskConical},
 {to:"/tests",titleAr:"الاختبارات والتحديات",titleEn:"Tests & Challenges",summary:"اختبر فهمك من خلال أسئلة واختبارات الدروس.",icon:ClipboardCheck},
 {to:"/assistant",titleAr:"المساعد الذكي",titleEn:"AI Assistant",summary:"اسأل عن مفاهيم الكيمياء واحصل على شرح تفاعلي.",icon:Bot},
 {to:"/daily-challenge",titleAr:"تحدي فَهْم اليومي",titleEn:"Daily Challenge",summary:"سؤال كيميائي يومي بمستويات مختلفة.",icon:CalendarDays},
 {to:"/periodic-table",titleAr:"الجدول الدوري التفاعلي",titleEn:"Interactive Periodic Table",summary:"ابحث عن العناصر واكتشف خصائصها الأساسية.",icon:Atom},
 {to:"/progress",titleAr:"مستوى التقدم",titleEn:"Learning Progress",summary:"تابع الدروس التي أكملتها ونسبة إنجازك.",icon:ChartNoAxesCombined},
 {to:"/explore",titleAr:"استكشف الكيمياء",titleEn:"Explore Chemistry",summary:"كل الأدوات والأنشطة التفاعلية في مكان واحد.",icon:Compass},
] as const;
export function getSection(to: SectionPath): Section { const found=sections.find(s=>s.to===to); if(!found) throw new Error(`Unknown section: ${to}`); return found; }
export const PLACEHOLDER_LESSON_COUNT = 3;
