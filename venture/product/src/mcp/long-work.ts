import { createHmac, timingSafeEqual } from "node:crypto";
import { buildCloseProcessId } from "../workflow/monthly-close.js";
import type { MemberRole } from "../auth/roles.js";

export interface TaskRecord {
  taskId: string;
  companyId: string;
  period: string;
  status: "working" | "input_required" | "completed" | "stopped";
  reason?: string;
}

export interface MpcEvent {
  event: "close.waiting_for_you" | "close.ready_to_approve";
  companyId: string;
  taskId: string;
  summary: string; // Never contains raw transaction descriptions/record contents
}

export interface SealedStatePayload {
  companyId: string;
  userId: string;
  tool: string;
  argsHash: string;
  expiresAtMs: number;
}

export class LongWorkManager {
  private tasks = new Map<string, TaskRecord>();
  private events: MpcEvent[] = [];
  private liveRoles = new Map<string, MemberRole>(); // key: companyId:userId
  private secret: string;

  constructor(hmacSecret = "dev-only-secret-change-in-prod") {
    this.secret = hmacSecret;
  }

  setLiveRole(companyId: string, userId: string, role: MemberRole) {
    this.liveRoles.set(`${companyId}:${userId}`, role);
  }

  // Start long work as an MCP Task backed by Step 19 stable Workflow ID
  startCloseTask(ctx: { companyId: string; userId: string }, period: string): TaskRecord {
    const taskId = buildCloseProcessId(ctx.companyId, period);
    const existing = this.tasks.get(taskId);
    if (existing) return existing;

    const task: TaskRecord = {
      taskId,
      companyId: ctx.companyId,
      period,
      status: "working"
    };
    this.tasks.set(taskId, task);
    return task;
  }

  // Both tasks/get and get_job_status fallback enforce tenant isolation
  getTaskStatus(ctx: { companyId: string }, taskId: string): TaskRecord | null {
    const task = this.tasks.get(taskId);
    if (!task || task.companyId !== ctx.companyId) return null;
    return task;
  }

  emitEvent(event: MpcEvent) {
    this.events.push(event);
  }

  getEventsForCompany(companyId: string): MpcEvent[] {
    return this.events.filter((e) => e.companyId === companyId);
  }

  // Seal confirmation requestState with HMAC
  sealConfirmationState(payload: SealedStatePayload): string {
    const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
    const sig = createHmac("sha256", this.secret).update(body).digest("base64url");
    return `${body}.${sig}`;
  }

  verifyConfirmationState(
    token: string,
    expected: { companyId: string; userId: string; tool: string; argsHash: string },
    nowMs: number
  ): { ok: boolean; error?: string } {
    const parts = token.split(".");
    if (parts.length !== 2) return { ok: false, error: "MALFORMED_STATE" };
    const [body, sig] = parts;
    const expectedSig = createHmac("sha256", this.secret).update(body).digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
      return { ok: false, error: "INVALID_SIGNATURE" };
    }

    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SealedStatePayload;
    if (nowMs > payload.expiresAtMs) return { ok: false, error: "EXPIRED_STATE" };
    if (payload.companyId !== expected.companyId) return { ok: false, error: "TENANT_MISMATCH" };
    if (payload.userId !== expected.userId) return { ok: false, error: "USER_MISMATCH" };
    if (payload.tool !== expected.tool) return { ok: false, error: "TOOL_MISMATCH" };
    if (payload.argsHash !== expected.argsHash) return { ok: false, error: "ARGS_MISMATCH" };

    return { ok: true };
  }

  // Irreversible approve_close with sealed confirmation + runtime authority re-check
  confirmAndApproveClose(input: {
    ctx: { companyId: string; userId: string };
    taskId: string;
    period: string;
    sealedState: string;
    nowMs: number;
  }): { status: "APPROVED" | "REFUSED" | "STOPPED_DEMOTED"; reason: string } {
    const task = this.getTaskStatus(input.ctx, input.taskId);
    if (!task) return { status: "REFUSED", reason: "Task not found for this company." };

    const check = this.verifyConfirmationState(
      input.sealedState,
      {
        companyId: input.ctx.companyId,
        userId: input.ctx.userId,
        tool: "approve_close",
        argsHash: `${input.taskId}:${input.period}`
      },
      input.nowMs
    );
    if (!check.ok) return { status: "REFUSED", reason: check.error ?? "CONFIRMATION_FAILED" };

    // Runtime authority check: re-verify current role right when acting
    const currentRole = this.liveRoles.get(`${input.ctx.companyId}:${input.ctx.userId}`);
    if (currentRole !== "reviewer" && currentRole !== "owner") {
      task.status = "stopped";
      task.reason = "Reviewer was removed or demoted before approval.";
      return { status: "STOPPED_DEMOTED", reason: task.reason };
    }

    task.status = "completed";
    return { status: "APPROVED", reason: `Close ${input.period} approved and locked.` };
  }
}