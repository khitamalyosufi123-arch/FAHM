import { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Eye, EyeOff, RotateCcw, ZoomIn, ZoomOut, Atom, Link2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

type AtomSpec = { element: "C" | "H" | "O" | "N"; position: [number,number,number]; label: string };
type BondSpec = { from: number; to: number; order: 1 | 2 | 3 };
type MoleculeSpec = { id:string; name:string; en:string; formula:string; geometry:string; description:string; bondNote:string; atoms:AtomSpec[]; bonds:BondSpec[] };
const atomStyle = {
 C:{name:"الكربون",en:"Carbon",z:6,color:"#343b46",radius:.27},
 H:{name:"الهيدروجين",en:"Hydrogen",z:1,color:"#f7f8fb",radius:.19},
 O:{name:"الأكسجين",en:"Oxygen",z:8,color:"#e34d59",radius:.25},
 N:{name:"النيتروجين",en:"Nitrogen",z:7,color:"#397bd5",radius:.25},
} as const;
const molecules:MoleculeSpec[] = [
 {id:"methane",name:"الميثان",en:"Methane",formula:"CH₄",geometry:"رباعي السطوح · 109.5°",description:"أبسط الألكانات؛ ذرة كربون مركزية ترتبط بأربع ذرات هيدروجين بروابط تساهمية أحادية.",bondNote:"أربع روابط C–H أحادية، ولا توجد روابط متعددة.",atoms:[{element:"C",position:[0,0,0],label:"C"},{element:"H",position:[.95,.95,.95],label:"H1"},{element:"H",position:[-.95,-.95,.95],label:"H2"},{element:"H",position:[-.95,.95,-.95],label:"H3"},{element:"H",position:[.95,-.95,-.95],label:"H4"}],bonds:[1,2,3,4].map(to=>({from:0,to,order:1 as const}))},
 {id:"ethane",name:"الإيثان",en:"Ethane",formula:"C₂H₆",geometry:"حول كل كربون رباعي السطوح · قرابة 109.5°",description:"ألكان يحتوي ذرتي كربون مرتبطتين برابطة أحادية، وترتبط بكل كربون ثلاث ذرات هيدروجين.",bondNote:"سبع روابط أحادية: رابطة C–C وست روابط C–H.",atoms:[{element:"C",position:[-.72,0,0],label:"C1"},{element:"C",position:[.72,0,0],label:"C2"},{element:"H",position:[-1.12,.82,.58],label:"H1"},{element:"H",position:[-1.12,-.82,.58],label:"H2"},{element:"H",position:[-1.12,0,-.9],label:"H3"},{element:"H",position:[1.12,.82,-.58],label:"H4"},{element:"H",position:[1.12,-.82,-.58],label:"H5"},{element:"H",position:[1.12,0,.9],label:"H6"}],bonds:[{from:0,to:1,order:1},{from:0,to:2,order:1},{from:0,to:3,order:1},{from:0,to:4,order:1},{from:1,to:5,order:1},{from:1,to:6,order:1},{from:1,to:7,order:1}]},
 {id:"ethene",name:"الإيثين",en:"Ethene",formula:"C₂H₄",geometry:"مستوٍ · مثلثي مستوٍ حول كل كربون · قرابة 120°",description:"هيدروكربون غير مشبع؛ ذرتا الكربون ترتبطان برابطة مزدوجة، ولكل منهما رابطتان أحاديتان مع الهيدروجين.",bondNote:"رابطة C=C مزدوجة وأربع روابط C–H أحادية (رابطتان لكل ذرة كربون).",atoms:[{element:"C",position:[-.65,0,0],label:"C1"},{element:"C",position:[.65,0,0],label:"C2"},{element:"H",position:[-1.22,.92,0],label:"H1"},{element:"H",position:[-1.22,-.92,0],label:"H2"},{element:"H",position:[1.22,.92,0],label:"H3"},{element:"H",position:[1.22,-.92,0],label:"H4"}],bonds:[{from:0,to:1,order:2},{from:0,to:2,order:1},{from:0,to:3,order:1},{from:1,to:4,order:1},{from:1,to:5,order:1}]},
 {id:"ethyne",name:"الإيثاين",en:"Ethyne",formula:"C₂H₂",geometry:"خطي · 180°",description:"أبسط الألكاينات؛ ترتبط ذرتا الكربون برابطة ثلاثية، وتتصل كل ذرة كربون بذرة هيدروجين واحدة.",bondNote:"رابطة C≡C ثلاثية ورابطتان C–H أحاديتان.",atoms:[{element:"C",position:[-.62,0,0],label:"C1"},{element:"C",position:[.62,0,0],label:"C2"},{element:"H",position:[-1.72,0,0],label:"H1"},{element:"H",position:[1.72,0,0],label:"H2"}],bonds:[{from:0,to:1,order:3},{from:0,to:2,order:1},{from:1,to:3,order:1}]},
 {id:"water",name:"الماء",en:"Water",formula:"H₂O",geometry:"منحنٍ · زاوية H–O–H نحو 104.5°",description:"ذرة أكسجين مركزية ترتبط بذرتي هيدروجين. وجود زوجين غير رابطين على الأكسجين يساهم في الشكل المنحني للجزيء.",bondNote:"رابطتان تساهميتان قطبيتان أحاديتان O–H.",atoms:[{element:"O",position:[0,0,0],label:"O"},{element:"H",position:[-.76,.59,0],label:"H1"},{element:"H",position:[.76,.59,0],label:"H2"}],bonds:[{from:0,to:1,order:1},{from:0,to:2,order:1}]},
 {id:"carbon-dioxide",name:"ثاني أكسيد الكربون",en:"Carbon dioxide",formula:"CO₂",geometry:"خطي · 180°",description:"ذرة كربون بين ذرتي أكسجين على خط واحد. الجزيء متماثل هندسيًا، رغم قطبية كل رابطة C=O.",bondNote:"رابطتان تساهميتان مزدوجتان C=O.",atoms:[{element:"O",position:[-1.15,0,0],label:"O1"},{element:"C",position:[0,0,0],label:"C"},{element:"O",position:[1.15,0,0],label:"O2"}],bonds:[{from:0,to:1,order:2},{from:1,to:2,order:2}]},
 {id:"ammonia",name:"الأمونيا",en:"Ammonia",formula:"NH₃",geometry:"هرمي ثلاثي · زوايا تقارب 107°",description:"ذرة نيتروجين ترتبط بثلاث ذرات هيدروجين، ولدى النيتروجين زوج إلكتروني غير رابط يجعل الشكل هرميًا ثلاثيًا.",bondNote:"ثلاث روابط تساهمية قطبية أحادية N–H.",atoms:[{element:"N",position:[0,.25,0],label:"N"},{element:"H",position:[1,-.25,.55],label:"H1"},{element:"H",position:[-.5,-.25,.86],label:"H2"},{element:"H",position:[-.5,-.25,-.86],label:"H3"}],bonds:[{from:0,to:1,order:1},{from:0,to:2,order:1},{from:0,to:3,order:1}]},
 {id:"benzene",name:"البنزين",en:"Benzene",formula:"C₆H₆",geometry:"حلقي مستوٍ · سداسي منتظم",description:"حلقة من ست ذرات كربون، ترتبط كل ذرة كربون بهيدروجين واحد. إلكترونات π موزعة على الحلقة؛ الرسم بخطوط متناوبة تمثيل رنيني مبسط.",bondNote:"ست روابط C–C متكافئة فعليًا بسبب عدم تمركز إلكترونات π، وست روابط C–H أحادية.",atoms:Array.from({length:6},(_,i)=>({element:"C" as const,position:[Math.cos(i*Math.PI/3),Math.sin(i*Math.PI/3),0] as [number,number,number],label:"C"+(i+1)})).concat(Array.from({length:6},(_,i)=>({element:"H" as const,position:[1.82*Math.cos(i*Math.PI/3),1.82*Math.sin(i*Math.PI/3),0] as [number,number,number],label:"H"+(i+1)}))),bonds:Array.from({length:6},(_,i)=>({from:i,to:(i+1)%6,order:(i%2===0?2:1) as 1|2})).concat(Array.from({length:6},(_,i)=>({from:i,to:i+6,order:1 as const})))}
];

function Bond({a,b,order}:{a:THREE.Vector3;b:THREE.Vector3;order:1|2|3}){
 const {mid,quat,length,offset}=useMemo(()=>{const d=b.clone().sub(a);const side=new THREE.Vector3(-d.y,d.x,d.z===0?0:.15).normalize();return {mid:a.clone().add(b).multiplyScalar(.5),quat:new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),length:d.length(),offset:side.multiplyScalar(.075)}},[a,b]);
 return <group position={mid} quaternion={quat}>{Array.from({length:order},(_,i)=>{const shift=(i-(order-1)/2)*.15;return <mesh key={i} position={[offset.x+shift,0,offset.z]}><cylinderGeometry args={[.045,.045,length,12]}/><meshStandardMaterial color="#d5a64c" metalness={.15} roughness={.4}/></mesh>})}</group>;
}
function Scene({molecule,selected,onSelect,showAtoms,showBonds,showLabels}:{molecule:MoleculeSpec;selected:number|null;onSelect:(i:number)=>void;showAtoms:boolean;showBonds:boolean;showLabels:boolean}){
 const positions=molecule.atoms.map(a=>new THREE.Vector3(...a.position));
 return <group>{showBonds&&molecule.bonds.map((bond,i)=><Bond key={i} a={positions[bond.from]} b={positions[bond.to]} order={bond.order}/>)}{showAtoms&&molecule.atoms.map((atom,i)=>{const style=atomStyle[atom.element];return <group key={i} position={atom.position}><mesh onClick={e=>{e.stopPropagation();onSelect(i)}} onPointerOver={()=>{document.body.style.cursor="pointer"}} onPointerOut={()=>{document.body.style.cursor=""}} scale={selected===i?1.22:1}><sphereGeometry args={[style.radius,28,28]}/><meshStandardMaterial color={style.color} roughness={.32} metalness={atom.element==="C"?.12:0} emissive={selected===i?"#d5a64c":"#000000"} emissiveIntensity={selected===i?.25:0}/></mesh>{showLabels&&<Html center distanceFactor={8} position={[0,style.radius+.16,0]} style={{pointerEvents:"none"}}><span style={{fontSize:11,fontWeight:800,color:"#273244",background:"rgba(255,255,255,.8)",padding:"1px 4px",borderRadius:5}}>{atom.element}</span></Html>}</group>})}</group>;
}
function MoleculeCanvas({molecule}:{molecule:MoleculeSpec}){
 const controls=useRef<OrbitControlsImpl|null>(null);
 const [selected,setSelected]=useState<number|null>(null);
 const [showAtoms,setShowAtoms]=useState(true),[showBonds,setShowBonds]=useState(true),[showLabels,setShowLabels]=useState(false);
 const atom=selected===null?null:molecule.atoms[selected];
 const zoom=(factor:number)=>{const c=controls.current;if(!c)return;const v=c.object.position.clone().sub(c.target).multiplyScalar(factor);c.object.position.copy(c.target).add(v);c.update()};
 return <div className="grid gap-4">
  <div className="relative overflow-hidden rounded-2xl border border-border bg-lab-dots" dir="ltr">
   <div className="h-[300px] w-full touch-pan-y sm:h-[390px]">
    <Canvas camera={{position:[0,0,5.2],fov:43}} dpr={[1,1.6]} onPointerMissed={()=>setSelected(null)}>
     <ambientLight intensity={.75}/><directionalLight position={[4,5,6]} intensity={1.5}/><directionalLight position={[-4,-3,-2]} intensity={.55}/>
     <Scene molecule={molecule} selected={selected} onSelect={setSelected} showAtoms={showAtoms} showBonds={showBonds} showLabels={showLabels}/>
     <OrbitControls ref={controls} makeDefault enableDamping dampingFactor={.08} minDistance={2.1} maxDistance={12} enablePan={false}/>
    </Canvas>
   </div>
   <span className="pointer-events-none absolute bottom-2 start-2 rounded-md bg-white/85 px-2 py-1 text-[11px] text-slate-700" dir="rtl">اسحب للتدوير · اقرص للتكبير · اضغط ذرة لاستكشافها</span>
  </div>
  <div className="flex flex-wrap gap-2">
   <Button type="button" variant="soft" size="sm" onClick={()=>zoom(.82)}><ZoomIn/> تكبير</Button>
   <Button type="button" variant="soft" size="sm" onClick={()=>zoom(1.22)}><ZoomOut/> تصغير</Button>
   <Button type="button" variant="soft" size="sm" onClick={()=>{controls.current?.reset();setSelected(null)}}><RotateCcw/> إعادة الضبط</Button>
   <Button type="button" variant={showAtoms?"secondary":"outline"} size="sm" onClick={()=>setShowAtoms(v=>!v)}>{showAtoms?<Eye/>:<EyeOff/>} الذرات</Button>
   <Button type="button" variant={showBonds?"secondary":"outline"} size="sm" onClick={()=>setShowBonds(v=>!v)}>{showBonds?<Eye/>:<EyeOff/>} الروابط</Button>
   <Button type="button" variant={showLabels?"secondary":"outline"} size="sm" onClick={()=>setShowLabels(v=>!v)}>{showLabels?"إخفاء الرموز":"إظهار الرموز"}</Button>
  </div>
  <div className="grid gap-3 sm:grid-cols-2">
   <div className="rounded-xl border border-border bg-card p-4">
    <p className="text-sm font-extrabold">معلومات النموذج</p>
    <p className="mt-1 text-sm leading-7 text-muted-foreground">{molecule.description}</p>
    <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-secondary px-3 py-1 font-bold" dir="ltr">{molecule.formula}</span><span className="rounded-full bg-secondary px-3 py-1 font-bold">{molecule.geometry}</span></div>
    <p className="mt-3 text-xs leading-6"><b>الروابط:</b> {molecule.bondNote}</p>
   </div>
   <div className="rounded-xl border border-border bg-card p-4" aria-live="polite">
    <p className="flex items-center gap-2 text-sm font-extrabold"><Atom className="size-4 text-primary"/> الذرة المحددة</p>
    {atom? <div className="mt-3 space-y-2 text-sm"><p className="font-bold text-primary">{atomStyle[atom.element].name} <span dir="ltr">({atomStyle[atom.element].en})</span></p><p>الرمز: <b dir="ltr">{atom.element}</b></p><p>العدد الذري: <b>{atomStyle[atom.element].z}</b></p><p>موضعها في النموذج: <b>{atom.label}</b></p><p>عدد الروابط المتصلة بها: <b>{molecule.bonds.filter(b=>b.from===selected||b.to===selected).length}</b></p></div>:<p className="mt-2 text-sm leading-7 text-muted-foreground">اختر ذرة من المجسم لتظهر معلومات العنصر وعدد الروابط المتصلة بها.</p>}
   </div>
  </div>
 </div>;
}
export function MoleculeExplorer(){
 const [active,setActive]=useState("methane");
 const [compareId,setCompareId]=useState("ethene");
 const [compareOpen,setCompareOpen]=useState(false);
 const molecule=molecules.find(m=>m.id===active)!;
 const compareMolecule=molecules.find(m=>m.id===compareId)!;
 const atomCount=molecule.atoms.length,bondCount=molecule.bonds.length;
 return <section className="container-page pb-10 md:pb-14">
  <div className="mb-5"><p className="text-xs font-bold text-primary">نماذج جزيئية ثلاثية الأبعاد</p><h2 className="mt-1 text-2xl font-extrabold">استكشف الجزيئات</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">اختر مركبًا، أدر النموذج، كبّره، وأخفِ الذرات أو الروابط. اضغط على الذرات لعرض معلوماتها.</p></div>
  <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{molecules.map(m=><button key={m.id} type="button" onClick={()=>setActive(m.id)} aria-pressed={active===m.id} className={`min-h-16 rounded-xl border p-3 text-start transition ${active===m.id?"border-primary bg-secondary shadow-sm":"border-border bg-card hover:border-primary/40"}`}><span className="block text-sm font-extrabold">{m.name}</span><span className="mt-1 block text-xs text-muted-foreground" dir="ltr">{m.formula}</span></button>)}</div>
  <div className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
   <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-primary">{molecule.en}</p><h3 className="text-xl font-extrabold">{molecule.name}</h3></div><div className="flex gap-2"><span className="rounded-lg bg-secondary px-3 py-2 text-sm font-extrabold" dir="ltr">{molecule.formula}</span><span className="rounded-lg bg-secondary px-3 py-2 text-xs font-semibold">{atomCount} ذرات · {bondCount} روابط</span></div></div>
   <MoleculeCanvas key={molecule.id} molecule={molecule}/>
  </div>
  <div className="mt-5 rounded-2xl border border-border bg-card p-4 sm:p-5">
   <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-primary">استكشاف مقارن</p><h3 className="mt-1 text-lg font-extrabold">قارن بين جزيئين</h3><p className="mt-1 text-xs leading-6 text-muted-foreground">لاحظ اختلاف الصيغة والهندسة وعدد الروابط ونوعها بين مركبين.</p></div><Button type="button" variant="outline" size="sm" onClick={()=>setCompareOpen(v=>!v)}>{compareOpen?"إخفاء المقارنة":"فتح المقارنة"}</Button></div>
   {compareOpen&&<div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold">الجزيء الأول<select value={active} onChange={e=>setActive(e.target.value)} className="mt-2 w-full rounded-lg border border-border bg-background p-3 text-sm">{molecules.map(m=><option key={m.id} value={m.id}>{m.name} · {m.formula}</option>)}</select></label><label className="text-xs font-bold">الجزيء الثاني<select value={compareId} onChange={e=>setCompareId(e.target.value)} className="mt-2 w-full rounded-lg border border-border bg-background p-3 text-sm">{molecules.map(m=><option key={m.id} value={m.id}>{m.name} · {m.formula}</option>)}</select></label>
    <div className="rounded-xl bg-secondary/50 p-4"><p className="font-extrabold">{molecule.name} <span className="text-xs text-muted-foreground" dir="ltr">{molecule.formula}</span></p><p className="mt-2 text-xs leading-6">الهندسة: {molecule.geometry}</p><p className="mt-2 text-xs leading-6">عدد الذرات: {molecule.atoms.length} · أنواع الذرات: {[...new Set(molecule.atoms.map(a=>a.element))].join("، ")}</p><p className="mt-2 text-xs leading-6">{molecule.bondNote}</p></div>
    <div className="rounded-xl bg-secondary/50 p-4"><p className="font-extrabold">{compareMolecule.name} <span className="text-xs text-muted-foreground" dir="ltr">{compareMolecule.formula}</span></p><p className="mt-2 text-xs leading-6">الهندسة: {compareMolecule.geometry}</p><p className="mt-2 text-xs leading-6">عدد الذرات: {compareMolecule.atoms.length} · أنواع الذرات: {[...new Set(compareMolecule.atoms.map(a=>a.element))].join("، ")}</p><p className="mt-2 text-xs leading-6">{compareMolecule.bondNote}</p></div>
   </div>}
  </div>
  <div className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-secondary/40 p-4 text-xs leading-6 text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0 text-primary"/> النماذج تمثيلات تعليمية ثلاثية الأبعاد وليست على مقياس حقيقي لأحجام الذرات أو أطوال الروابط. تمثل الروابط المتعددة بخطوط متوازية، والبنزين برسم كيكوله مبسط؛ أما إلكترونات π فيه فهي موزعة على الحلقة.</div>
 </section>;
}
