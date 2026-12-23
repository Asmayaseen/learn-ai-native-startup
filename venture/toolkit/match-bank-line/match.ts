export interface BankLine {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  currency: string;
  reference?: string;
  description: string;
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  currency: string;
  reference?: string;
  description: string;
  alreadyMatched?: boolean;
}

export type MatchResult =
  | { status: "matched"; transactionId: string; reason: string }
  | { status: "no_match"; reason: string }
  | { status: "ambiguous"; candidateIds: string[]; reason: string };

function diffDays(dateA: string, dateB: string): number {
  const msA = Date.parse(`${dateA}T00:00:00Z`);
  const msB = Date.parse(`${dateB}T00:00:00Z`);
  return Math.abs(msA - msB) / (1000 * 60 * 60 * 24);
}

function normalizeRef(ref?: string): string {
  return (ref ?? "").trim().toLowerCase();
}

export function matchBankLine(
  line: BankLine,
  transactions: Transaction[],
  businessCurrency: string
): MatchResult {
  if (line.currency !== businessCurrency) {
    return { status: "no_match", reason: "Foreign currency requires manual conversion" };
  }

  const candidates = transactions.filter((tx) => {
    if (tx.alreadyMatched) return false;
    if (tx.currency !== businessCurrency) return false;
    if (tx.amount !== line.amount) return false;
    return diffDays(line.date, tx.date) <= 3;
  });

  if (candidates.length === 0) {
    return { status: "no_match", reason: "No matching transaction found within 3 days" };
  }

  if (candidates.length === 1) {
    return {
      status: "matched",
      transactionId: candidates[0].id,
      reason: "Unique exact amount and date match"
    };
  }

  const lineRef = normalizeRef(line.reference);
  if (lineRef) {
    const refMatches = candidates.filter((tx) => normalizeRef(tx.reference) === lineRef);
    if (refMatches.length === 1) {
      return {
        status: "matched",
        transactionId: refMatches[0].id,
        reason: "Tie broken by matching reference"
      };
    }
  }

  return {
    status: "ambiguous",
    candidateIds: candidates.map((tx) => tx.id),
    reason: "Multiple transactions match amount and date"
  };
}