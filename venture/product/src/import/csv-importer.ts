export interface ImportedRow {
  date: string;
  description: string;
  amount: string;
  currency: string;
}

export interface ImportResult {
  accepted: ImportedRow[];
  rejected: { line: number; reason: string }[];
}

export function validateBankImport(rows: Partial<ImportedRow>[]): ImportResult {
  const accepted: ImportedRow[] = [];
  const rejected: { line: number; reason: string }[] = [];

  rows.forEach((row, idx) => {
    const line = idx + 1;
    if (!row.date || !/^\d{4}-\d{2}-\d{2}$/.test(row.date)) {
      rejected.push({ line, reason: "Invalid or missing date (expected YYYY-MM-DD)." });
      return;
    }
    if (!row.description || row.description.trim().length === 0) {
      rejected.push({ line, reason: "Missing transaction description." });
      return;
    }
    if (!row.amount || Number.isNaN(Number(row.amount))) {
      rejected.push({ line, reason: "Malformed or non-numeric amount." });
      return;
    }
    if (!row.currency || row.currency.trim().length !== 3) {
      rejected.push({ line, reason: "Missing or invalid 3-letter currency code." });
      return;
    }
    accepted.push({
      date: row.date,
      description: row.description.trim(),
      amount: row.amount.trim(),
      currency: row.currency.trim().toUpperCase()
    });
  });

  return { accepted, rejected };
}