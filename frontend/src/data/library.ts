import { BookMarked, Database, FileArchive, Newspaper, type LucideIcon } from "lucide-react";

/**
 * Olympiad Library data: a digital reference library for chemistry only.
 * The four categories are fixed. Resources start empty on purpose — only real,
 * approved references are added later (never sample or invented entries).
 *
 * `LibraryResource` is shaped like a future database row (one table keyed by
 * `categoryId`), so moving resources to a database later only swaps where the
 * array comes from.
 */

export type LibraryCategoryId = "books" | "past-olympiads" | "articles" | "databases";

export interface LibraryCategory {
  id: LibraryCategoryId;
  titleAr: string;
  titleEn: string;
  /** What this category collects (interface wording, not scientific content). */
  purpose: string;
  icon: LucideIcon;
  /** Resource kinds this category accepts, shown as the resource "type". */
  resourceTypes: readonly string[];
  emptyNote: string;
}

export const libraryCategories: readonly LibraryCategory[] = [
  {
    id: "books",
    titleAr: "الكتب والمراجع العلمية",
    titleEn: "Books & References",
    purpose: "كتب ومراجع كيميائية موثوقة يرجع إليها الطالب.",
    icon: BookMarked,
    resourceTypes: ["كتاب", "مرجع"],
    emptyNote: "لم تُضف كتب أو مراجع بعد. ستظهر هنا عند اعتمادها.",
  },
  {
    id: "past-olympiads",
    titleAr: "أرشيف الأولمبيادات السابقة",
    titleEn: "Past Olympiads Archive",
    purpose: "أوراق مسابقات أولمبياد الكيمياء السابقة كما نشرتها جهاتها الرسمية.",
    icon: FileArchive,
    resourceTypes: ["أوراق مسابقة", "حلول رسمية"],
    emptyNote: "لم تُضف أوراق مسابقات سابقة بعد. ستظهر هنا مع روابطها الرسمية.",
  },
  {
    id: "articles",
    titleAr: "المقالات والأبحاث العلمية",
    titleEn: "Articles & Research Papers",
    purpose: "مقالات وأبحاث منشورة في مجلات ومصادر علمية معروفة.",
    icon: Newspaper,
    resourceTypes: ["مقالة علمية", "بحث علمي"],
    emptyNote: "لم تُضف مقالات أو أبحاث بعد. ستظهر هنا عند اعتمادها.",
  },
  {
    id: "databases",
    titleAr: "قواعد البيانات العلمية",
    titleEn: "Scientific Databases",
    purpose: "روابط لقواعد بيانات علمية في الكيمياء يستخدمها الطالب في البحث.",
    icon: Database,
    resourceTypes: ["قاعدة بيانات"],
    emptyNote: "لم تُضف قواعد بيانات بعد. ستظهر هنا مع روابطها عند اعتمادها.",
  },
];

export interface LibraryResource {
  id: string;
  categoryId: LibraryCategoryId;
  title: string;
  /** One of the category's resourceTypes. */
  type: string;
  /** Publisher, author, journal or organisation the resource comes from. */
  source: string;
  /** Short description. */
  description: string;
  /** Link to the resource (file or website), when available. */
  url?: string;
}

/**
 * Real library resources. Intentionally empty until approved references are supplied —
 * do not add sample or placeholder entries here.
 */
export const libraryResources: readonly LibraryResource[] = [];

export function getLibraryCategory(id: string): LibraryCategory | undefined {
  return libraryCategories.find((c) => c.id === id);
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    // strip Arabic diacritics and tatweel so "فَهْم" matches "فهم"
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

/** Matches title, type, source and description against the search text, optionally within one category. */
export function filterResources(
  resources: readonly LibraryResource[],
  { query, category = "all" }: { query: string; category?: LibraryCategoryId | "all" },
): LibraryResource[] {
  const q = normalize(query);
  return resources.filter((r) => {
    if (category !== "all" && r.categoryId !== category) return false;
    if (!q) return true;
    return normalize([r.title, r.type, r.source, r.description].join(" ")).includes(q);
  });
}

export function countResources(category: LibraryCategoryId): number {
  return libraryResources.filter((r) => r.categoryId === category).length;
}
