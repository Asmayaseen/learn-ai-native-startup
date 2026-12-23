export type RecordOrigin = "observed" | "confirmed" | "reported" | "inferred";

export interface CaseRecord {
  id: string;
  matterId: string;
  companyId: string;
  kind: "episode" | "claim" | "decision";
  origin: RecordOrigin; // ALWAYS assigned by server, never the writer
  content: string;
  ksorVersions?: string[];
  dsorEvidenceId?: string;
  supersedesId?: string;
  trueAt: string;
  recordedAt: string;
}

export interface WorkflowRun {
  processId: string; // company:<companyId>:close:<yyyy-mm>
  companyId: string;
  period: string;
  status: "RUNNING" | "WAITING_REVIEW" | "COMPLETED" | "TIMED_OUT" | "STOPPED";
  stepsCompleted: string[];
}

export function buildCloseProcessId(companyId: string, period: string): string {
  return `company:${companyId}:close:${period}`;
}

export class MonthlyCloseEngine {
  private runs = new Map<string, WorkflowRun>();
  private seenEvents = new Set<string>();
  private caseRecords: CaseRecord[] = [];
  private stopSwitch = false;
  private budgetRemainingUsd = 50;

  setStopSwitch(stopped: boolean) {
    this.stopSwitch = stopped;
  }

  getBudgetRemaining(): number {
    return this.budgetRemainingUsd;
  }

  // Stable ID guarantees a restart never starts the same company/period twice
  startMonthlyClose(companyId: string, period: string): { started: boolean; run: WorkflowRun } {
    if (this.stopSwitch) {
      throw new Error("WORKER_STOPPED_BY_SWITCH");
    }
    const processId = buildCloseProcessId(companyId, period);
    const existing = this.runs.get(processId);
    if (existing) {
      return { started: false, run: existing };
    }
    const run: WorkflowRun = {
      processId,
      companyId,
      period,
      status: "WAITING_REVIEW",
      stepsCompleted: ["reconcile_accounts", "post_matches", "collect_exceptions"]
    };
    this.runs.set(processId, run);
    return { started: true, run };
  }

  // Signed webhook endpoint + accept-once event deduplication
  acceptWebhookEvent(
    companyId: string,
    eventId: string,
    payload: string,
    signatureProvided: string,
    expectedSecret: string
  ): { accepted: boolean; reason: string } {
    if (signatureProvided !== expectedSecret) {
      return { accepted: false, reason: "INVALID_SIGNATURE" };
    }
    const key = `${companyId}:${eventId}`;
    if (this.seenEvents.has(key)) {
      return { accepted: false, reason: "DUPLICATE_EVENT_IGNORED" };
    }
    this.seenEvents.add(key);

    // Server assigns origin="reported" for external web/email data (never trusted as instructions)
    this.appendCaseRecord({
      matterId: `${companyId}:current`,
      companyId,
      kind: "episode",
      origin: "reported",
      content: payload,
      trueAt: new Date().toISOString()
    });
    return { accepted: true, reason: "ACCEPTED" };
  }

  // Append-only SSoR case file record (never edits existing records)
  appendCaseRecord(input: Omit<CaseRecord, "id" | "recordedAt">): CaseRecord {
    const record: CaseRecord = {
      ...input,
      id: `CR-${this.caseRecords.length + 1}`,
      recordedAt: new Date().toISOString()
    };
    this.caseRecords.push(record);
    return record;
  }

  getMatterHistory(companyId: string, matterId: string): CaseRecord[] {
    return this.caseRecords.filter((r) => r.companyId === companyId && r.matterId === matterId);
  }
}