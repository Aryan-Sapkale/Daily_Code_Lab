// AI-assisted practice example: descriptive statistics on a synthetic dataset.
// Run: node 2026-12-31/summary-statistics.js
// Mean, median and IQR reveal central tendency and spread.
function quantile(sorted, p) {
  const index = (sorted.length - 1) * p;
  const low = Math.floor(index), high = Math.ceil(index);
  return sorted[low] + (sorted[high] - sorted[low]) * (index - low);
}
function describe(values) {
  const sorted = values.filter(Number.isFinite).slice().sort((a,b) => a-b);
  if (!sorted.length) return null;
  const mean = sorted.reduce((sum, x) => sum + x, 0) / sorted.length;
  const q1 = quantile(sorted, 0.25), q3 = quantile(sorted, 0.75);
  return { count: sorted.length, min: sorted[0], max: sorted[sorted.length-1],
    mean, median: quantile(sorted, 0.5), iqr: q3-q1 };
}
const sales = [20, 25, 30, 35, 90, NaN];
const summary = describe(sales);
if (summary.count !== 5 || summary.mean !== 40 || summary.median !== 30 ||
    summary.iqr !== 10 || describe([]) !== null) throw new Error("Statistics test failed");
console.log(summary);
