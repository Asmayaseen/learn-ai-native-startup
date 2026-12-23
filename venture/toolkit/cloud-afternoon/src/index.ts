export interface NoteRow {
  company_id: string;
  body: string;
}

// Simulated RLS filter matching PostgreSQL policy:
// USING (company_id = current_setting('app.company_id', true))
export function queryNotesWithRls(
  allRows: NoteRow[],
  currentCompanyId: string | null,
  requestedCompanyFilter?: string,
  rlsForced = true
): NoteRow[] {
  if (!rlsForced) {
    return requestedCompanyFilter
      ? allRows.filter((r) => r.company_id === requestedCompanyFilter)
      : allRows;
  }

  // No company set -> return nothing (never everything)
  if (!currentCompanyId) return [];

  // RLS filters to currentCompanyId first, then applies any caller WHERE filter
  return allRows.filter((row) => {
    const allowedByPolicy = row.company_id === currentCompanyId;
    const matchesCallerFilter = requestedCompanyFilter ? row.company_id === requestedCompanyFilter : true;
    return allowedByPolicy && matchesCallerFilter;
  });
}

// In-memory Durable Object counter simulation per company name
const counters = new Map<string, number>();

export function incrementCompanyCounter(company: string): { company: string; count: number } {
  const key = `company:${company}`;
  const next = (counters.get(key) ?? 0) + 1;
  counters.set(key, next);
  return { company, count: next };
}