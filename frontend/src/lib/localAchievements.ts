const KEY="fahm-local-achievements-v1";
const EVENT="fahm-achievements-updated";
type Stats={dailyCorrect:number;problemCorrect:number;elementsExplored:number};
const empty:Stats={dailyCorrect:0,problemCorrect:0,elementsExplored:0};
export function getLocalLearningStats():Stats{
 if(typeof window==="undefined")return empty;
 try{const parsed=JSON.parse(localStorage.getItem(KEY)||"{}");return {...empty,...parsed};}catch{return empty;}
}
function update(key:keyof Stats){if(typeof window==="undefined")return;const stats=getLocalLearningStats();stats[key]+=1;localStorage.setItem(KEY,JSON.stringify(stats));window.dispatchEvent(new Event(EVENT));}
export function recordLocalCorrectAnswer(kind:"daily"|"problem"){update(kind==="daily"?"dailyCorrect":"problemCorrect");}
export function recordLocalElementExplored(){update("elementsExplored");}
export const LOCAL_ACHIEVEMENTS_EVENT=EVENT;
