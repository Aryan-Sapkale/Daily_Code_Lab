// AI-assisted practice: enrich synthetic order rows with customer information.
// Run: node 2027-01-02/enrich-orders.js
// Goal: implement a left join with Map; keep unmatched rows for QA.
// Exercise: add a city filter and track the percentage of unmatched orders.
function enrichOrders(orders, customers) {
  const lookup = new Map();
  for (const customer of customers) {
    if (lookup.has(customer.id)) throw new Error("Duplicate customer ID: " + customer.id);
    lookup.set(customer.id, customer);
  }
  return orders.map(order => {
    const customer = lookup.get(order.customerId);
    return {
      ...order,
      city: customer?.city ?? null,
      hasCustomer: customer !== undefined
    };
  });
}

const orders = [
  { orderId: "O1", customerId: 101, amount: 1200 },
  { orderId: "O2", customerId: 102, amount: 500 },
  { orderId: "O3", customerId: 999, amount: 900 }
];
const customers = [{ id: 101, city: "Pune" }, { id: 102, city: "Jalgaon" }];
const joined = enrichOrders(orders, customers);
if (joined.length !== 3 || joined[0].city !== "Pune" ||
    joined[1].city !== "Jalgaon" || joined[2].hasCustomer !== false ||
    joined[2].city !== null || joined[2].amount !== 900) {
  throw new Error("Left join check failed");
}
let rejectedDuplicate = false;
try { enrichOrders([], [{id: 1}, {id: 1}]); }
catch (err) { rejectedDuplicate = /Duplicate customer ID/.test(err.message); }
if (!rejectedDuplicate) throw new Error("Expected duplicate customer ID to be rejected");
console.table(joined);
console.log("All join checks passed.");
