import { useEffect, useMemo, useState } from "react";
import { Award, BookOpenCheck, CheckCircle2, FlaskConical, RotateCcw, Sparkles, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";
import { ensureAnonymousSession } from "@/lib/supabase";
import { completeLessonLocally } from "@/lib/localProgress";
import { awardLessonJourneyBadge, getLessonJourney, updateLessonJourney, type LessonJourneyState } from "@/lib/localLessonJourney";

type Quiz = { id:number; title:string; description:string|null; difficulty:string|null };
type QuizQuestion = { sort_order:number; questions:{id:number;lesson_id:number;question_text:string;options:string[];explanation:string;difficulty:string} };
type Task = { prompt:string; options:string[]; answer:number; explanation:string };
function activityFor(title:string): {title:string;intro:string;tasks:Task[]} {
 const t=title.toLowerCase();
 if (/هيدروكرب|ألكان|ألكين|ألكاين|عضوي|كربون|hydrocarbon|organic/.test(t)) return {title:"استكشف عائلة الهيدروكربونات",intro:"ميّز بين أنواع الروابط والصيغ في المركبات الهيدروكربونية.",tasks:[
 {prompt:"أي صيغة تمثل ألكانًا يحتوي على ذرتي كربون؟",options:["C₂H₄","C₂H₆","C₂H₂"],answer:1,explanation:"الألكانات تتبع الصيغة العامة CₙH₂ₙ₊₂؛ وعند n=2 تكون C₂H₆."},
 {prompt:"ما نوع الرابطة بين ذرتي الكربون في الإيثاين؟",options:["أحادية","مزدوجة","ثلاثية"],answer:2,explanation:"الإيثاين C₂H₂ من الألكاينات ويحتوي على رابطة C≡C ثلاثية."}]};
 if (/ذر|إلكترون|بروتون|نيوترون|atom|electron/.test(t)) return {title:"ابنِ فهمك للذرة",intro:"اربط أعداد الجسيمات بهوية الذرة وشحنتها.",tasks:[
 {prompt:"أي جسيم يحدد العدد الذري وهوية العنصر؟",options:["البروتون","النيوترون","الإلكترون"],answer:0,explanation:"العدد الذري يساوي عدد البروتونات في نواة الذرة."},
 {prompt:"ذرة متعادلة تحتوي على 8 بروتونات؛ كم إلكترونًا فيها؟",options:["6","8","10"],answer:1,explanation:"في الذرة المتعادلة يتساوى عدد البروتونات الموجبة مع الإلكترونات السالبة."}]};
 if (/دور|عنصر|مجموعة|دورة|periodic|element/.test(t)) return {title:"استكشف موقع العنصر",intro:"اربط موقع العنصر في الجدول الدوري بسلوكه الكيميائي.",tasks:[
 {prompt:"في أي مجموعة تقع الغازات النبيلة؟",options:["1","17","18"],answer:2,explanation:"تقع الغازات النبيلة في المجموعة 18."},
 {prompt:"إلى ماذا يشير رقم الدورة؟",options:["مستويات الطاقة الرئيسة المشغولة","عدد البروتونات","عدد النيوترونات"],answer:0,explanation:"رقم الدورة يرتبط بعدد مستويات الطاقة الرئيسة المشغولة."}]};
 if (/رابط|تساهم|أيون|bond|chemical/.test(t)) return {title:"جرّب فهم الروابط",intro:"قارن عدد أزواج الإلكترونات المشتركة ورتبة الرابطة.",tasks:[
 {prompt:"كم زوجًا إلكترونيًا مشتركًا في الرابطة المزدوجة؟",options:["زوج واحد","زوجان","ثلاثة أزواج"],answer:1,explanation:"تتكون الرابطة المزدوجة من سيغما وباي."},
 {prompt:"أي رابطة أقصر عادةً بين ذرتين متماثلتين؟",options:["الأحادية","المزدوجة","الثلاثية"],answer:2,explanation:"تزداد رتبة الرابطة ويقصر طولها عادةً."}]};
 return {title:"طبّق المفهوم الكيميائي",intro:"تحقق من فهمك للمفاهيم التي درستها.",tasks:[
 {prompt:"أي مما يأتي يدل على حدوث تغير كيميائي؟",options:["تكوّن مادة جديدة","تغير الحالة فقط","تغير الشكل فقط"],answer:0,explanation:"التغير الكيميائي ينتج مادة جديدة."},
 {prompt:"ما أفضل طريقة للتحقق من تفسير علمي؟",options:["تكرار العبارة","ربطه بالدليل والملاحظة","حفظ النتيجة فقط"],answer:1,explanation:"التفسير العلمي يستند إلى أدلة وملاحظات قابلة للفحص."}]};
}
const steps=["دراسة الدرس","التجارب والأنشطة","اختبار الدرس","وسام الإنجاز"];

export function LessonJourney({lessonId,lessonTitle}:{lessonId:number;lessonTitle:string}) {
 const [journey,setJourney]=useState<LessonJourneyState>(()=>getLessonJourney(lessonId,lessonTitle));
 const [activityAnswers,setActivityAnswers]=useState<Record<number,number>>(()=>journey.activityAnswers||{});
 const [retrySearch,setRetrySearch]=useState(0);
 const [showActivityFeedback,setShowActivityFeedback]=useState(false);
 const [quizzes,setQuizzes]=useState<Quiz[]>([]);
 const [questions,setQuestions]=useState<QuizQuestion[]>([]);
 const [quizLoading,setQuizLoading]=useState(false);
 const [quizError,setQuizError]=useState("");
 const [answer,setAnswer]=useState<string|null>(null);
 const [feedback,setFeedback]=useState<{is_correct:boolean;explanation:string}|null>(null);
 const [score,setScore]=useState(journey.quizScore);
 const [saving,setSaving]=useState(false);
 const [retrying,setRetrying]=useState(false);
 const activity=useMemo(()=>activityFor(lessonTitle),[lessonTitle]);
 const refresh=()=>setJourney(getLessonJourney(lessonId,lessonTitle));
 const persist=(updates:Partial<LessonJourneyState>)=>setJourney(updateLessonJourney(lessonId,lessonTitle,updates));

 useEffect(()=>{refresh();},[lessonId,lessonTitle]);
 useEffect(()=>{
  if(!journey.lessonCompleted)return;
  let active=true;
  setQuizLoading(true);setQuizError("");
  apiFetch<Quiz[]>("/api/quizzes").then(async list=>{
   const matches:{quiz:Quiz;questions:QuizQuestion[]}[]=[];
   for(const quiz of list){
    const all=await apiFetch<QuizQuestion[]>("/api/quizzes/"+quiz.id+"/questions");
    const own=all.filter(item=>item.questions&&item.questions.lesson_id===lessonId);
    if(own.length)matches.push({quiz,questions:own});
   }
   if(!active)return;
   setQuizzes(matches.map(x=>x.quiz));
   const selected=matches.find(x=>x.quiz.id===journey.quizId)||matches[0];
   if(selected){
    setQuestions(selected.questions);
    if(selected.quiz.id!==journey.quizId){setScore(0);persist({quizId:selected.quiz.id,quizTotal:selected.questions.length,quizIndex:0,quizScore:0});}
   }
  }).catch(error=>{console.error(error);if(active)setQuizError("تعذر تحميل اختبار هذا الدرس. تحقق من الاتصال ثم أعد المحاولة.");})
  .finally(()=>{if(active)setQuizLoading(false);});
  return()=>{active=false;};
 },[lessonId,journey.lessonCompleted,journey.quizId,retrySearch]);

 const completeLesson=()=>{completeLessonLocally(lessonId);persist({lessonCompleted:true});};
 const completeActivities=()=>{
  if(activity.tasks.some((task,index)=>activityAnswers[index]!==task.answer))return;
  persist({activitiesCompleted:true});
 };
 const submitAnswer=async(value:string)=>{
  const current=questions[journey.quizIndex]?.questions;
  if(!current||feedback)return;
  setAnswer(value);setSaving(true);setQuizError("");
  try{
   const session=await ensureAnonymousSession();
   const response=await fetch("https://fahm-backend.onrender.com/api/quizzes/check-answer",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+session.access_token},body:JSON.stringify({questionId:current.id,selectedAnswer:value})});
   const result=await response.json();
   if(!response.ok||typeof result.is_correct!=="boolean"||typeof result.explanation!=="string")throw new Error("Invalid answer response");
   setFeedback({is_correct:result.is_correct,explanation:result.explanation});
   const nextScore=score+(result.is_correct?1:0);setScore(nextScore);
   persist({quizScore:nextScore,quizTotal:questions.length,quizId:journey.quizId||quizzes[0]?.id||null});
  }catch(error){console.error(error);setAnswer(null);setQuizError("تعذر تصحيح الإجابة. حاول مرة أخرى.");}
  finally{setSaving(false);}
 };
 const advance=async()=>{
  const nextIndex=journey.quizIndex+1;setFeedback(null);setAnswer(null);
  if(nextIndex<questions.length){persist({quizIndex:nextIndex});return;}
  if(!questions.length||score/questions.length<0.7){setRetrying(true);persist({quizCompleted:false,quizIndex:0,quizScore:0});setScore(0);return;}
  persist({quizCompleted:true,quizIndex:questions.length,quizScore:score});
  const awarded=awardLessonJourneyBadge(lessonId,lessonTitle);setJourney(awarded);
  try{
   const session=await ensureAnonymousSession();
   await fetch("https://fahm-backend.onrender.com/api/quizzes/save-result",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+session.access_token},body:JSON.stringify({quizId:journey.quizId||quizzes[0]?.id,score:Math.round(score/questions.length*100),correctCount:score})});
  }catch(error){console.warn("Quiz result could not be saved remotely",error);}
 };
 const restart=()=>{setRetrying(false);setScore(0);setFeedback(null);setAnswer(null);persist({quizIndex:0,quizScore:0,quizCompleted:false});};
 const progress=[journey.lessonCompleted,journey.activitiesCompleted,journey.quizCompleted,Boolean(journey.badgeAwardedAt)];
 const current=questions[journey.quizIndex]?.questions;

 return <section className="rounded-2xl border border-primary/20 bg-card p-4 shadow-card md:p-6">
  <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-primary">رحلتك التعليمية</p><h2 className="mt-1 text-xl font-extrabold">من الفهم إلى الإنجاز</h2><p className="mt-1 text-sm text-muted-foreground">كل مرحلة تفتح التالية بعد استكمال متطلباتها.</p></div><span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold">{progress.filter(Boolean).length} من 4 مراحل</span></div>
  <div className="mt-5 grid grid-cols-4 gap-2">{steps.map((name,index)=><div key={name} className="min-w-0 text-center"><div className={"mx-auto grid size-9 place-items-center rounded-full "+(progress[index]?"bg-primary text-primary-foreground":(index===progress.findIndex(v=>!v)?"border-2 border-primary bg-primary/10 text-primary":"bg-secondary text-muted-foreground"))}>{progress[index]?<CheckCircle2 className="size-5"/>:index+1}</div><p className="mt-2 text-[10px] font-bold leading-4 sm:text-xs">{name}</p></div>)}</div>
  <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{width:(progress.filter(Boolean).length/4*100)+"%"}}/></div>
  {!journey.lessonCompleted&&<div className="mt-6 rounded-xl bg-secondary/40 p-4"><div className="flex items-center gap-2 font-bold"><BookOpenCheck className="size-5 text-primary"/> المرحلة الأولى: دراسة الدرس</div><p className="mt-2 text-sm leading-7 text-muted-foreground">بعد الانتهاء من دراسة محتوى الدرس، سجّل إتمامك للانتقال إلى التطبيق.</p><Button className="mt-4 w-full sm:w-auto" onClick={completeLesson}>إتمام الدرس <CheckCircle2 className="ms-2 size-4"/></Button></div>}
  {journey.lessonCompleted&&!journey.activitiesCompleted&&<div className="mt-6 rounded-xl bg-secondary/40 p-4"><div className="flex items-center gap-2 font-bold"><FlaskConical className="size-5 text-primary"/> حان وقت التطبيق: {activity.title}</div><p className="mt-2 text-sm text-muted-foreground">{activity.intro}</p><div className="mt-4 grid gap-4">{activity.tasks.map((task,index)=><div key={task.prompt} className="rounded-xl border border-border bg-card p-4"><p className="font-bold">{index+1}. {task.prompt}</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{task.options.map((option,optionIndex)=><button key={option} type="button" onClick={()=>{const next={...activityAnswers,[index]:optionIndex};setActivityAnswers(next);persist({activityAnswers:next});setShowActivityFeedback(false);}} className={"rounded-lg border p-3 text-sm font-semibold "+(activityAnswers[index]===optionIndex?"border-primary bg-primary/10 text-primary":"border-border hover:border-primary/40")}>{option}</button>)}</div>{showActivityFeedback&&<p className="mt-3 rounded-lg bg-secondary/60 p-3 text-sm leading-6">{activityAnswers[index]===task.answer?"إجابة صحيحة. ":"الإجابة الصحيحة: "+task.options[task.answer]+". "}{task.explanation}</p>}</div>)}</div><div className="mt-4 flex flex-wrap gap-2"><Button variant="outline" onClick={()=>setShowActivityFeedback(true)}>تحقق من إجاباتي</Button><Button onClick={completeActivities} disabled={activity.tasks.some((task,index)=>activityAnswers[index]!==task.answer)}>إتمام الأنشطة</Button></div>{showActivityFeedback&&activity.tasks.some((task,index)=>activityAnswers[index]!==task.answer)&&<p className="mt-3 text-sm text-destructive">أكمل الإجابات الصحيحة لتفتح الاختبار.</p>}</div>}
  {journey.activitiesCompleted&&!journey.quizCompleted&&<div className="mt-6 rounded-xl bg-secondary/40 p-4"><div className="flex items-center gap-2 font-bold"><Target className="size-5 text-primary"/> اختبر فهمك: {lessonTitle}</div>
   {quizLoading?<p className="mt-3 text-sm text-muted-foreground">جارٍ البحث عن اختبار مرتبط بهذا الدرس...</p>:quizError?<p role="alert" className="mt-3 text-sm text-destructive">{quizError}</p>:retrying?<div className="mt-3"><p className="text-sm font-bold text-destructive">لم تصل إلى درجة الاجتياز المطلوبة (70%). أعد المحاولة لإكمال الرحلة.</p><Button className="mt-3" onClick={restart}><RotateCcw className="me-2 size-4"/> إعادة الاختبار</Button></div>:questions.length===0?<div className="mt-3 rounded-lg border border-border bg-card p-4"><p className="text-sm font-bold">لا يوجد اختبار منشور مرتبط بهذا الدرس حتى الآن.</p><p className="mt-1 text-sm text-muted-foreground">لن نعرض اختبارًا عامًا بدلًا منه، ولن نمنح وسام الرحلة قبل توفر اختبار خاص بهذا الدرس.</p><Button variant="outline" className="mt-3" onClick={()=>setRetrySearch(value=>value+1)}>إعادة البحث عن الاختبار</Button></div>:current?<div className="mt-4 rounded-xl border border-border bg-card p-4"><div className="flex justify-between text-xs text-muted-foreground"><span>السؤال {journey.quizIndex+1} من {questions.length}</span><span>الصحيحة: {score}</span></div><p className="mt-3 font-bold leading-7">{current.question_text}</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{current.options.map(option=><button key={option} disabled={saving||Boolean(feedback)} onClick={()=>void submitAnswer(option)} className={"rounded-lg border p-3 text-start text-sm disabled:opacity-60 "+(answer===option?"border-primary bg-primary/10":"border-border hover:border-primary/40")}>{option}</button>)}</div>{saving&&<p className="mt-3 text-sm text-muted-foreground">جارٍ تصحيح الإجابة...</p>}{feedback&&<div className={"mt-3 rounded-lg p-3 text-sm leading-6 "+(feedback.is_correct?"bg-green-500/10 text-green-800":"bg-destructive/5 text-destructive")}><b>{feedback.is_correct?"إجابة صحيحة":"إجابة غير صحيحة"}</b><p className="mt-1">{feedback.explanation}</p><Button className="mt-3" size="sm" onClick={()=>void advance()}>متابعة</Button></div>}</div>:null}
  </div>}
  {journey.quizCompleted&&<div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4"><div className="flex items-center gap-2 font-extrabold text-primary"><Award className="size-6"/> اكتملت الرحلة التعليمية!</div><p className="mt-2 text-sm leading-7">أتممت درس «{lessonTitle}» والأنشطة واجتزت الاختبار. أُضيف إنجازك إلى قسم الأوسمة على هذا الجهاز.</p>{journey.badgeAwardedAt&&<p className="mt-2 text-xs text-muted-foreground">تاريخ الحصول على الوسام: {new Date(journey.badgeAwardedAt).toLocaleDateString("ar")}</p>}<div className="mt-3 flex items-center gap-2 rounded-xl border border-primary/20 bg-card p-3"><span className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary"><Sparkles className="size-6"/></span><div><p className="font-extrabold">وسام {lessonTitle}</p><p className="text-xs text-muted-foreground">إتمام الدرس · إتمام الأنشطة · اجتياز الاختبار</p></div></div></div>}
 </section>;
}
