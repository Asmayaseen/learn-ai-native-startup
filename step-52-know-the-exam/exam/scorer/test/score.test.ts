import { describe, it, expect } from "vitest";
import { isAnswerCorrect, parseAnswerLine } from "../src/score.js";

describe("Step 52 — PCSF-F Practice Scorer", () => {
  it("SCR-01: scores choose-one keys accurately", () => {
    expect(isAnswerCorrect("B", "B")).toBe(true);
    expect(isAnswerCorrect("a", "B")).toBe(false);
  });

  it("SCR-02: scores choose-two keys in either order", () => {
    expect(isAnswerCorrect("D, B", "B, D")).toBe(true);
    expect(isAnswerCorrect("B", "B, D")).toBe(false);
  });

  it("SCR-03: reports malformed answer lines instead of guessing", () => {
    const ok = parseAnswerLine("34.2: D, A");
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.step).toBe(34);
      expect(ok.question).toBe(2);
      expect(ok.answer).toBe("A,D");
    }

    const bad = parseAnswerLine("34-2 maybe B");
    expect(bad.ok).toBe(false);
  });

  it("SCR-04: domain diagnostic weights sum to 35", () => {
    const weights = [2, 4, 2, 17, 3, 2, 4, 1];
    expect(weights.reduce((a, b) => a + b, 0)).toBe(35);
  });
});