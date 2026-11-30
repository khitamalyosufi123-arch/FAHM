import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { Button } from "@/components/ui/button";
import { recordLocalCorrectAnswer } from "@/lib/localAchievements";

type Level = "سهل" | "متوسط" | "متقدم";
type Question = { topic: string; prompt: string; options: string[]; answer: number; explanation: string; expectedText?: string[] };
const bank: Record<Level, Question[]> = {
  "سهل": [
    { topic: "بنية الذرة", prompt: "أي جسيم ذري يحمل شحنة سالبة؟", options: ["البروتون", "النيوترون", "الإلكترون", "النواة"], answer: 2, explanation: "الإلكترون جسيم سالب الشحنة يوجد حول نواة الذرة." },
    { topic: "الجدول الدوري", prompt: "ما العدد الذري لعنصر الكربون؟", options: ["4", "6", "8", "12"], answer: 1, explanation: "العدد الذري للكربون هو 6، أي أن نواته تحتوي على 6 بروتونات." },
    { topic: "الروابط", prompt: "ما نوع الرابطة التي تنتج غالبًا عن مشاركة الذرات بالإلكترونات؟", options: ["أيونية", "تساهمية", "فلزية", "هيدروجينية"], answer: 1, explanation: "تتكون الرابطة التساهمية عندما تتشارك الذرات زوجًا أو أكثر من الإلكترونات." },
    { topic: "الهيدروكربونات", prompt: "ما العنصران اللذان تتكون منهما الهيدروكربونات؟", options: ["الكربون والهيدروجين", "الكربون والأكسجين", "الهيدروجين والنيتروجين", "الأكسجين والكبريت"], answer: 0, explanation: "الهيدروكربونات مركبات عضوية تتكون من الكربون والهيدروجين فقط." },
    { topic: "بنية الذرة", prompt: "أين تتركز معظم كتلة الذرة؟", options: ["في الإلكترونات", "في النواة", "في مستويات الطاقة", "في الفراغ بين الجسيمات"], answer: 1, explanation: "تتركز كتلة الذرة في النواة لاحتوائها على البروتونات والنيوترونات." },
    { topic: "الجدول الدوري", prompt: "إلى أي مجموعة ينتمي النيون؟", options: ["الفلزات القلوية", "الهالوجينات", "الغازات النبيلة", "الفلزات الانتقالية"], answer: 2, explanation: "النيون من الغازات النبيلة في المجموعة 18." },
    { topic: "التفكير العلمي", prompt: "اكتب كلمتين تشرحان كيف نتحقق من حفظ الكتلة في تفاعل كيميائي داخل نظام مغلق.", options: [], answer: -1, expectedText: ["الكتلة", "ميزان"], explanation: "نقيس كتلة النظام قبل التفاعل وبعده باستخدام الميزان، مع التأكد من بقاء النظام مغلقًا. اكتب في إجابتك فكرتي قياس الكتلة والميزان." },
    { topic: "الهيدروكربونات", prompt: "ما الصيغة الجزيئية للميثان؟", options: ["CH₄", "C₂H₆", "C₂H₄", "C₃H₈"], answer: 0, explanation: "يتكون الميثان من ذرة كربون واحدة وأربع ذرات هيدروجين." }
  ],
  "متوسط": [
    { topic: "الهيدروكربونات", prompt: "ما الصيغة العامة للألكانات المفتوحة السلسلة؟", options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙHₙ"], answer: 1, explanation: "الألكانات هيدروكربونات مشبعة، وصيغتها العامة CₙH₂ₙ₊₂ للسلاسل المفتوحة." },
    { topic: "الجدول الدوري", prompt: "ما الذي يحدث عادةً لنصف القطر الذري عند الانتقال من اليسار إلى اليمين عبر الدورة؟", options: ["يزداد", "يقل", "لا يتغير", "يتضاعف"], answer: 1, explanation: "يزداد الشحن النووي الفعال عبر الدورة، فينجذب الغلاف الإلكتروني بقوة أكبر ويقل نصف القطر غالبًا." },
    { topic: "الروابط", prompt: "أي الجزيئات الآتية يحتوي على رابطة مزدوجة بين ذرتي الكربون؟", options: ["الإيثان", "الميثان", "الإيثين", "البروبان"], answer: 2, explanation: "الإيثين C₂H₄ يحتوي على رابطة تساهمية مزدوجة بين ذرتي الكربون." },
    { topic: "بنية الذرة", prompt: "ذرة متعادلة عددها الذري 11. كم إلكترونًا فيها؟", options: ["10", "11", "12", "22"], answer: 1, explanation: "في الذرة المتعادلة يساوي عدد الإلكترونات عدد البروتونات، أي العدد الذري." },
    { topic: "الهيدروكربونات", prompt: "أي وصف يميز الألكينات؟", options: ["تحتوي رابطة ثلاثية", "تحتوي رابطة مزدوجة واحدة على الأقل", "لا تحتوي روابط بين الكربون", "تتكون من الكربون فقط"], answer: 1, explanation: "الألكينات الهيدروكربونات غير المشبعة التي تحتوي على رابطة كربون-كربون مزدوجة واحدة على الأقل." },
    { topic: "الجدول الدوري", prompt: "أي العنصرين أكبر في نصف القطر الذري: الصوديوم أم الكلور؟", options: ["الصوديوم", "الكلور", "متساويان", "لا يمكن المقارنة"], answer: 0, explanation: "يقع العنصران في الدورة الثالثة، ويقل نصف القطر عادةً من اليسار إلى اليمين؛ لذا الصوديوم أكبر." },
    { topic: "الروابط", prompt: "ما عدد إلكترونات التكافؤ لعنصر من المجموعة 17؟", options: ["1", "2", "7", "8"], answer: 2, explanation: "عناصر المجموعة 17 (الهالوجينات) لها سبعة إلكترونات تكافؤ." },
    { topic: "ربط المفاهيم", prompt: "اكتب سببين يفسران لماذا يقل نصف القطر الذري غالبًا عبر الدورة من اليسار إلى اليمين.", options: [], answer: -1, expectedText: ["الشحنة النووية", "الإلكترونات"], explanation: "تزداد الشحنة النووية الفعالة عبر الدورة، بينما تضاف الإلكترونات إلى مستوى الطاقة نفسه؛ فيزداد جذب النواة للإلكترونات ويقل نصف القطر." }
  ],
  "متقدم": [
    { topic: "الهيدروكربونات", prompt: "ما عدد روابط سيغما وروابط باي في جزيء الإيثين C₂H₄؟", options: ["4 سيغما و1 باي", "5 سيغما و1 باي", "6 سيغما و0 باي", "5 سيغما و2 باي"], answer: 1, explanation: "رابطة C=C تتكون من سيغما واحدة وباي واحدة، وروابط C-H الأربع كلها سيغما؛ المجموع 5 سيغما و1 باي." },
    { topic: "الجدول الدوري", prompt: "أي الترتيبات الآتية صحيح تنازليًا في نصف القطر لأيونات متساوية الإلكترونات: O²⁻ وF⁻ وNa⁺؟", options: ["Na⁺ > F⁻ > O²⁻", "O²⁻ > F⁻ > Na⁺", "F⁻ > O²⁻ > Na⁺", "O²⁻ > Na⁺ > F⁻"], answer: 1, explanation: "الأيونات الثلاثة تمتلك 10 إلكترونات. يقل نصف القطر بزيادة الشحنة النووية؛ لذلك O²⁻ أكبر ثم F⁻ ثم Na⁺." },
    { topic: "الهيدروكربونات", prompt: "أي المركبات التالية يُعد ألكاينًا؟", options: ["C₂H₆", "C₃H₆", "C₄H₆", "C₅H₁₂"], answer: 2, explanation: "الصيغة العامة للألكاينات المفتوحة ذات رابطة ثلاثية واحدة هي CₙH₂ₙ₋₂؛ وعند n=4 تكون C₄H₆." },
    { topic: "بنية الذرة", prompt: "ما أكبر عدد من الإلكترونات يمكن أن يستوعبه المستوى الرئيسي الثالث؟", options: ["8", "18", "32", "50"], answer: 1, explanation: "السعة القصوى للمستوى الرئيسي تُحسب بالعلاقة 2n². عند n=3 تكون 2×3²=18 إلكترونًا." },
    { topic: "الجدول الدوري", prompt: "أي خاصية تزداد عمومًا عند الانتقال من اليسار إلى اليمين عبر الدورة؟", options: ["نصف القطر الذري", "الصفة الفلزية", "طاقة التأين الأولى", "عدد مستويات الطاقة"], answer: 2, explanation: "تزداد طاقة التأين الأولى عمومًا عبر الدورة بسبب زيادة الشحنة النووية الفعالة وصغر نصف القطر، مع وجود استثناءات دورية." },
    { topic: "الروابط", prompt: "ما التهجين المتوقع لذرة الكربون في الإيثاين HC≡CH؟", options: ["sp", "sp²", "sp³", "dsp²"], answer: 0, explanation: "لكل ذرة كربون منطقتا كثافة إلكترونية حولها، لذا يكون التهجين sp والهندسة خطية." },
    { topic: "الهيدروكربونات", prompt: "كم عدد ذرات الهيدروجين في ألكان مفتوح يحتوي على 6 ذرات كربون؟", options: ["12", "14", "16", "18"], answer: 1, explanation: "نطبق الصيغة CₙH₂ₙ₊₂؛ عند n=6 يكون عدد الهيدروجين 2×6+2=14." },
    { topic: "التحليل والاستنتاج", prompt: "فسّر باختصار لماذا لا يسمح وجود رابطة باي في الألكين بالدوران الحر حول الرابطة المزدوجة.", options: [], answer: -1, expectedText: ["رابطة باي", "الدوران"], explanation: "تتكون الرابطة المزدوجة من رابطة سيغما ورابطة باي. تتطلب رابطة باي تداخلًا جانبيًا مستمرًا بين المدارات، والدوران يضعف هذا التداخل؛ لذلك لا يحدث دوران حر." }
  ]
};
const levels: Level[] = ["سهل", "متوسط", "متقدم"];
function dayIndex() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
}
export function DailyChallengePage() {
  const [level, setLevel] = useState<Level>("متوسط");
  const [answer, setAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [writtenAnswer, setWrittenAnswer] = useState("");
  const question = useMemo(() => bank[level][dayIndex() % bank[level].length], [level]);
  const isCorrect = question.expectedText ? question.expectedText.every(term => writtenAnswer.trim().toLowerCase().includes(term.toLowerCase())) : answer === question.answer;
  const reset = (next: Level) => { setLevel(next); setAnswer(null); setWrittenAnswer(""); setChecked(false); };
  return <>
    <PageHeader eyebrow="تحدٍّ يتجدد كل يوم" title="تحدي فَهْم اليومي" subtitle="Daily Chemistry Challenge" description="اختبر فهمك بسؤال يومي في الكيمياء، واختر المستوى الذي يناسبك ثم اقرأ تفسير الإجابة." icon={CalendarDays} actions={<BackHomeLink />} />
    <section className="container-page py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm text-muted-foreground">تحدي اليوم</p><p className="text-xl font-extrabold">{new Date().toLocaleDateString("ar-YE", { weekday: "long", day: "numeric", month: "long" })}</p></div>
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary"><Sparkles className="size-4" /> سؤال جديد كل يوم</span>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="اختيار مستوى الصعوبة">
        {levels.map(item => <button key={item} onClick={() => reset(item)} className={level === item ? "rounded-full bg-primary px-5 py-2 font-bold text-primary-foreground" : "rounded-full border border-border bg-card px-5 py-2 font-semibold"}>{item}</button>)}
      </div>
      <article className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-card md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-bold text-primary">{question.topic}</span><span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold">{level}</span></div>
        <h2 className="mt-5 text-xl font-extrabold leading-relaxed">{question.prompt}</h2>
        {question.expectedText ? <div className="mt-6"><label htmlFor="daily-written-answer" className="mb-2 block text-sm font-bold">اكتب إجابتك العلمية</label><textarea id="daily-written-answer" value={writtenAnswer} onChange={e=>setWrittenAnswer(e.target.value.slice(0,500))} disabled={checked} rows={3} maxLength={500} placeholder="اكتب تفسيرك باختصار..." className="w-full rounded-xl border border-border bg-background p-4 text-sm leading-7 outline-none focus:border-primary disabled:opacity-70"/></div> : <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {question.options.map((option, index) => <button key={option} disabled={checked} onClick={() => setAnswer(index)} className={`rounded-xl border p-4 text-start font-semibold transition-colors ${answer === index ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/50"} ${checked && index === question.answer ? "border-green-600 bg-green-500/10" : ""}`}>
            <span className="me-2 text-primary">{["أ", "ب", "ج", "د"][index]}.</span>{option}
          </button>)}
        </div>}
        {!checked ? <Button className="mt-6 w-full sm:w-auto" disabled={question.expectedText ? !writtenAnswer.trim() : answer === null} onClick={() => { setChecked(true); if (isCorrect) recordLocalCorrectAnswer("daily"); }}>تحقق من إجابتي</Button> : <div className="mt-6 rounded-xl border border-border bg-secondary/50 p-5">
          <p className="flex items-center gap-2 font-extrabold">{isCorrect ? <CheckCircle2 className="size-5 text-green-600" /> : <span className="text-destructive">✦</span>}{isCorrect ? "إجابة صحيحة، أحسنت!" : "إجابتك تحتاج إلى مراجعة"}</p>
          <p className="mt-2 text-sm leading-7">{question.explanation}</p>
          <Button variant="outline" className="mt-4" onClick={() => { setAnswer(null); setWrittenAnswer(""); setChecked(false); }}><RotateCcw className="size-4" /> إعادة المحاولة</Button>
        </div>}
      </article>
      <p className="mt-4 text-xs text-muted-foreground">يتغير السؤال تلقائيًا حسب تاريخ اليوم. لا تُرسل إجاباتك إلى خادم ولا تُحفظ في قاعدة بيانات.</p>
    </section>
  </>;
}
