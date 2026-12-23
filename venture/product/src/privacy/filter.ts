export type PrivacyLabel =
  | "private_person"
  | "private_address"
  | "private_email"
  | "private_phone"
  | "private_url"
  | "private_date"
  | "account_number"
  | "secret";

export interface DetectedSpan {
  label: PrivacyLabel;
  value: string;
  start: number;
  end: number;
}

export class PrivacyModule {
  private mappings = new Map<string, Map<string, string>>(); // companyId -> (placeholder -> original)
  private filterAvailable = true;

  setFilterAvailable(available: boolean) {
    this.filterAvailable = available;
  }

  // Hybrid detection: fixed-format rules for emails, phones, account numbers, and known secret patterns
  detect(text: string): DetectedSpan[] {
    if (!this.filterAvailable) {
      throw new Error("PRIVACY_FILTER_UNAVAILABLE: failing closed");
    }

    const spans: DetectedSpan[] = [];
    const patterns: { label: PrivacyLabel; regex: RegExp }[] = [
      { label: "private_email", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
      { label: "account_number", regex: /\b\d{4}-\d{4}-\d{4}\b/g },
      { label: "private_phone", regex: /\b(?:\+92|0)?\d{3}[\s-]?\d{4,7}\b/g },
      { label: "secret", regex: /\bsk-[a-zA-Z0-9]{10,}\b/g }
    ];

    for (const p of patterns) {
      let match: RegExpExecArray | null;
      while ((match = p.regex.exec(text)) !== null) {
        spans.push({
          label: p.label,
          value: match[0],
          start: match.index,
          end: match.index + match[0].length
        });
      }
    }
    return spans.sort((a, b) => a.start - b.start);
  }

  mask(text: string): string {
    const spans = this.detect(text);
    let out = text;
    // Replace from end to start so indices stay valid
    for (let i = spans.length - 1; i >= 0; i--) {
      const s = spans[i];
      out = out.slice(0, s.start) + `[${s.label.toUpperCase()}]` + out.slice(s.end);
    }
    return out;
  }

  maskAndRestore(companyId: string, text: string): { maskedText: string; placeholders: string[] } {
    const spans = this.detect(text);
    if (!this.mappings.has(companyId)) {
      this.mappings.set(companyId, new Map());
    }
    const companyMap = this.mappings.get(companyId)!;
    const placeholders: string[] = [];

    let out = text;
    for (let i = spans.length - 1; i >= 0; i--) {
      const s = spans[i];
      const token = `[[${s.label.toUpperCase()}_${i + 1}]]`;
      companyMap.set(token, s.value);
      placeholders.push(token);
      out = out.slice(0, s.start) + token + out.slice(s.end);
    }
    return { maskedText: out, placeholders };
  }

  // Strictly tenant-scoped restoration in code (never through the model)
  restore(companyId: string, text: string): string {
    const companyMap = this.mappings.get(companyId);
    if (!companyMap) return text;
    let out = text;
    for (const [token, original] of companyMap.entries()) {
      out = out.split(token).join(original);
    }
    return out;
  }

  deleteCompanyMappings(companyId: string) {
    this.mappings.delete(companyId);
  }
}