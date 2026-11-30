import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Box } from "lucide-react";
import { BackHomeLink } from "@/components/common/BackHomeLink";
import { PageHeader } from "@/components/common/PageHeader";
import { BasicsModels } from "@/components/lab/BasicsModels";

const MoleculeExplorer = lazy(() => import("@/components/lab/MoleculeExplorer").then(module => ({ default: module.MoleculeExplorer })));

function MoleculeFallback(){
 return <div className="container-page pb-12"><div className="grid min-h-72 place-items-center rounded-2xl border border-border bg-lab-dots p-6 text-center"><div><Box className="mx-auto size-9 animate-pulse text-primary"/><p className="mt-3 text-sm font-bold">جارٍ تجهيز النماذج الجزيئية ثلاثية الأبعاد…</p><p className="mt-1 text-xs text-muted-foreground">قد يستغرق التحميل لحظات على الهاتف.</p></div></div></div>;
}

export function LabPage(){
 return <>
  <PageHeader eyebrow="قسم تفاعلي" title="المختبر التفاعلي" subtitle="Interactive Chemistry Lab" description="استكشف التراكيب الجزيئية ثلاثية الأبعاد، ودوّر النماذج، وتعرّف إلى الذرات والروابط من خلال التفاعل المباشر." icon={Box} actions={<BackHomeLink/>}/>
  <BasicsModels/>
  <ClientOnly fallback={<MoleculeFallback/>}><Suspense fallback={<MoleculeFallback/>}><MoleculeExplorer/></Suspense></ClientOnly>
 </>;
}
