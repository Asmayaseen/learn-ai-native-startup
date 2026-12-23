export interface DocumentPassage {
  id: string;
  orgId: string | "GLOBAL_KSOR";
  sourceKind: "customer_policy" | "ksor_rule";
  document: string;
  line: number;
  version?: string;
  admitted?: boolean; // KSoR rules only: drafts are NEVER searchable
  text: string;
}

export interface SearchHit {
  document: string;
  line: number;
  version?: string;
  sourceKind: "customer_policy" | "ksor_rule";
  quote: string;
  score: number;
}

export interface SearchResponse {
  abstained: boolean;
  answer: string;
  hits: SearchHit[];
}

const DEFAULT_THRESHOLD = 0.25;
const STOP_WORDS = new Set(["can", "the", "and", "for", "with", "what", "how", "are", "our", "this", "that", "from"]);

// Deterministic lexical + synonym score for CI (stands in for pgvector bge-m3 + full-text hybrid)
function scorePassage(query: string, text: string): number {
  const qTokens = query
    .toLowerCase()
    .split(/[^a-z0-9-]+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));
  const tLower = text.toLowerCase();
  if (qTokens.length === 0) return 0;

  let matches = 0;
  for (const tok of qTokens) {
    if (tLower.includes(tok)) {
      matches++;
    } else if ((tok === "fuel" || tok === "van") && tLower.includes("vehicle")) {
      matches += 0.9;
    } else if (tok === "phone" && tLower.includes("mobile")) {
      matches += 0.9;
    }
  }
  return Number((matches / qTokens.length).toFixed(2));
}

export class HybridSearchIndex {
  private passages = new Map<string, DocumentPassage>();

  // Idempotent ingest keyed by orgId + document + line
  ingestPassage(p: DocumentPassage): boolean {
    const key = `${p.orgId}:${p.document}:${p.line}`;
    if (this.passages.has(key)) return false;
    this.passages.set(key, p);
    return true;
  }

  search(
    orgId: string,
    query: string,
    threshold = DEFAULT_THRESHOLD
  ): SearchResponse {
    const candidates = [...this.passages.values()].filter((p) => {
      // Strictly tenant-isolated OR globally admitted KSoR rules only (never drafts!)
      if (p.sourceKind === "ksor_rule") {
        return p.admitted === true;
      }
      return p.orgId === orgId;
    });

    const scored: SearchHit[] = candidates
      .map((p) => ({
        document: p.document,
        line: p.line,
        version: p.version,
        sourceKind: p.sourceKind,
        quote: p.text,
        score: scorePassage(query, p.text)
      }))
      .filter((h) => h.score >= threshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (scored.length === 0) {
      return {
        abstained: true,
        answer: "The documents do not answer this question. Would you like to ask the accountant/reviewer?",
        hits: []
      };
    }

    const top = scored[0];
    const cite = top.version ? `${top.document} (${top.version}), line ${top.line}` : `${top.document}, line ${top.line}`;
    return {
      abstained: false,
      answer: `According to ${cite}: "${top.quote}"`,
      hits: scored
    };
  }
}