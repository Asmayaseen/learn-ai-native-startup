export function normalizeKey(raw: string): string {
  return raw
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .sort()
    .join(",");
}

export function isAnswerCorrect(userAnswerRaw: string, keyRaw: string): boolean {
  const userNorm = normalizeKey(userAnswerRaw);
  const keyNorm = normalizeKey(keyRaw);
  if (!userNorm || !keyNorm) return false;
  return userNorm === keyNorm;
}

export function parseAnswerLine(line: string):
  | { ok: true; step: number; question: number; answer: string }
  | { ok: false; error: string } {
  const trimmed = line.trim();
  const match = trimmed.match(/^(\d+)\.(\d+):\s*([A-D](?:\s*,\s*[A-D])?)$/i);
  if (!match) {
    return { ok: false, error: `MALFORMED_LINE: "${trimmed}"` };
  }
  return {
    ok: true,
    step: Number(match[1]),
    question: Number(match[2]),
    answer: normalizeKey(match[3])
  };
}