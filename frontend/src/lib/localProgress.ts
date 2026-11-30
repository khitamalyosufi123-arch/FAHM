const STORAGE_KEY = "fahm-local-progress-v1";
const PROGRESS_EVENT = "fahm-progress-updated";

export function getCompletedLessonIds(): number[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is number => typeof id === "number" && Number.isFinite(id),
    );
  } catch {
    return [];
  }
}

export function isLessonCompleted(lessonId: number): boolean {
  return getCompletedLessonIds().includes(lessonId);
}

export function completeLessonLocally(lessonId: number): void {
  if (typeof window === "undefined") return;
  const ids = new Set(getCompletedLessonIds());
  ids.add(lessonId);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function clearLocalProgress(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export const LOCAL_PROGRESS_EVENT = PROGRESS_EVENT;
