import { execSync } from "node:child_process";

const diff = execSync("git diff --cached", { encoding: "utf8" });
const checks = [
  { name: "email", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
  { name: "account_number", regex: /\b\d{4}-\d{4}-\d{4}\b/g },
  { name: "secret_key", regex: /\bsk-[a-zA-Z0-9]{10,}\b/g }
];

let hits = 0;
for (const c of checks) {
  const matches = diff.match(c.regex);
  if (matches) {
    console.log(`[privacy-check] Potential ${c.name}: ${matches.length} match(es)`);
    hits += matches.length;
  }
}
if (hits === 0) console.log("[privacy-check] No obvious personal patterns in staged diff.");