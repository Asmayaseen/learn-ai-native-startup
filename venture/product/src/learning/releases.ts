export type CandidateState = "proposed" | "gated" | "approved" | "released" | "retired";

export interface ReleaseManifest {
  readonly releaseId: string;
  readonly companyId: string;
  readonly version: number;
  readonly candidateIds: readonly string[];
  readonly approvedBy: string;
  readonly privacyCanaryPassed: boolean;
  readonly createdAt: string;
}

export interface CompanyLearningBudget {
  companyId: string;
  monthlyBudgetUsd: number;
  spentUsd: number;
  consecutiveFailedDreams: number;
}

export class ReleaseManager {
  private releases = new Map<string, ReleaseManifest[]>(); // companyId -> immutable releases
  private activeRelease = new Map<string, ReleaseManifest>();
  private previousRelease = new Map<string, ReleaseManifest>();
  private canaryRelease = new Map<string, ReleaseManifest>();
  private budgets = new Map<string, CompanyLearningBudget>();

  createRelease(input: {
    companyId: string;
    candidateIds: string[];
    approvedBy: string;
    privacyCanaryPassed: boolean;
  }): ReleaseManifest {
    if (!input.privacyCanaryPassed) {
      throw new Error("PRIVACY_CANARY_FAILED: cannot promote release that failed Step 31 canary suite");
    }

    const history = this.releases.get(input.companyId) ?? [];
    const version = history.length + 1;
    const manifest: ReleaseManifest = Object.freeze({
      releaseId: `${input.companyId}-rel-v${version}`,
      companyId: input.companyId,
      version,
      candidateIds: Object.freeze([...input.candidateIds]),
      approvedBy: input.approvedBy,
      privacyCanaryPassed: true,
      createdAt: new Date().toISOString()
    });

    history.push(manifest);
    this.releases.set(input.companyId, history);

    if (!this.activeRelease.has(input.companyId)) {
      this.activeRelease.set(input.companyId, manifest);
    }
    return manifest;
  }

  startCanary(companyId: string, releaseId: string) {
    const history = this.releases.get(companyId) ?? [];
    const target = history.find((r) => r.releaseId === releaseId);
    if (!target) throw new Error("RELEASE_NOT_FOUND_FOR_COMPANY");
    this.canaryRelease.set(companyId, target);
  }

  // Deterministic ~1 in 10 routing (10% canary), strictly scoped to companyId
  selectReleaseForAssignment(companyId: string, assignmentIndex: number): ReleaseManifest {
    const canary = this.canaryRelease.get(companyId);
    if (canary && assignmentIndex % 10 === 0) {
      return canary;
    }
    const active = this.activeRelease.get(companyId);
    if (!active) throw new Error("NO_ACTIVE_RELEASE_FOR_COMPANY");
    return active;
  }

  // Compare canary autonomy rate against current; auto-rollback if worse
  evaluateCanary(companyId: string, currentAutonomy: number, canaryAutonomy: number): "PROMOTED" | "AUTO_ROLLED_BACK" {
    const canary = this.canaryRelease.get(companyId);
    const active = this.activeRelease.get(companyId);
    if (!canary || !active) throw new Error("CANARY_OR_ACTIVE_MISSING");

    if (canaryAutonomy < currentAutonomy) {
      this.canaryRelease.delete(companyId);
      return "AUTO_ROLLED_BACK";
    }
    this.previousRelease.set(companyId, active);
    this.activeRelease.set(companyId, canary);
    this.canaryRelease.delete(companyId);
    return "PROMOTED";
  }

  // Manual one-command rollback
  rollback(companyId: string): ReleaseManifest {
    const prev = this.previousRelease.get(companyId);
    if (!prev) throw new Error("NO_PREVIOUS_RELEASE_TO_ROLLBACK");
    this.activeRelease.set(companyId, prev);
    this.canaryRelease.delete(companyId);
    return prev;
  }

  getActiveRelease(companyId: string): ReleaseManifest | undefined {
    return this.activeRelease.get(companyId);
  }

  setBudget(budget: CompanyLearningBudget) {
    this.budgets.set(budget.companyId, budget);
  }

  canRunDream(companyId: string): { allowed: boolean; reason: string } {
    const b = this.budgets.get(companyId);
    if (!b) return { allowed: false, reason: "BUDGET_NOT_CONFIGURED" };
    if (b.spentUsd >= b.monthlyBudgetUsd) return { allowed: false, reason: "LEARNING_BUDGET_EXHAUSTED" };
    if (b.consecutiveFailedDreams >= 3) return { allowed: false, reason: "THREE_FAILED_DREAMS_STOP_RULE" };
    return { allowed: true, reason: "WITHIN_BUDGET" };
  }
}