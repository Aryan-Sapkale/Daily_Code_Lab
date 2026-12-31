// AI-assisted practice: moving average for a synthetic daily metric.
// Run: node 2026-12-31/moving-average.js
// A trailing window smooths day-to-day variation without using future observations.
function movingAverage(values, window) {
  if(!Number.isInteger(window) || window<1) throw new RangeError("Window must be a positive integer");
  if(values.some(v=>!Number.isFinite(v))) throw new TypeError("Expected finite numbers");
  let sum=0;
  return values.map((value,i)=>{
    sum+=value;
    if(i>=window) sum-=values[i-window];
    return i>=window-1 ? sum/window : null;
  });
}
const values=[12,15,9,21,18,24];
const average=movingAverage(values,3);
if(JSON.stringify(average)!==JSON.stringify([null,null,12,15,16,21])) throw Error("Moving-average test failed");
if(JSON.stringify(movingAverage([4],2))!==JSON.stringify([null])) throw Error("Short-series test failed");
console.table(values.map((value,i)=>({day:i+1,value,average:average[i]})));
