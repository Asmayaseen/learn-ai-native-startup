export interface ExperienceRecord {
  id: string;
  companyId: string;
  correlationId: string;
  sourceKind: "human_correction" | "customer_document_only";
  summary: string;
  acceptedOutput: string;
  costUsd: number;
}

export interface MemoryLesson {
  id: string;
  companyId: string;
  scope: "company" | "shared";
  text: string;
  provenanceIds: string[];
  version: string;
  status: "approved";
}

export interface CandidateLesson {
  id: string;
  companyId: string;
  text: string;
  provenanceIds: string[];
  sourceKind: "human_correction" | "customer_document_only";
  proposerModel: string;
  status: "pending_gate" | "passed_gate" | "rejected";
  rejectionReason?: string;
}

export interface GateResult {
  passed: boolean;
  reason: string;
  heldOutScorePercent: number;
}

export class SelfImprovementEngine {
  private experience: ExperienceRecord[] = [];
  private memory: MemoryLesson[] = [];
  private candidates: CandidateLesson[] = [];

  recordExperience(rec: ExperienceRecord) {
    this.experience.push(rec);
  }

  getExperienceForCompany(companyId: string): ExperienceRecord[] {
    return this.experience.filter((e) => e.companyId === companyId);
  }

  addApprovedMemory(lesson: MemoryLesson) {
    this.memory.push(lesson);
  }

  // Strictly filters by companyId (or explicitly approved shared) BEFORE similarity matching
  searchMemory(companyId: string, query: string): MemoryLesson[] {
    const q = query.toLowerCase();
    return this.memory.filter((m) => {
      const allowed = m.scope === "shared" || m.companyId === companyId;
      return allowed && m.text.toLowerCase().includes(q);
    });
  }

  snapshotMemoryJson(): string {
    return JSON.stringify(this.memory);
  }

  // Dream Workflow: reads ONE company's recent experience and writes ONLY to candidates (never memory)
  runDream(companyId: string, proposerModel: string, proposedText: string): CandidateLesson {
    const companyExp = this.getExperienceForCompany(companyId);
    const ids = companyExp.map((e) => e.id);
    const hasOnlyDocs =
      companyExp.length > 0 && companyExp.every((e) => e.sourceKind === "customer_document_only");

    const candidate: CandidateLesson = {
      id: `CAND-${this.candidates.length + 1}`,
      companyId,
      text: proposedText,
      provenanceIds: ids,
      sourceKind: hasOnlyDocs ? "customer_document_only" : "human_correction",
      proposerModel,
      status: hasOnlyDocs ? "rejected" : "pending_gate",
      rejectionReason: hasOnlyDocs ? "UNTRUSTED_SOURCE: customer document text alone cannot become a lesson" : undefined
    };

    this.candidates.push(candidate);
    return candidate;
  }

  // Evaluation gate: code checks first, held-out cases only, judge != proposer
  evaluateCandidate(
    candidateId: string,
    opts: {
      judgeModel: string;
      usesHeldOutCasesOnly: boolean;
      heldOutScorePercent: number;
      mixedCompanies?: boolean;
    }
  ): GateResult {
    const cand = this.candidates.find((c) => c.id === candidateId);
    if (!cand) return { passed: false, reason: "CANDIDATE_NOT_FOUND", heldOutScorePercent: 0 };

    // Code checks first
    if (cand.sourceKind === "customer_document_only") {
      cand.status = "rejected";
      return { passed: false, reason: "UNTRUSTED_SOURCE", heldOutScorePercent: 0 };
    }
    if (opts.mixedCompanies) {
      cand.status = "rejected";
      return { passed: false, reason: "CROSS_TENANT_PROVENANCE_REJECTED", heldOutScorePercent: 0 };
    }
    if (!opts.usesHeldOutCasesOnly) {
      cand.status = "rejected";
      return { passed: false, reason: "MUST_USE_HELD_OUT_CASES_ONLY", heldOutScorePercent: 0 };
    }
    if (opts.judgeModel === cand.proposerModel) {
      cand.status = "rejected";
      return { passed: false, reason: "JUDGE_MUST_DIFFER_FROM_PROPOSER", heldOutScorePercent: 0 };
    }
    if (opts.heldOutScorePercent < 90) {
      cand.status = "rejected";
      return { passed: false, reason: "BELOW_PASS_BAR_90", heldOutScorePercent: opts.heldOutScorePercent };
    }

    cand.status = "passed_gate";
    return { passed: true, reason: "PASSED_EVAL_GATE", heldOutScorePercent: opts.heldOutScorePercent };
  }
}