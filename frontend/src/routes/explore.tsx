import { createFileRoute } from "@tanstack/react-router";
import { ExplorePage } from "@/components/sections/ExplorePage";
export const Route=createFileRoute("/explore")({head:()=>({meta:[{title:"استكشف الكيمياء | فَهْم"}]}),component:ExplorePage});
