import { useMemo, useState } from "react";
import { BrainCircuit, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { recordLocalCorrectAnswer } from "@/lib/localAchievements";

type Level="سهل"|"متوسط"|"متقدم";
type Q={topic:string;q:string;opts:string[];a:number;why:string};
const bank:Record<Level,Q[]> = {
 "سهل":[
 {topic:"بنية الذرة",q:"ذرة متعادلة عددها الذري 8. كم إلكترونًا فيها؟",opts:["6","8","10","16"],a:1,why:"الذرة المتعادلة لها عدد إلكترونات يساوي عددها الذري، أي 8 إلكترونات."},
 {topic:"الهيدروكربونات",q:"ما الصيغة الصحيحة للميثان؟",opts:["CH₄","C₂H₄","C₂H₆","C₃H₈"],a:0,why:"الميثان أبسط الألكانات، ويتكون من ذرة كربون وأربع ذرات هيدروجين."},
 {topic:"الجدول الدوري",q:"أي العناصر الآتية غاز نبيل؟",opts:["الصوديوم","الكلور","الأرجون","الكالسيوم"],a:2,why:"الأرجون يقع في المجموعة 18، وهي مجموعة الغازات النبيلة."},
 {topic:"الروابط",q:"كم زوجًا إلكترونيًا تشترك به الذرتان في الرابطة التساهمية الأحادية؟",opts:["زوج واحد","زوجان","ثلاثة أزواج","أربعة أزواج"],a:0,why:"الرابطة التساهمية الأحادية تنتج من مشاركة زوج إلكتروني واحد."}
 ],
 "متوسط":[
 {topic:"الهيدروكربونات",q:"ما الصيغة الجزيئية لألكان مفتوح يحتوي على 4 ذرات كربون؟",opts:["C₄H₆","C₄H₈","C₄H₁₀","C₄H₁₂"],a:2,why:"نستخدم CₙH₂ₙ₊₂؛ عند n=4 تصبح الصيغة C₄H₁₀."},
 {topic:"الجدول الدوري",q:"أي العنصرين أكبر نصف قطرًا ذريًا في الدورة الثالثة: المغنيسيوم أم الكبريت؟",opts:["المغنيسيوم","الكبريت","متساويان","لا يمكن تحديد ذلك"],a:0,why:"يقل نصف القطر الذري عمومًا عبر الدورة من اليسار إلى اليمين، لذا المغنيسيوم أكبر."},
 {topic:"الروابط",q:"كم رابطة سيغما توجد في جزيء الإيثين C₂H₄؟",opts:["3","4","5","6"],a:2,why:"هناك أربع روابط C-H سيغما ورابطة C-C سيغما واحدة ضمن الرابطة المزدوجة؛ المجموع خمس."},
 {topic:"بنية الذرة",q:"أيون موجب شحنته +2 يحتوي على 10 إلكترونات. ما العدد الذري للعنصر؟",opts:["8","10","12","14"],a:2,why:"الشحنة +2 تعني أن الذرة فقدت إلكترونين؛ إذن الذرة المتعادلة كانت تملك 12 إلكترونًا، وعددها الذري 12."}
 ],
 "متقدم":[
 {topic:"الجدول الدوري",q:"رتّب الأيونات O²⁻ وF⁻ وNa⁺ تنازليًا حسب نصف القطر.",opts:["Na⁺ ثم F⁻ ثم O²⁻","O²⁻ ثم F⁻ ثم Na⁺","F⁻ ثم Na⁺ ثم O²⁻","O²⁻ ثم Na⁺ ثم F⁻"],a:1,why:"الأيونات متساوية الإلكترونات (10 إلكترونات). كلما زادت الشحنة النووية صغر نصف القطر؛ لذا O²⁻ أكبر وNa⁺ أصغر."},
 {topic:"الهيدروكربونات",q:"كم رابطة باي توجد في جزيء الإيثاين HC≡CH؟",opts:["صفر","واحدة","اثنتان","ثلاث"],a:2,why:"الرابطة الثلاثية تتكون من رابطة سيغما واحدة ورابطتي باي."},
 {topic:"بنية الذرة",q:"ما أقصى عدد إلكترونات يستوعبه المستوى الرئيسي الرابع؟",opts:["8","18","32","50"],a:2,why:"السعة القصوى تساوي 2n²؛ وعند n=4 تكون 2×16=32 إلكترونًا."},
 {topic:"الهيدروكربونات",q:"عينة من ألكين مفتوح تحتوي على 5 ذرات كربون. ما عدد ذرات الهيدروجين؟",opts:["8","10","12","14"],a:1,why:"الصيغة العامة للألكينات المفتوحة ذات رابطة مزدوجة واحدة CₙH₂ₙ؛ عند n=5 تكون C₅H₁₀."}
 ]
};
const levels:Level[]=["سهل","متوسط","متقدم"];
export function ProblemArenaPage({ embedded = false }: { embedded?: boolean } = {}){
 const [level,setLevel]=useState<Level>("متوسط");const [index,setIndex]=useState(0);const [answer,setAnswer]=useState<number|null>(null);const [revealed,setRevealed]=useState(false);const [score,setScore]=useState(0);
 const question=useMemo(()=>bank[level][index%bank[level].length],[level,index]);
 const chooseLevel=(v:Level)=>{setLevel(v);setIndex(0);setAnswer(null);setRevealed(false);setScore(0)};
 const check=()=>{if(answer===null||revealed)return;setRevealed(true);if(answer===question.a){setScore(s=>s+1);recordLocalCorrectAnswer("problem");}};
 const next=()=>{setIndex(i=>(i+1)%bank[level].length);setAnswer(null);setRevealed(false)};
 return <>
 {!embedded && <PageHeader eyebrow="تدريب على التفكير والتحليل" title="ساحة حل المسائل" subtitle="Problem Solving Arena" description="حل مسائل كيميائية متدرجة، ثم قارن إجابتك بالحل المفسر لتفهم طريقة التفكير." icon={BrainCircuit}/>} 
 <section className={embedded ? "container-page py-4 md:py-6" : "container-page py-8 md:py-12"}>
  <div className="flex flex-wrap gap-2">{levels.map(l=><button key={l} onClick={()=>chooseLevel(l)} className={`rounded-full px-4 py-2 text-sm font-bold ${level===l?"bg-primary text-primary-foreground":"border border-border bg-card"}`}>{l}</button>)}</div>
  <article className="mx-auto mt-6 max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
   <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground"><span>{question.topic}</span><span>السؤال {index+1} · نقاطك {score}</span></div>
   <h2 className="mt-5 text-lg font-extrabold leading-8 sm:text-xl">{question.q}</h2>
   <div className="mt-5 grid gap-3 sm:grid-cols-2">{question.opts.map((o,i)=><button key={o} disabled={revealed} onClick={()=>setAnswer(i)} className={`rounded-xl border p-4 text-start text-sm font-semibold ${answer===i?"border-primary bg-primary/10":"border-border bg-background"} ${revealed&&i===question.a?"border-green-600 bg-green-500/10":""}`}><span className="me-2 text-primary">{["أ","ب","ج","د"][i]}.</span>{o}</button>)}</div>
   {!revealed?<Button className="mt-6 w-full sm:w-auto" disabled={answer===null} onClick={check}>تحقق من الحل</Button>:<div className="mt-6 rounded-xl border border-border bg-secondary/50 p-4"><p className="flex items-center gap-2 font-bold">{answer===question.a?<CheckCircle2 className="size-5 text-green-600"/>:"الإجابة الصحيحة موضحة أدناه" }{answer===question.a?"إجابة صحيحة!":"راجع طريقة الحل"}</p><p className="mt-2 text-sm leading-7">{question.why}</p><Button className="mt-4" variant="outline" onClick={next}>المسألة التالية</Button></div>}
   <p className="mt-5 text-xs text-muted-foreground">نتائج هذه الساحة تُحتسب محليًا على جهازك فقط، ولا تُرسل إلى قاعدة بيانات.</p>
  </article>
 </section></>;
}
