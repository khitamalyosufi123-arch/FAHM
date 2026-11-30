import { createFileRoute } from "@tanstack/react-router";
import { AchievementsPage } from "@/components/sections/AchievementsPage";
export const Route=createFileRoute("/achievements")({head:()=>({meta:[{title:"إنجازاتي وأوسمتي | فَهْم"}]}),component:AchievementsPage});
