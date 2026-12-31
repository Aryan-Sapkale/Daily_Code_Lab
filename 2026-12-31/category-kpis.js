// AI-assisted practice: aggregate synthetic orders by category.
// Run: node 2026-12-31/category-kpis.js
// Calculates category revenue, order count and average order value.
function categoryKPIs(orders) {
  const totals = new Map();
  for (const {category, amount} of orders) {
    if (typeof category !== "string" || !category.trim() || !Number.isFinite(amount) || amount < 0) continue;
    const key = category.trim().toLowerCase(), t = totals.get(key) ?? { orders: 0, revenue: 0 };
    t.orders += 1; t.revenue += amount; totals.set(key,t);
  }
  return [...totals.entries()].map(([category,t])=>({
    category, orders: t.orders, revenue: t.revenue, averageOrder: t.revenue/t.orders
  })).sort((a,b)=>b.revenue-a.revenue);
}
const result = categoryKPIs([{category:"Books",amount:120},{category:"books",amount:80},{category:"Tech",amount:300},{category:"Tech",amount:NaN}]);
if(result.length!==2 || result[0].category!=="tech" || result[1].revenue!==200 || result[1].averageOrder!==100) throw Error("KPI test failed");
console.table(result);
