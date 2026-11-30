import { useMemo, useState } from "react";
import { Atom, FlaskConical, Grid3X3, Lightbulb, RotateCcw } from "lucide-react";

type Element = { z:number; symbol:string; name:string; period:number; group:number; family:string; protons:number; neutrons:number; shells:number[]; };
const elements:Element[]=[
{z:1,symbol:"H",name:"الهيدروجين",period:1,group:1,family:"لافلز",protons:1,neutrons:0,shells:[1]},
{z:2,symbol:"He",name:"الهيليوم",period:1,group:18,family:"غاز نبيل",protons:2,neutrons:2,shells:[2]},
{z:3,symbol:"Li",name:"الليثيوم",period:2,group:1,family:"فلز قلوي",protons:3,neutrons:4,shells:[2,1]},
{z:4,symbol:"Be",name:"البيريليوم",period:2,group:2,family:"فلز قلوي ترابي",protons:4,neutrons:5,shells:[2,2]},
{z:5,symbol:"B",name:"البورون",period:2,group:13,family:"شبه فلز",protons:5,neutrons:6,shells:[2,3]},
{z:6,symbol:"C",name:"الكربون",period:2,group:14,family:"لافلز",protons:6,neutrons:6,shells:[2,4]},
{z:7,symbol:"N",name:"النيتروجين",period:2,group:15,family:"لافلز",protons:7,neutrons:7,shells:[2,5]},
{z:8,symbol:"O",name:"الأكسجين",period:2,group:16,family:"لافلز",protons:8,neutrons:8,shells:[2,6]},
{z:9,symbol:"F",name:"الفلور",period:2,group:17,family:"هالوجين",protons:9,neutrons:10,shells:[2,7]},
{z:10,symbol:"Ne",name:"النيون",period:2,group:18,family:"غاز نبيل",protons:10,neutrons:10,shells:[2,8]},
{z:11,symbol:"Na",name:"الصوديوم",period:3,group:1,family:"فلز قلوي",protons:11,neutrons:12,shells:[2,8,1]},
{z:12,symbol:"Mg",name:"المغنيسيوم",period:3,group:2,family:"فلز قلوي ترابي",protons:12,neutrons:12,shells:[2,8,2]},
{z:13,symbol:"Al",name:"الألومنيوم",period:3,group:13,family:"فلز",protons:13,neutrons:14,shells:[2,8,3]},
{z:14,symbol:"Si",name:"السيليكون",period:3,group:14,family:"شبه فلز",protons:14,neutrons:14,shells:[2,8,4]},
{z:15,symbol:"P",name:"الفوسفور",period:3,group:15,family:"لافلز",protons:15,neutrons:16,shells:[2,8,5]},
{z:16,symbol:"S",name:"الكبريت",period:3,group:16,family:"لافلز",protons:16,neutrons:16,shells:[2,8,6]},
{z:17,symbol:"Cl",name:"الكلور",period:3,group:17,family:"هالوجين",protons:17,neutrons:18,shells:[2,8,7]},
{z:18,symbol:"Ar",name:"الأرجون",period:3,group:18,family:"غاز نبيل",protons:18,neutrons:22,shells:[2,8,8]},
];
const scenarios=[
{title:"ذوبان مكعب ثلج",kind:"تغير فيزيائي",reason:"تغيرت حالة الماء من صلبة إلى سائلة، لكن المادة بقيت ماءً H₂O."},
{title:"صدأ مسمار حديد",kind:"تغير كيميائي",reason:"تفاعل الحديد مع الأكسجين والرطوبة وتكوّنت مادة جديدة هي الصدأ."},
{title:"تقطيع ورقة",kind:"تغير فيزيائي",reason:"تغير الشكل والحجم فقط، ولم تتكون مادة جديدة."},
{title:"احتراق شمعة",kind:"تغير كيميائي وفيزيائي",reason:"انصهار الشمع تغير فيزيائي، أما احتراق بخار الشمع فتفاعل كيميائي ينتج مواد جديدة."},
];
function IntroModel(){
 const [chosen,setChosen]=useState(0); const [revealed,setRevealed]=useState(false); const item=scenarios[chosen];
 return <div className="grid gap-4 md:grid-cols-[1fr_15rem]">
  <div className="rounded-xl border border-border bg-background p-4">
   <p className="text-sm font-bold">اختر موقفًا من الحياة اليومية</p>
   <div className="mt-3 grid gap-2 sm:grid-cols-2">{scenarios.map((s,i)=><button key={s.title} onClick={()=>{setChosen(i);setRevealed(false)}} className={`rounded-lg border p-3 text-start text-sm font-semibold transition ${chosen===i?"border-primary bg-secondary":"border-border hover:border-primary/50"}`} aria-pressed={chosen===i}>{s.title}</button>)}</div>
   <div className="mt-4 rounded-xl bg-secondary/50 p-4"><div className="flex items-center gap-2 text-primary"><FlaskConical className="size-5"/><span className="font-bold">فكّر ثم اكتشف</span></div><p className="mt-2 text-sm leading-7">هل نتجت مادة جديدة، أم تغيرت حالة المادة أو شكلها فقط؟</p><button onClick={()=>setRevealed(v=>!v)} className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">{revealed?"إخفاء التفسير":"اعرض التصنيف والتفسير"}</button>{revealed&&<div className="mt-3 rounded-lg border border-primary/20 bg-card p-3"><p className="font-extrabold text-primary">{item.kind}</p><p className="mt-1 text-sm leading-7">{item.reason}</p></div>}</div>
  </div>
  <div className="flex flex-col items-center justify-center rounded-xl bg-lab-dots p-5 text-center"><div className="grid size-24 place-items-center rounded-full border-4 border-primary/20 bg-card"><Lightbulb className="size-12 text-primary"/></div><p className="mt-4 font-extrabold">الكيمياء حولنا</p><p className="mt-1 text-xs leading-6 text-muted-foreground">ميّز بين التغير الفيزيائي والكيميائي من خلال مواقف مألوفة.</p></div>
 </div>;
}
function AtomModel(){
 const [symbol,setSymbol]=useState("C"); const [showNeutrons,setShowNeutrons]=useState(true);
 const el=elements.find(e=>e.symbol===symbol)!;
 const center=150; const colors=["#e25b55","#e5a33b","#3994cf"];
 const electrons=useMemo(()=>el.shells.flatMap((count,shell)=>Array.from({length:count},(_,i)=>{const angle=(2*Math.PI*i/count)+(shell%2)*0.35;const radius=43+shell*31;return {x:center+Math.cos(angle)*radius,y:center+Math.sin(angle)*radius,shell};})),[el]);
 return <div className="grid gap-4 md:grid-cols-[1fr_15rem]">
  <div className="rounded-xl border border-border bg-background p-3">
   <div className="flex flex-wrap gap-2">{["H","C","O","Na"].map(s=><button key={s} onClick={()=>setSymbol(s)} className={`rounded-lg border px-3 py-2 text-sm font-bold ${symbol===s?"border-primary bg-secondary text-primary":"border-border"}`} aria-pressed={symbol===s}>{s}</button>)}</div>
   <svg viewBox="0 0 300 300" role="img" aria-label={`نموذج مبسط لذرة ${el.name}`} className="mx-auto mt-2 w-full max-w-[320px]">
    {el.shells.map((_,i)=><circle key={i} cx={center} cy={center} r={43+i*31} fill="none" stroke="currentColor" strokeOpacity=".23" strokeDasharray="4 5"/>)}
    {showNeutrons&&Array.from({length:el.neutrons},(_,i)=><circle key={"n"+i} cx={center+Math.cos(i*2.4)*13} cy={center+Math.sin(i*2.4)*13} r="5.5" fill={colors[1]}/>)}
    {Array.from({length:el.protons},(_,i)=><circle key={"p"+i} cx={center+Math.cos(i*2.4+1)*13} cy={center+Math.sin(i*2.4+1)*13} r="5.5" fill={colors[0]}/>)}
    {electrons.map((p,i)=><g key={i}><circle cx={p.x} cy={p.y} r="7" fill={colors[2]} stroke="white" strokeWidth="1.5"/><title>{`إلكترون في مستوى الطاقة ${p.shell+1}`}</title></g>)}
   </svg>
   <div className="flex flex-wrap justify-center gap-3 text-xs"><span className="flex items-center gap-1"><i className="size-2.5 rounded-full" style={{background:colors[0]}}/> بروتون</span><span className="flex items-center gap-1"><i className="size-2.5 rounded-full" style={{background:colors[1]}}/> نيوترون</span><span className="flex items-center gap-1"><i className="size-2.5 rounded-full" style={{background:colors[2]}}/> إلكترون</span></div>
  </div>
  <div className="rounded-xl bg-secondary/40 p-4"><p className="text-xs font-bold text-primary">استكشف الذرة</p><h3 className="mt-1 text-xl font-extrabold">{el.name} ({el.symbol})</h3><p className="mt-1 text-sm text-muted-foreground">العدد الذري: {el.z}</p><div className="mt-4 grid grid-cols-2 gap-2 text-center"><div className="rounded-lg bg-card p-3"><p className="text-2xl font-extrabold text-primary">{el.protons}</p><p className="text-xs text-muted-foreground">بروتون</p></div><div className="rounded-lg bg-card p-3"><p className="text-2xl font-extrabold text-primary">{el.neutrons}</p><p className="text-xs text-muted-foreground">نيوترون</p></div><div className="col-span-2 rounded-lg bg-card p-3"><p className="text-2xl font-extrabold text-primary">{el.z}</p><p className="text-xs text-muted-foreground">إلكترون في الذرة المتعادلة</p></div></div><button onClick={()=>setShowNeutrons(v=>!v)} className="mt-4 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold">{showNeutrons?"إخفاء":"إظهار"} النيوترونات</button><p className="mt-3 text-xs leading-6 text-muted-foreground">رسم تعليمي مبسط؛ لا تمثل المدارات مسارات حقيقية للإلكترونات، كما أن أحجام الجسيمات والمسافات ليست بمقياس واقعي.</p></div>
 </div>;
}
function PeriodicModel(){
 const [selected,setSelected]=useState(6); const el=elements.find(e=>e.z===selected)!;
 const category=(family:string)=>family==="غاز نبيل"?"bg-sky-100 text-sky-900":family==="فلز قلوي"||family==="فلز قلوي ترابي"||family==="فلز"?"bg-amber-100 text-amber-900":family==="شبه فلز"?"bg-violet-100 text-violet-900":family==="هالوجين"?"bg-emerald-100 text-emerald-900":"bg-rose-100 text-rose-900";
 return <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
  <div className="rounded-xl border border-border bg-background p-3"><p className="mb-3 text-xs text-muted-foreground">اختر عنصرًا من أول ثلاث دورات لاستكشاف موقعه وخصائصه.</p><div className="grid grid-cols-9 gap-1.5 sm:grid-cols-18">{elements.map(e=><button key={e.z} onClick={()=>setSelected(e.z)} aria-label={e.name} aria-pressed={selected===e.z} className={`relative aspect-square min-w-0 rounded-md border p-1 text-center transition ${selected===e.z?"border-primary bg-primary text-primary-foreground ring-2 ring-primary/30":"border-border bg-card hover:border-primary/50"}`}><span className="block text-[8px] leading-none opacity-80">{e.z}</span><span className="mt-1 block text-[10px] font-extrabold sm:text-xs">{e.symbol}</span></button>)}</div><div className="mt-4 flex flex-wrap gap-2 text-[10px]"><span className="rounded-full bg-amber-100 px-2 py-1 text-amber-900">فلز</span><span className="rounded-full bg-rose-100 px-2 py-1 text-rose-900">لافلز</span><span className="rounded-full bg-violet-100 px-2 py-1 text-violet-900">شبه فلز</span><span className="rounded-full bg-sky-100 px-2 py-1 text-sky-900">غاز نبيل</span></div></div>
  <div className={`rounded-xl p-4 ${category(el.family)}`}><p className="text-xs font-bold">بطاقة العنصر المحدد</p><div className="mt-3 text-center"><p className="text-sm">{el.z}</p><p className="text-5xl font-black">{el.symbol}</p><p className="mt-1 font-extrabold">{el.name}</p></div><div className="mt-4 space-y-2 rounded-lg bg-white/60 p-3 text-sm"><p className="flex justify-between gap-2"><span>العدد الذري</span><b>{el.z}</b></p><p className="flex justify-between gap-2"><span>الدورة</span><b>{el.period}</b></p><p className="flex justify-between gap-2"><span>المجموعة</span><b>{el.group}</b></p><p className="flex justify-between gap-2"><span>التصنيف</span><b>{el.family}</b></p></div></div>
 </div>;
}
export function BasicsInteractiveModels(){
 const [active,setActive]=useState("intro");
 const tabs=[{id:"intro",label:"الكيمياء حولنا",lesson:"الكيمياء في كل مكان",icon:FlaskConical},{id:"atom",label:"بناء الذرة",lesson:"الذرة ومكوناتها",icon:Atom},{id:"periodic",label:"استكشاف العناصر",lesson:"الجدول الدوري",icon:Grid3X3}];
 return <section className="container-page pb-10 md:pb-14">
  <div className="mb-5"><p className="text-xs font-bold text-primary">نماذج أساسيات الكيمياء</p><h2 className="mt-1 text-2xl font-extrabold">تعلّم بالتفاعل والاستكشاف</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">ثلاثة نماذج تفاعلية، نموذج مرتبط بكل درس من دروس أساسيات الكيمياء.</p></div>
  <div className="grid gap-2 sm:grid-cols-3" role="tablist" aria-label="النماذج التفاعلية">
   {tabs.map(({id,label,lesson,icon:Icon})=><button key={id} role="tab" aria-selected={active===id} onClick={()=>setActive(id)} className={`rounded-xl border p-3 text-start transition ${active===id?"border-primary bg-secondary":"border-border bg-card hover:border-primary/40"}`}><span className="flex items-center gap-2 text-sm font-extrabold"><Icon className="size-5 text-primary"/>{label}</span><span className="mt-1 block text-xs text-muted-foreground">{lesson}</span></button>)}
  </div>
  <div role="tabpanel" className="mt-4 rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
   {active==="intro"?<IntroModel/>:active==="atom"?<AtomModel/>:<PeriodicModel/>}
  </div>
 </section>;
}
