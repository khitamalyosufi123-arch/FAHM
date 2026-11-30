import { isLessonCompleted } from "@/lib/localProgress";

const STORAGE_KEY = "fahm-lesson-journeys-v1";
const EVENT = "fahm-lesson-journey-updated";

export type LessonJourneyState = {
  lessonId: number;
  lessonTitle: string;
  lessonCompleted: boolean;
  activitiesCompleted: boolean;
  quizCompleted: boolean;
  quizId: number | null;
  quizIndex: number;
  quizScore: number;
  quizTotal: number;
  activityAnswers: Record<number, number>;
  badgeAwardedAt: string | null;
};

const emptyState = (lessonId: number, lessonTitle: string): LessonJourneyState => ({
  lessonId,
  lessonTitle,
  lessonCompleted: false,
  activitiesCompleted: false,
  quizCompleted: false,
  quizId: null,
  quizIndex: 0,
  quizScore: 0,
  quizTotal: 0,
  activityAnswers: {},
  badgeAwardedAt: null,
});

function readAll(): Record<string, LessonJourneyState> {
  if (typeof window === "undefined") return {};
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value as Record<string, LessonJourneyState>
      : {};
  } catch {
    return {};
  }
}

function writeAll(value: Record<string, LessonJourneyState>) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
}

export function getLessonJourney(lessonId: number, lessonTitle: string): LessonJourneyState {
  const saved = readAll()[String(lessonId)];
  const state = saved ? { ...emptyState(lessonId, lessonTitle), ...saved, lessonTitle } : emptyState(lessonId, lessonTitle);
  if (!state.lessonCompleted && isLessonCompleted(lessonId)) {
    state.lessonCompleted = true;
  }
  return state;
}

export function updateLessonJourney(
  lessonId: number,
  lessonTitle: string,
  updates: Partial<LessonJourneyState>,
): LessonJourneyState {
  const all = readAll();
  const current = all[String(lessonId)]
    ? { ...emptyState(lessonId, lessonTitle), ...all[String(lessonId)], lessonTitle }
    : emptyState(lessonId, lessonTitle);
  const next = { ...current, ...updates, lessonId, lessonTitle };
  all[String(lessonId)] = next;
  writeAll(all);
  return next;
}

export function awardLessonJourneyBadge(lessonId: number, lessonTitle: string): LessonJourneyState {
  const current = getLessonJourney(lessonId, lessonTitle);
  if (!current.lessonCompleted || !current.activitiesCompleted || !current.quizCompleted) return current;
  if (current.badgeAwardedAt) return current;
  return updateLessonJourney(lessonId, lessonTitle, { badgeAwardedAt: new Date().toISOString() });
}

export function getAllLessonJourneys(): LessonJourneyState[] {
  return Object.values(readAll()).filter((item) => item && typeof item.lessonId === "number");
}

export const LESSON_JOURNEY_EVENT = EVENT;
