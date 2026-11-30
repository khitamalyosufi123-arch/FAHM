import { createFileRoute } from "@tanstack/react-router";
import { ProblemArenaPage } from "@/components/sections/ProblemArenaPage";
export const Route=createFileRoute("/problem-arena")({head:()=>({meta:[{title:"ساحة حل المسائل | فَهْم"}]}),component:ProblemArenaPage});
