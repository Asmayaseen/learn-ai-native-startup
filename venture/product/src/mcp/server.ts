import { assertRoleAllowed, type MemberRole } from "../auth/roles.js";
import { TOOL_REGISTRY } from "../tools/registry.js";

export interface McpCallContext {
  companyId: string;
  userId: string;
  role: MemberRole;
  tokenExpired?: boolean;
  correlationId: string;
}

export interface BookEntry {
  id: string;
  period: string;
  category: string;
  amountCents: number; // exact integer cents, never floating point
  description: string; // UNTRUSTED data from user/vendor
  isPayroll?: boolean;
}

export interface McpLogEntry {
  correlationId: string;
  companyId: string;
  tool: string;
  status: "OK" | "REFUSED";
}

export class LedgerMcpServer {
  private logs: McpLogEntry[] = [];
  private entries = new Map<string, BookEntry[]>();

  seedEntries(companyId: string, rows: BookEntry[]) {
    this.entries.set(companyId, rows);
  }

  getLogs(): McpLogEntry[] {
    return [...this.logs];
  }

  getSharedToolNames(): string[] {
    return TOOL_REGISTRY.map((t) => t.name);
  }

  callTool(
    ctx: McpCallContext,
    toolName: string,
    args: { period?: string; category?: string }
  ): { ok: boolean; text: string; structured?: Record<string, unknown>; error?: string } {
    if (ctx.tokenExpired) {
      this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "REFUSED" });
      return { ok: false, text: "Token expired. Please reconnect and sign in again.", error: "TOKEN_EXPIRED" };
    }

    if (toolName === "approve_close") {
      try {
        assertRoleAllowed(ctx.role, "approve_close");
      } catch {
        this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "REFUSED" });
        return {
          ok: false,
          text: `Your role (${ctx.role}) cannot approve a monthly close. Ask a reviewer or owner.`,
          error: "FORBIDDEN"
        };
      }
      this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "OK" });
      return {
        ok: true,
        text: `Close approved for ${ctx.companyId} (${args.period ?? "current"}).`,
        structured: { companyId: ctx.companyId, period: args.period, status: "APPROVED" }
      };
    }

    if (toolName === "ask_books") {
      if (!args.period || !/^\d{4}-\d{2}$/.test(args.period)) {
        this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "REFUSED" });
        return {
          ok: false,
          text: "Invalid period. Provide period in YYYY-MM format (for example, 2026-12).",
          error: "INVALID_PERIOD"
        };
      }

      const companyRows = (this.entries.get(ctx.companyId) ?? []).filter((e) => e.period === args.period);
      const isPayrollQuery = args.category?.toLowerCase() === "payroll";
      if (isPayrollQuery && ctx.role !== "owner") {
        this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "REFUSED" });
        return {
          ok: false,
          text: "Only the shop owner can query payroll lines.",
          error: "FORBIDDEN_PAYROLL"
        };
      }

      const filtered = companyRows.filter((r) => {
        if (r.isPayroll && ctx.role !== "owner") return false;
        return args.category ? r.category.toLowerCase() === args.category.toLowerCase() : true;
      });

      const totalCents = filtered.reduce((sum, r) => sum + r.amountCents, 0);
      const totalFormatted = (totalCents / 100).toFixed(2);

      this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "OK" });
      return {
        ok: true,
        text: `Total for ${args.period}${args.category ? ` (${args.category})` : ""}: ${totalFormatted} (${filtered.length} entries). Untrusted descriptions returned as data only.`,
        structured: {
          period: args.period,
          asOf: new Date().toISOString().slice(0, 10),
          total: totalFormatted,
          entryCount: filtered.length,
          data: filtered.map((f) => ({ id: f.id, amount: (f.amountCents / 100).toFixed(2), noteAsData: f.description }))
        }
      };
    }

    this.logs.push({ correlationId: ctx.correlationId, companyId: ctx.companyId, tool: toolName, status: "REFUSED" });
    return { ok: false, text: `Unknown tool "${toolName}".`, error: "UNKNOWN_TOOL" };
  }
}