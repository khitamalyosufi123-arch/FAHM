import { useMemo, useState, type ReactNode } from "react";
import { Atom, Beaker, CheckCircle2, RotateCcw, Link2 } from "lucide-react";

const examples = [
  { name: "ذوبان السكر في الماء", kind: "فيزيائي", why: "لم تتكون مادة جديدة؛ جزيئات السكر انتشرت بين جزيئات الماء." },
  { name: "صدأ مسمار الحديد", kind: "كيميائي", why: "تكوّنت مادة جديدة هي أكسيد الحديد." },
  { name: "انصهار الثلج", kind: "فيزيائي", why: "تغيرت حالة الماء من صلبة إلى سائلة وبقي H₂O." },
  { name: "احتراق الورق", kind: "كيميائي", why: "نتجت مواد جديدة مثل الغازات والرماد." },
];

const elements = [
  { n: 1, s: "H", name: "الهيدروجين", group: "لافلز", mass: "1.008" },
  { n: 2, s: "He", name: "الهيليوم", group: "غاز نبيل", mass: "4.003" },
  { n: 3, s: "Li", name: "الليثيوم", group: "فلز قلوي", mass: "6.94" },
  { n: 4, s: "Be", name: "البيريليوم", group: "فلز قلوي ترابي", mass: "9.012" },
  { n: 5, s: "B", name: "البورون", group: "شبه فلز", mass: "10.81" },
  { n: 6, s: "C", name: "الكربون", group: "لافلز", mass: "12.011" },
  { n: 7, s: "N", name: "النيتروجين", group: "لافلز", mass: "14.007" },
  { n: 8, s: "O", name: "الأكسجين", group: "لافلز", mass: "15.999" },
  { n: 9, s: "F", name: "الفلور", group: "هالوجين", mass: "18.998" },
  { n: 10, s: "Ne", name: "النيون", group: "غاز نبيل", mass: "20.180" },
  { n: 11, s: "Na", name: "الصوديوم", group: "فلز قلوي", mass: "22.990" },
  { n: 12, s: "Mg", name: "المغنيسيوم", group: "فلز قلوي ترابي", mass: "24.305" },
  { n: 13, s: "Al", name: "الألومنيوم", group: "فلز", mass: "26.982" },
  { n: 14, s: "Si", name: "السيليكون", group: "شبه فلز", mass: "28.085" },
  { n: 15, s: "P", name: "الفوسفور", group: "لافلز", mass: "30.974" },
  { n: 16, s: "S", name: "الكبريت", group: "لافلز", mass: "32.06" },
  { n: 17, s: "Cl", name: "الكلور", group: "هالوجين", mass: "35.45" },
  { n: 18, s: "Ar", name: "الأرجون", group: "غاز نبيل", mass: "39.948" },
];

function Card({ icon: Icon, title, subtitle, children }: { icon: typeof Atom; title: string; subtitle: string; children: ReactNode }) {
  return <section className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
    <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-5"/></span><div><h2 className="font-extrabold">{title}</h2><p className="text-xs text-muted-foreground">{subtitle}</p></div></div>
    {children}
  </section>;
}

export function BasicsModels() {
  const [classifications, setClassifications] = useState<Record<number,string>>({});
  const [protons,setProtons]=useState(6);
  const [neutrons,setNeutrons]=useState(6);
  const [electrons,setElectrons]=useState(6);
  const [bondOrder,setBondOrder]=useState<1|2|3>(1);
  const atomName=useMemo(()=>elements.find(e=>e.n===protons)?.name ?? (protons>18?"عنصر غير معروض":"لا يوجد عنصر بهذا العدد"),[protons]);
  const correctCount=examples.filter((e,i)=>classifications[i]===e.kind).length;
  const [showReasons,setShowReasons]=useState(false);

  return <div className="container-page grid gap-6 py-8 md:py-12">
    <div><p className="text-xs font-bold text-primary">نماذج أساسيات الكيمياء</p><h2 className="mt-1 text-2xl font-extrabold">تعلّم بالتجربة والاستكشاف</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">نماذج تفاعلية تساعدك على تمييز التغيرات، وفهم بناء الذرة، واستكشاف أنواع الروابط الكيميائية.</p></div>
    <Card icon={Beaker} title="1. هل التغير فيزيائي أم كيميائي؟" subtitle="مدخل إلى عالم الكيمياء · صنّف أمثلة من الحياة اليومية">
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{examples.map((e,i)=><div key={e.name} className="rounded-xl border border-border p-3"><p className="font-bold">{e.name}</p><div className="mt-3 flex gap-2"><button onClick={()=>setClassifications(v=>({...v,[i]:"فيزيائي"}))} aria-pressed={classifications[i]==="فيزيائي"} className={`flex-1 rounded-lg border p-2 text-sm font-semibold ${classifications[i]==="فيزيائي"?"border-primary bg-primary/10 text-primary":"border-border"}`}>فيزيائي</button><button onClick={()=>setClassifications(v=>({...v,[i]:"كيميائي"}))} aria-pressed={classifications[i]==="كيميائي"} className={`flex-1 rounded-lg border p-2 text-sm font-semibold ${classifications[i]==="كيميائي"?"border-primary bg-primary/10 text-primary":"border-border"}`}>كيميائي</button></div>{showReasons&&<p className={`mt-2 text-xs leading-6 ${classifications[i]===e.kind?"text-green-700":"text-muted-foreground"}`}>{classifications[i]===e.kind?"إجابة صحيحة. ":"الإجابة الصحيحة: "+e.kind+". "}{e.why}</p>}</div>)}</div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className="text-sm font-bold">إجابات صحيحة: {correctCount} / 4</span><div className="flex gap-2"><button onClick={()=>setShowReasons(v=>!v)} className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">{showReasons?"إخفاء التفسير":"تحقق من إجاباتي"}</button><button aria-label="إعادة النشاط" onClick={()=>{setClassifications({});setShowReasons(false)}} className="rounded-lg border border-border p-2"><RotateCcw className="size-4"/></button></div></div>
    </Card>
    <Card icon={Atom} title="2. ابنِ ذرتك" subtitle="الذرة ومكوناتها · غيّر عدد الجسيمات ولاحظ ما يحدث">
      <div className="mt-4 grid gap-5 md:grid-cols-[1fr_1fr]">
        <div className="rounded-xl bg-lab-dots p-5 text-center"><div className="mx-auto grid size-28 place-items-center rounded-full border-4 border-primary/30 bg-primary/10"><div className="grid size-16 place-items-center rounded-full bg-primary text-xl font-extrabold text-primary-foreground">{protons+neutrons}</div></div><p className="mt-3 text-lg font-extrabold">{atomName}</p><p className="text-sm text-muted-foreground">العدد الكتلي: {protons+neutrons} · الشحنة: {protons-electrons>0?"+"+ (protons-electrons):protons-electrons}</p><p className="mt-1 text-xs text-muted-foreground">رسم توضيحي تعليمي، وليس مقياسًا حقيقيًا لأحجام الذرة.</p></div>
        <div className="space-y-3">{[{label:"البروتونات (+)",value:protons,set:setProtons,min:1,max:18},{label:"النيوترونات (0)",value:neutrons,set:setNeutrons,min:0,max:25},{label:"الإلكترونات (−)",value:electrons,set:setElectrons,min:0,max:25}].map(x=><div key={x.label} className="rounded-xl border border-border p-3"><div className="flex items-center justify-between"><span className="text-sm font-bold">{x.label}</span><span className="font-extrabold text-primary">{x.value}</span></div><input aria-label={x.label} type="range" min={x.min} max={x.max} value={x.value} onChange={e=>x.set(Number(e.target.value))} className="mt-2 w-full accent-primary"/></div>)}<div className="rounded-xl bg-secondary/60 p-3 text-sm leading-6"><p>العدد الذري = عدد البروتونات: <b>{protons}</b></p><p>عدد الإلكترونات يحدد الشحنة: <b>{protons===electrons?"ذرة متعادلة":protons>electrons?"أيون موجب":"أيون سالب"}</b></p><p>تغيير عدد النيوترونات ينتج نظيرًا للعنصر نفسه.</p></div><button onClick={()=>{setProtons(6);setNeutrons(6);setElectrons(6)}} className="inline-flex items-center gap-2 text-sm font-bold text-primary"><RotateCcw className="size-4"/> إعادة ضبط الذرة</button></div>
      </div>
    </Card>
    <Card icon={Link2} title="3. استكشف الروابط التساهمية" subtitle="الروابط الكيميائية · غيّر رتبة الرابطة ولاحظ الفرق">
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_15rem]">
        <div className="rounded-xl bg-lab-dots p-5">
          <div className="flex flex-wrap justify-center gap-2">{([{v:1,label:"أحادية"},{v:2,label:"مزدوجة"},{v:3,label:"ثلاثية"}] as const).map(x=><button key={x.v} type="button" onClick={()=>setBondOrder(x.v)} aria-pressed={bondOrder===x.v} className={`rounded-lg border px-3 py-2 text-sm font-bold ${bondOrder===x.v?"border-primary bg-primary text-primary-foreground":"border-border bg-card"}`}>{x.label}</button>)}</div>
          <svg viewBox="0 0 320 130" className="mx-auto mt-5 w-full max-w-md" role="img" aria-label={`تمثيل رابطة تساهمية ${bondOrder===1?"أحادية":bondOrder===2?"مزدوجة":"ثلاثية"}`}>
            <g stroke="#c99b42" strokeWidth="4" strokeLinecap="round">{Array.from({length:bondOrder},(_,i)=><line key={i} x1="125" x2="195" y1={65+(i-(bondOrder-1)/2)*12} y2={65+(i-(bondOrder-1)/2)*12}/>)}</g>
            <circle cx="100" cy="65" r="25" fill="#343b46"/><circle cx="220" cy="65" r="25" fill="#343b46"/>
            <g fill="white" fontSize="18" fontWeight="bold" textAnchor="middle" dominantBaseline="central"><text x="100" y="65">C</text><text x="220" y="65">C</text></g>
          </svg>
          <p className="text-center text-sm font-extrabold text-primary">C {bondOrder===1?"—":bondOrder===2?"=":"≡"} C</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="font-extrabold">{bondOrder===1?"رابطة أحادية":bondOrder===2?"رابطة مزدوجة":"رابطة ثلاثية"}</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{bondOrder===1?"زوج إلكتروني مشترك واحد بين الذرتين. تتكون الرابطة الأحادية من رابطة سيغما (σ).":bondOrder===2?"زوجان إلكترونيان مشتركان. تتكون الرابطة المزدوجة من رابطة سيغما (σ) ورابطة باي (π).":"ثلاثة أزواج إلكترونية مشتركة. تتكون الرابطة الثلاثية من رابطة سيغما (σ) ورابطتي باي (π)."}</p>
          <p className="mt-3 rounded-lg bg-secondary/50 p-3 text-xs leading-6">عمومًا، تزداد رتبة الرابطة وتقل المسافة بين الذرتين عند المقارنة بين روابط الذرتين نفسيهما.</p>
        </div>
      </div>
    </Card>
  </div>;
}
