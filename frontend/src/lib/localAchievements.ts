const KEY="fahm-local-achievements-v1";
const EVENT="fahm-achievements-updated";
type Stats={dailyCorrect:number;problemCorrect:number;exploredIds:number[];elementsExplored:number};
const empty:Stats={dailyCorrect:0,problemCorrect:0,exploredIds:[],elementsExplored:0};
export function getLocalLearningStats():Stats{if(typeof window==="undefined")return empty;try{const parsed=JSON.parse(localStorage.getItem(KEY)||"{}");const ids=Array.isArray(parsed.exploredIds)?parsed.exploredIds.filter((n:unknown)=>Number.isInteger(n)):[];return {...empty,...parsed,exploredIds:ids,elementsExplored:ids.length};}catch{return empty;}}
function save(stats:Stats){localStorage.setItem(KEY,JSON.stringify(stats));window.dispatchEvent(new Event(EVENT));}
export function recordLocalCorrectAnswer(kind:"daily"|"problem"){if(typeof window==="undefined")return;const stats=getLocalLearningStats();if(kind==="daily")stats.dailyCorrect+=1;else stats.problemCorrect+=1;save(stats);}
export function recordLocalElementExplored(id:number){if(typeof window==="undefined")return;const stats=getLocalLearningStats();if(!stats.exploredIds.includes(id)){stats.exploredIds.push(id);save(stats);}}
export const LOCAL_ACHIEVEMENTS_EVENT=EVENT;
