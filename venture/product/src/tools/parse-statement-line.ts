export interface ParsedStatementLine {
  date: string;
  description: string;
  amountCents: number;
  modelCallsUsed: 0;
}

// Replaces repeated LLM parsing for standard "YYYY-MM-DD|DESCRIPTION|AMOUNT" bank lines
export function parseStatementLine(rawLine: string): ParsedStatementLine {
  const parts = rawLine.trim().split("|");
  if (parts.length !== 3) {
    throw new Error("INVALID_STATEMENT_LINE_FORMAT");
  }
  const [date, desc, amtRaw] = parts.map((p) => p.trim());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error("INVALID_DATE_FORMAT");
  }
  const numeric = Number(amtRaw.replace(/,/g, ""));
  if (!Number.isFinite(numeric)) {
    throw new Error("INVALID_AMOUNT_FORMAT");
  }
  return {
    date,
    description: desc,
    amountCents: Math.round(numeric * 100),
    modelCallsUsed: 0
  };
}