
import {
  CircleCheckBig,
  ClipboardList,
  Compass,
  FlaskRound,
  ListChecks,
  MessageSquareText,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { Panel, SoonTag } from "@/components/common/Panel";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";
import { getSection } from "@/data/sections";

type Quiz = {
  id: number;
  title: string;
  description: string | null;
  difficulty: string | null;
};
type QuizQuestion = {
  sort_order: number;
  questions: {
    id: number;
    lesson_id: number;
    question_text: string;
    options: string[];
    explanation: string;
    difficulty: string;
  };
};
type QuizHistoryItem = {
  id: number;
  quiz_id: number;
  score: number;
  correct_count: number;
  created_at: string;
};

type AnswerFeedback = {
  is_correct: boolean;
  explanation: string;
};

const testKinds = [
  {
    icon: Compass,
    title: "اختبار تحديد المستوى",
    en: "Placement Test",
    note: "يساعد على معرفة نقطة البداية المناسبة للمتعلم. سيُضاف لاحقًا.",
  },
  {
    icon: ClipboardList,
    title: "اختبارات الدروس",
    en: "Lesson Quizzes",
    note: "اختبارات قصيرة مرتبطة بكل درس.",
  },
  {
    icon: FlaskRound,
    title: "التحديات الكيميائية",
    en: "Chemistry Challenges",
    note: "مسائل وتحديات للاستعداد للأولمبياد. ستُضاف لاحقًا.",
  },
] as const;

const choiceLetters = ["أ", "ب", "ج", "د"] as const;

const API_BASE_URL =
  import.meta.env["VITE_API_BASE_URL"] || "http://localhost:3000";



export function TestsPage() {
  const section = getSection("/tests");

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [quizHistory, setQuizHistory] = useState<QuizHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState(false);

  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState(false);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [checkingAnswer, setCheckingAnswer] = useState(false);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [answerError, setAnswerError] = useState<string | null>(null);

  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

 const answerLock = useRef(false);
const resultSaved = useRef(false);

const [savingResult, setSavingResult] = useState(false);
const [saveError, setSaveError] = useState<string | null>(null);

  // جلب سجل محاولات المتعلم الحالي
  const fetchQuizHistory = useCallback(async () => {
    setHistoryLoading(true);

    try {
      const session = await ensureAnonymousSession();
      const response = await fetch(`${API_BASE_URL}/api/quizzes/history`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not fetch quiz history");
      }

      if (!Array.isArray(data)) {
        throw new Error("Invalid quiz history response");
      }

      setQuizHistory(data);
      setHistoryError(false);
    } catch (error) {
      console.error("Failed to load quiz history:", error);
      setHistoryError(true);
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadQuizzes() {
      try {
        const data = await apiFetch<Quiz[]>("/api/quizzes");

        if (active) {
          setQuizzes(data);
          setError(false);
        }
      } catch (err) {
        console.error("Failed to load quizzes:", err);

        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadQuizzes();

    return () => {
      active = false;
    };
  }, []);

  // تحميل سجل الاختبارات عند فتح الصفحة
  useEffect(() => {
    void fetchQuizHistory();
  }, [fetchQuizHistory]);

  // الانتقال التلقائي بعد عرض نتيجة الإجابة وشرحها
  useEffect(() => {
    if (!feedback) return;

    const timer = window.setTimeout(() => {
      if (currentIndex === questions.length - 1) {
        setFinished(true);
      } else {
        setCurrentIndex((index) => index + 1);
      }

      setSelectedAnswer(null);
      setFeedback(null);
      setAnswerError(null);

      answerLock.current = false; // إعادة فتح قفل الإجابة للسؤال التالي
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [feedback, currentIndex, questions.length]);

  // حفظ نتيجة الاختبار بعد الانتهاء
  useEffect(() => {
    if (!finished || !selectedQuiz || questions.length === 0) {
      return;
    }

    if (resultSaved.current) return;

    resultSaved.current = true;

    async function saveResult() {
      setSavingResult(true);
      setSaveError(null);

      try {
        const session = await ensureAnonymousSession();

        const response = await fetch(
          `${API_BASE_URL}/api/quizzes/save-result`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({
              quizId: selectedQuiz!.id,
              score: Math.round((score / questions.length) * 100),
              correctCount: score,
            }),
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Could not save quiz result");
        }

        console.log("Quiz result saved:", result);
        await fetchQuizHistory();
      } catch (error) {
        console.error("Failed to save quiz result:", error);
        setSaveError("تعذر حفظ النتيجة. تحقق من الاتصال وحاول مجددًا.");
      } finally {
        setSavingResult(false);
      }
    }

    saveResult();
  }, [finished, selectedQuiz, questions.length, score, fetchQuizHistory]);


  async function openQuiz(quiz: Quiz) {
    resultSaved.current = false;
setSavingResult(false);
setSaveError(null);
    setSelectedQuiz(quiz);
    setQuestions([]);
    setCurrentIndex(0);
    setQuestionsError(false);
    setQuestionsLoading(true);

    setSelectedAnswer(null);
    setFeedback(null);
    setAnswerError(null);
    setScore(0);
    setFinished(false);
    answerLock.current = false;

    try {
      const data = await apiFetch<QuizQuestion[]>(
        `/api/quizzes/${quiz.id}/questions`,
      );

      setQuestions(data);
    } catch (error) {
      console.error("Failed to load quiz questions:", error);
      setQuestionsError(true);
    } finally {
      setQuestionsLoading(false);
    }
  }

  async function chooseAnswer(answer: string) {
    const currentQuestion = questions[currentIndex]?.questions;

    if (
      !currentQuestion ||
      answerLock.current ||
      feedback ||
      finished
    ) {
      return;
    }

    answerLock.current = true;
    setSelectedAnswer(answer);
    setCheckingAnswer(true);
    setAnswerError(null);

    try {
      // استعادة جلسة الطالب المجهول أو إنشاؤها
      const session = await ensureAnonymousSession();

      // إرسال الإجابة إلى Backend للتصحيح
      const response = await fetch(
        `${API_BASE_URL}/api/quizzes/check-answer`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            questionId: currentQuestion.id,
            selectedAnswer: answer,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Could not check quiz answer",
        );
      }

      if (
        typeof result.is_correct !== "boolean" ||
        typeof result.explanation !== "string"
      ) {
        throw new Error("Invalid answer response");
      }

      if (result.is_correct) {
        setScore((previousScore) => previousScore + 1);
      }

      setFeedback({
        is_correct: result.is_correct,
        explanation: result.explanation,
      });
    } catch (error) {
      console.error("Failed to check answer:", error);

      setSelectedAnswer(null);
      setAnswerError(
        "تعذر تصحيح الإجابة. تحقق من الاتصال وحاول مرة أخرى.",
      );

      answerLock.current = false;
    } finally {
      setCheckingAnswer(false);
    }
  }

  function restartQuiz() {
    if (selectedQuiz) {
      openQuiz(selectedQuiz);
    }
  }

  const currentQuestion = questions[currentIndex]?.questions;

  return (
    <>
      <PageHeader
        eyebrow="قسم التقييم"
        title={section.titleAr}
        subtitle={section.titleEn}
        description={section.summary}
        icon={section.icon}
        actions={<BackHomeLink />}
      />

      <section className="container-page py-10 md:py-14">
        <h2 className="title-rule text-2xl font-bold">أنواع الاختبارات</h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testKinds.map(({ icon: Icon, title, en, note }) => (
            <article
              key={en}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card md:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-brand">
                  <Icon className="size-6" />
                </span>

                {en !== "Lesson Quizzes" && <SoonTag />}
              </div>

              <h3 className="mt-4 text-lg font-bold">{title}</h3>

              <p
                className="text-xs font-semibold text-primary/70"
                dir="ltr"
                lang="en"
              >
                {en}
              </p>

              <p className="mt-3 flex-1 text-sm text-muted-foreground">
                {note}
              </p>

              {en === "Lesson Quizzes" ? (
                <div className="mt-5 space-y-3">
                  {loading ? (
                    <p className="text-sm text-muted-foreground">
                      جارٍ تحميل الاختبارات...
                    </p>
                  ) : error ? (
                    <p className="text-sm text-destructive">
                      تعذر تحميل الاختبارات. تحقق من اتصال الخادم.
                    </p>
                  ) : quizzes.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                      لا توجد اختبارات منشورة حاليًا.
                    </p>
                  ) : (
                    quizzes.map((quiz) => (
                      <div
                        key={quiz.id}
                        className="rounded-xl border border-border bg-surface p-4"
                      >
                        <h4 className="font-bold">{quiz.title}</h4>

                        {quiz.description && (
                          <p className="mt-2 text-sm text-muted-foreground">
                            {quiz.description}
                          </p>
                        )}

                        {quiz.difficulty && (
                          <p className="mt-2 text-xs font-semibold text-primary">
                            المستوى: {quiz.difficulty}
                          </p>
                        )}

                        <Button
                          type="button"
                          variant="soft"
                          size="touch"
                          onClick={() => openQuiz(quiz)}
                          disabled={questionsLoading || checkingAnswer}
                          className="mt-4 w-full"
                        >
                          عرض الأسئلة
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <Button
                  type="button"
                  variant="soft"
                  size="touch"
                  disabled
                  className="mt-5 w-full"
                >
                  ابدأ الاختبار
                </Button>
              )}
            </article>
          ))}
        </div>

        <h2 className="title-rule mt-14 text-2xl font-bold">
          مساحة الاختبار
        </h2>

        <p className="mt-4 text-sm text-muted-foreground">
          اختر اختبارًا، ثم أجب عن الأسئلة ليتم تصحيحها تلقائيًا.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
          <Panel
            icon={MessageSquareText}
            title={selectedQuiz ? selectedQuiz.title : "السؤال"}
            subtitle="Question"
          >
            {questionsLoading ? (
              <p className="placeholder-slot p-5 text-sm text-muted-foreground">
                جارٍ تحميل الأسئلة...
              </p>
            ) : questionsError ? (
              <p className="placeholder-slot p-5 text-sm text-destructive">
                تعذر تحميل أسئلة الاختبار. حاول مرة أخرى.
              </p>
            ) : finished ? (
              <div className="space-y-4 text-center">
                <CircleCheckBig className="mx-auto size-12 text-primary" />
                <h3 className="text-xl font-bold">انتهى الاختبار!</h3>
                <p className="text-muted-foreground">
                  أجبت عن {questions.length} أسئلة.
                </p>
                <p className="text-2xl font-bold text-primary">
                  نتيجتك: {score} / {questions.length}
                </p>
                {savingResult && (
  <p className="text-sm text-muted-foreground">
    جارٍ حفظ نتيجتك...
  </p>
)}

{!savingResult && !saveError && resultSaved.current && (
  <p className="text-sm text-green-600">
    تم حفظ نتيجتك بنجاح.
  </p>
)}

{saveError && (
  <p className="text-sm text-destructive">
    {saveError}
  </p>
)}
                <Button
                  type="button"
                  variant="hero"
                  size="touch"
                  onClick={restartQuiz}
                  className="w-full"
                >
                  إعادة الاختبار
                </Button>
              </div>
            ) : currentQuestion ? (
              <>
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="font-bold text-primary">
                    السؤال {currentIndex + 1} من {questions.length}
                  </span>
                  <span className="text-muted-foreground">
                    {currentQuestion.difficulty}
                  </span>
                </div>

                <div className="placeholder-slot p-5 text-sm font-semibold text-ink">
                  {currentQuestion.question_text}
                </div>

                <p className="mt-5 flex items-center gap-2 text-sm font-bold">
                  <ListChecks className="size-4 text-primary" />
                  الاختيارات
                  <span
                    className="text-xs font-semibold text-primary/70"
                    dir="ltr"
                    lang="en"
                  >
                    Choices
                  </span>
                </p>

                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((option, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        disabled={checkingAnswer || feedback !== null}
                        onClick={() => chooseAnswer(option)}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-start text-sm transition-colors disabled:cursor-not-allowed ${
                          selectedAnswer === option
                            ? "border-primary bg-primary/10"
                            : "border-dashed border-primary/25 bg-surface hover:border-primary hover:bg-primary/5"
                        }`}
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary font-bold text-primary">
                          {choiceLetters[index] ?? index + 1}
                        </span>
                        <span>{option}</span>
                      </button>
                    </li>
                  ))}
                </ul>

                {checkingAnswer && (
                  <p className="mt-4 text-sm text-muted-foreground">
                    جارٍ تصحيح إجابتك...
                  </p>
                )}

                {answerError && (
                  <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                    {answerError}
                  </p>
                )}

                {feedback && (
                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      feedback.is_correct
                        ? "border-green-500/30 bg-green-500/5"
                        : "border-destructive/30 bg-destructive/5"
                    }`}
                  >
                    <p className="font-bold">
                      {feedback.is_correct
                        ? "إجابة صحيحة!"
                        : "إجابة غير صحيحة"}
                    </p>

                    <p className="mt-2 text-sm leading-7">
                      {feedback.explanation}
                    </p>

                    <p className="mt-3 text-xs text-muted-foreground">
                      الانتقال إلى السؤال التالي...
                    </p>
                  </div>
                )}
              </>
            ) : selectedQuiz ? (
              <p className="placeholder-slot p-5 text-sm text-muted-foreground">
                لا توجد أسئلة في هذا الاختبار حاليًا.
              </p>
            ) : (
              <div className="placeholder-slot p-5 text-sm text-muted-foreground">
                اختر اختبارًا من قائمة اختبارات الدروس لعرض أسئلته هنا.
              </div>
            )}
          </Panel>

          <Panel icon={CircleCheckBig} title="النتيجة" subtitle="Result">
            <div className="placeholder-slot grid min-h-40 place-items-center p-5 text-center">
              {finished ? (
                <div>
                  <p className="text-sm text-muted-foreground">
                    النتيجة النهائية
                  </p>
                  <p className="mt-2 text-3xl font-bold text-primary">
                    {score} / {questions.length}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    الإجابات الصحيحة
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-3xl font-bold text-primary">
                    {score}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    الإجابات الصحيحة حتى الآن
                  </p>
                  {selectedQuiz && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      السؤال {Math.min(currentIndex + 1, questions.length)} من{" "}
                      {questions.length}
                    </p>
                  )}
                </div>
              )}
            </div>
          </Panel>
        </div>

        <h2 className="title-rule mt-14 text-2xl font-bold">
          سجل اختباراتي
        </h2>
        <p className="mt-4 text-sm text-muted-foreground">
          يمكنك مراجعة نتائج محاولاتك السابقة.
        </p>

        <div className="mt-6 space-y-4">
          {historyLoading ? (
            <p className="text-sm text-muted-foreground">
              جارٍ تحميل سجل الاختبارات...
            </p>
          ) : historyError ? (
            <p className="text-sm text-destructive">
              تعذر تحميل سجل الاختبارات. تحقق من اتصال الخادم وحاول تحديث الصفحة.
            </p>
          ) : quizHistory.length === 0 ? (
            <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
              لم تسجل أي نتائج اختبارات حتى الآن.
            </p>
          ) : (
            quizHistory.map((item) => {
              const quiz = quizzes.find((currentQuiz) => currentQuiz.id === item.quiz_id);

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-border bg-card p-4 shadow-card"
                >
                  <h3 className="font-bold">
                    {quiz?.title || `اختبار رقم ${item.quiz_id}`}
                  </h3>

                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <p>
                      الدرجة: <strong>{item.score}%</strong>
                    </p>
                    <p>
                      الإجابات الصحيحة: <strong>{item.correct_count}</strong>
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-muted-foreground">
                    تاريخ المحاولة: {new Date(item.created_at).toLocaleString("ar-YE")}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
