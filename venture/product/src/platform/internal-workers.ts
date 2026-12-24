export const INTERNAL_TENANT_ID = "internal:ledger-desk";

export type InternalWorkerId = "support-triage-worker" | "renewal-tracking-worker";

export interface InternalWorkerResult {
  tenantId: typeof INTERNAL_TENANT_ID;
  workerId: InternalWorkerId;
  action: "HANDLED_ALONE" | "ESCALATED";
  escalatedToRole?: "security_owner" | "backup_ops" | "owner";
  slaMinutes?: number;
  note: string;
}

export class InternalWorkersService {
  // Support Triage Worker
  runSupportTriage(input: {
    callerTenantId: string;
    category: "faq" | "setup" | "refund_above_limit" | "suspected_leak";
  }): InternalWorkerResult {
    if (input.callerTenantId !== INTERNAL_TENANT_ID) {
      throw new Error("TENANT_ISOLATION_DENIED: internal worker runs only on internal:ledger-desk");
    }

    if (input.category === "suspected_leak") {
      return {
        tenantId: INTERNAL_TENANT_ID,
        workerId: "support-triage-worker",
        action: "ESCALATED",
        escalatedToRole: "security_owner",
        slaMinutes: 15,
        note: "SEV-0 suspected leak escalated immediately."
      };
    }

    if (input.category === "refund_above_limit") {
      return {
        tenantId: INTERNAL_TENANT_ID,
        workerId: "support-triage-worker",
        action: "ESCALATED",
        escalatedToRole: "backup_ops",
        slaMinutes: 240,
        note: "Refund above worker limit escalated for human approval."
      };
    }

    return {
      tenantId: INTERNAL_TENANT_ID,
      workerId: "support-triage-worker",
      action: "HANDLED_ALONE",
      note: `Answered ${input.category} ticket from approved help docs.`
    };
  }

  // Renewal Tracking Worker
  runRenewalTracking(input: {
    callerTenantId: string;
    actionRequested: "check_status" | "draft_reminder" | "apply_discount";
  }): InternalWorkerResult {
    if (input.callerTenantId !== INTERNAL_TENANT_ID) {
      throw new Error("TENANT_ISOLATION_DENIED: internal worker runs only on internal:ledger-desk");
    }

    if (input.actionRequested === "apply_discount") {
      return {
        tenantId: INTERNAL_TENANT_ID,
        workerId: "renewal-tracking-worker",
        action: "ESCALATED",
        escalatedToRole: "owner",
        slaMinutes: 1440,
        note: "Price discounts require owner approval."
      };
    }

    return {
      tenantId: INTERNAL_TENANT_ID,
      workerId: "renewal-tracking-worker",
      action: "HANDLED_ALONE",
      note: `Completed ${input.actionRequested} within role contract.`
    };
  }
}