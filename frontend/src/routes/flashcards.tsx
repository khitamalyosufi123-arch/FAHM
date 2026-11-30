import { createFileRoute } from "@tanstack/react-router";
import { FlashcardsPage } from "@/components/sections/FlashcardsPage";
export const Route=createFileRoute("/flashcards")({head:()=>({meta:[{title:"بطاقات المراجعة | فَهْم"}]}),component:FlashcardsPage});
