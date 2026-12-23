export interface ToolMeta {
  name: string;
  description: string;
  readOnly: boolean;
  requiredRole: "owner" | "reviewer" | "worker";
}

export const TOOL_REGISTRY: ToolMeta[] = [
  { name: "list_transactions", description: "List transactions for the signed-in company.", readOnly: true, requiredRole: "worker" },
  { name: "suggest_category", description: "Suggest category using admitted KSoR rules only.", readOnly: true, requiredRole: "worker" },
  { name: "ask_owner", description: "Ask the shop owner a short clarification question.", readOnly: false, requiredRole: "worker" },
  { name: "record_expense", description: "Extract receipt fields and record expense through the DSoR door.", readOnly: false, requiredRole: "owner" },
  { name: "post_entries", description: "Post entries through the governed door with an idempotency key.", readOnly: false, requiredRole: "worker" },
  { name: "request_approval", description: "Send a signed, expiring approval link to the reviewer.", readOnly: false, requiredRole: "worker" }
];