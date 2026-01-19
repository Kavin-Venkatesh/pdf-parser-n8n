export function categorizeTransaction(description) {
  const d = description.toLowerCase();

  if (d.includes("swiggy") || d.includes("zomato")) return "Food";
  if (d.includes("amazon") || d.includes("flipkart")) return "Shopping";
  if (d.includes("uber") || d.includes("ola")) return "Travel";
  if (d.includes("electric") || d.includes("recharge")) return "Bills";
  if (d.includes("sip") || d.includes("mutual") || d.includes("zerodha")) return "Investment";
  if (d.includes("salary")) return "Income";

  return "Others";
}
