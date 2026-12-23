export interface MeteredEvent {
  companyId: string;
  jobId: string;
  idempotencyKey: string;
  accepted: boolean;
  amountCents: number;
  disputed?: boolean;
  credited?: boolean;
}

export interface CompanySubscription {
  companyId: string;
  plan: "starter" | "growth";
  active: boolean;
  monthlyIncludedCloses: number;
}

export class BillingService {
  private events = new Map<string, MeteredEvent>(); // keyed by idempotencyKey
  private subs = new Map<string, CompanySubscription>();

  setSubscription(sub: CompanySubscription) {
    this.subs.set(sub.companyId, sub);
  }

  // Server-side paid check: unpaid companies can READ, never start new work
  assertCanStartWork(companyId: string): void {
    const sub = this.subs.get(companyId);
    if (!sub || !sub.active) {
      throw new Error(
        `PAYMENT_REQUIRED: Active subscription required for ${companyId}. Complete payment outside chat at https://billing.ledgerdesk.example/pay?org=${companyId}`
      );
    }
  }

  // Meter ONLY accepted results, with idempotency key so a result is never charged twice
  recordAcceptedResult(event: Omit<MeteredEvent, "disputed" | "credited">): {
    charged: boolean;
    reason: string;
  } {
    if (!event.accepted) {
      return { charged: false, reason: "REJECTED_RESULT_NOT_CHARGED" };
    }
    if (this.events.has(event.idempotencyKey)) {
      return { charged: false, reason: "DUPLICATE_METER_EVENT_IGNORED" };
    }
    this.events.set(event.idempotencyKey, { ...event, disputed: false, credited: false });
    return { charged: true, reason: "METERED_IN_STRIPE_TEST_MODE" };
  }

  // Upheld dispute marks result rejected/disputed and issues a credit
  upholdDispute(companyId: string, idempotencyKey: string): { creditedCents: number } {
    const ev = this.events.get(idempotencyKey);
    if (!ev || ev.companyId !== companyId) {
      throw new Error("DISPUTE_NOT_FOUND_FOR_COMPANY");
    }
    ev.disputed = true;
    ev.credited = true;
    ev.accepted = false;
    return { creditedCents: ev.amountCents };
  }

  // Strictly tenant-scoped invoice total (cents)
  getNetInvoiceCents(companyId: string): number {
    let total = 0;
    for (const ev of this.events.values()) {
      if (ev.companyId === companyId && ev.accepted && !ev.credited) {
        total += ev.amountCents;
      }
    }
    return total;
  }
}