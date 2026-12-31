// AI-assisted practice example: cleaning a small synthetic sales dataset.
// Run: node 2026-12-31/clean-sales.js
// Goal: normalize fields, reject invalid records and remove duplicate IDs.
function cleanSales(rows) {
  const seen = new Set();
  const result = [];
  for (const row of rows) {
    const id = String(row.id ?? "").trim();
    const city = String(row.city ?? "").trim().toLowerCase();
    const amount = typeof row.amount === "number" ? row.amount :
      typeof row.amount === "string" && row.amount.trim() !== "" ? Number(row.amount) : NaN;
    if (!id || !city || !Number.isFinite(amount) || amount < 0 || seen.has(id)) continue;
    seen.add(id);
    result.push({ id, city, amount });
  }
  return result;
}
const input = [
  { id: " 101 ", city: " Pune ", amount: "250" },
  { id: "101", city: "PUNE", amount: 250 },
  { id: "102", city: "Mumbai", amount: 175.5 },
  { id: "103", city: "Pune", amount: "" },
  { id: "104", city: "", amount: 85 },
  { id: "105", city: "Nashik", amount: -5 }
];
const cleaned = cleanSales(input);
if (cleaned.length !== 2 || cleaned[0].id !== "101" ||
    cleaned[0].city !== "pune" || cleaned[0].amount !== 250 ||
    cleaned[1].amount !== 175.5) throw new Error("Cleaning test failed");
console.table(cleaned);
