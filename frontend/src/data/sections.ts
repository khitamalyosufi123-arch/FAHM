import {
  Atom,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  TrendingUp,
  Trophy,
  type LucideIcon,
} from "lucide-react";

/** Paths of the six learning sections. Each one has a matching file in src/routes. */
export type SectionPath =
  | "/basics"
  | "/olympiad-topics"
  | "/lab"
  | "/library"
  | "/tests"
  | "/progress";

export interface Section {
  to: SectionPath;
  titleAr: string;
  titleEn: string;
  /** Short purpose line shown on cards and page headers (placeholder wording, not scientific content). */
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
    to: "/library",
    titleAr: "مكتبة الأولمبياد",
    titleEn: "Olympiad Library",
    summary: "مساحة مخصصة للمراجع والمسائل السابقة والملفات التعليمية.",
    icon: BookOpen,
  },
  {
    to: "/tests",
    titleAr: "الاختبارات والتحديات",
    titleEn: "Tests & Challenges",
    summary: "مساحة مخصصة للاختبارات القصيرة والتحديات التي ستُضاف لاحقًا.",
    icon: ClipboardCheck,
  },
  {
    to: "/progress",
    titleAr: "مستوى التقدم",
    titleEn: "Learning Progress",
    summary: "مساحة مخصصة لعرض تقدم المتعلم عند ربط المنصة بالبيانات لاحقًا.",
    icon: TrendingUp,
  },
] as const;

export function getSection(to: SectionPath): Section {
  const found = sections.find((s) => s.to === to);
  if (!found) throw new Error(`Unknown section: ${to}`);
  return found;
}

/** Number of placeholder lessons available in the lesson template until real content arrives. */
export const PLACEHOLDER_LESSON_COUNT = 3;
