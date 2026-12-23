export type MemberRole = "owner" | "reviewer" | "viewer";

export type ActionName =
  | "read_books"
  | "record_expense"
  | "start_monthly_close"
  | "approve_close"
  | "invite_member"
  | "change_settings";

const ROLE_PERMISSIONS: Record<MemberRole, ReadonlySet<ActionName>> = {
  viewer: new Set(["read_books"]),
  reviewer: new Set(["read_books", "record_expense", "approve_close"]),
  owner: new Set([
    "read_books",
    "record_expense",
    "start_monthly_close",
    "approve_close",
    "invite_member",
    "change_settings"
  ])
};

export function assertRoleAllowed(role: MemberRole, action: ActionName): void {
  if (!ROLE_PERMISSIONS[role].has(action)) {
    throw new Error(`FORBIDDEN: role "${role}" cannot perform "${action}"`);
  }
}