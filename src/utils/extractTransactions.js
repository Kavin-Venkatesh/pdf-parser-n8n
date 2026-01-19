export function extractTransactions(text) {
  const lines = text.split("\n");
  const transactions = [];

  for (const line of lines) {
    const match = line.match(
      /(\d{1,2}[-\/\.]\d{1,2}[-\/\.]\d{4})\s+(.+?)\s+([\d,]+\.?\d{0,2})?[\s]+([\d,]+\.?\d{0,2})?[\s]+([\d,]+\.?\d{0,2})/
    );

    if (match) {
      const cleanNumber = (num) => num ? parseFloat(num.replace(/,/g, '')) : 0;

      transactions.push({
        date: match[1],
        description: match[2].trim(),
        debit: cleanNumber(match[3]),
        credit: cleanNumber(match[4]),
        balance: cleanNumber(match[5])
      });
    }
  }

  return transactions;
}