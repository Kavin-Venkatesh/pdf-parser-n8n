export function extractTransactions(text) {
  const lines = text.split("\n");
  const transactions = [];
  const cleanNumber = (num) => num ? parseFloat(num.replace(/,/g, '')) : 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Skip empty lines and headers
    if (!line.trim() || line.includes("Statement of A/c") || line.includes("Txn") || line.includes("B/F") || !line.includes("/")) {
      continue;
    }

    // Check if line starts with a date
    const dateRegex = /^(\d{1,2}\/\d{1,2}\/\d{4})/;
    const dateMatch = line.match(dateRegex);

    if (dateMatch) {
      
      // Use regex to extract all the fields precisely
      // Pattern: Date ValueDate BrnCode Description RefNo Amount Balance
      const transactionRegex = /^(\d{1,2}\/\d{1,2}\/\d{4})\s+(\d{1,2}\/\d{1,2}\/\d{4})\s+(\d+)\s+(.+?)\s+(\d+)\s+([\d,]+\.?\d*)\s+([\d,]+\.?\d*)$/;
      
      const match = line.match(transactionRegex);
      
      if (match) {
        const txnDate = match[1];
        const valueDate = match[2];
        const brnCode = match[3];
        const description = match[4];
        const refNo = match[5];
        const amount = cleanNumber(match[6]);
        const balance = cleanNumber(match[7]);

        const isCredit = description.includes("CR");
        const isDebit = description.includes("DR");

        const debit = (isDebit && amount > 0) ? amount : 0;
        const credit = (isCredit && amount > 0) ? amount : 0;

        transactions.push({
          date: txnDate,
          description: description.trim(),
          debit: debit,
          credit: credit,
          balance: balance
        });
      } else {
        // Alternative: split by spaces and reconstruct
        const parts = line.split(/\s+/);
      }
    }
  }
  return transactions;
}