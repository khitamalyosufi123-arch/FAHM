import {
  Atom,
  ClipboardCheck,
  FlaskConical,
  Trophy,
  Bot,
  ChartNoAxesCombined,
  CalendarDays,
  Atom,
  type LucideIcon,
} from "lucide-react";

/** Paths of the learning sections. */
export type SectionPath =
  | "/basics"
  | "/olympiad-topics"
  | "/lab"
  | "/tests"
  | "/assistant"
  | "/progress"
  | "/daily-challenge"
  | "/periodic-table";

export interface Section {
  to: SectionPath;
  titleAr: string;
  titleEn: string;
  summary: string;
  icon: LucideIcon;
}

export const sections: readonly Section[] = [
  {
    to: "/basics",
    titleAr: "أساسيات الكيمياء",
    titleEn: "Chemistry Basics",
    summary: "مساحة مخصصة لدروس الأساسيات التي ستُضاف لاحقًا بإشراف الفريق العلمي.",
    icon: Atom,
  },
  {
    to: "/olympiad-topics",
    titleAr: "موضوعات الأولمبياد",
    titleEn: "Olympiad Topics",
    summary: "مساحة مخصصة لموضوعات الاستعداد للأولمبياد وفق المنهج المعتمد لاحقًا.",
    icon: Trophy,
  },
  {
    to: "/lab",
    titleAr: "المختبر التفاعلي",
    titleEn: "Interactive Lab",
    summary: "مساحة مخصصة للتجارب والأنشطة التفاعلية التي ستُطوَّر في مرحلة قادمة.",
    icon: FlaskConical,
  },
  {
    to: "/tests",
    titleAr: "الاختبارات والتحديات",
    titleEn: "Tests & Challenges",
    summary: "مساحة مخصصة للاختبارات القصيرة والتحديات التي ستُضاف لاحقًا.",
    icon: ClipboardCheck,
  },
  {
    to: "/assistant",
    titleAr: "المساعد الذكي",
    titleEn: "AI Assistant",
    summary: "مساحة تعليمية لطرح الأسئلة واستكشاف مفاهيم الكيمياء بطريقة مبسطة.",
    icon: Bot,
  },
  {
    to: "/daily-challenge",
    titleAr: "تحدي فَهْم اليومي",
    titleEn: "Daily Challenge",
    summary: "سؤال كيميائي يومي بمستويات صعوبة مختلفة مع تفسير فوري للإجابة.",
    icon: CalendarDays,
  },
  {
    to: "/periodic-table",
    titleAr: "الجدول الدوري التفاعلي",
    titleEn: "Interactive Periodic Table",
    summary: "استكشف العناصر الكيميائية وابحث عنها واعرف خصائصها الأساسية.",
    icon: Atom,
  },
  {
    to: "/progress",
    titleAr: "مستوى التقدم",
    titleEn: "Learning Progress",
    summary: "تابع الدروس التي أكملتها ونسبة إنجازك في رحلتك التعليمية.",
    icon: ChartNoAxesCombined,
  },
] as const;

export function getSection(to: SectionPath): Section {
  const found = sections.find((s) => s.to === to);
  if (!found) throw new Error(`Unknown section: ${to}`);
  return found;
}

/** Number of placeholder lessons available in the lesson template until real content arrives. */
export const PLACEHOLDER_LESSON_COUNT = 3;
