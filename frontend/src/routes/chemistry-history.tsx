import { createFileRoute } from "@tanstack/react-router";
import { ChemistryHistoryPage } from "@/components/sections/ChemistryHistoryPage";
export const Route=createFileRoute("/chemistry-history")({
 head:()=>({meta:[{title:"تاريخ الكيمياء | فَهْم"},{name:"description",content:"خط زمني تفاعلي لتطور علم الكيمياء والعلماء وإسهاماتهم."}]}),
 component:ChemistryHistoryPage,
});
