# Step 02: How AI Workers Work — Notes

**Done when:** `venture/toolkit/tiny-worker/` runs one tool (`lookupCategories`) in a loop with a 5-turn cap and $0.05 dollar cap, records `trace.json`, passes recorded-fixture tests with no API key, and all six key words are explained in my own words.

## What I Did
- Created `venture/toolkit/tiny-worker/` with TypeScript (strict mode) and Vitest.
- Implemented `lookupCategories` (made-up bakery chart of accounts) and `runWorker` agent loop with enforced `maxTurns` (5) and `maxCostUsd` ($0.05) caps.
- Recorded `trace.json` showing tokens, cost, stop reason, and tool requests per turn (no keys or real data).
- Added recorded-fixture tests covering normal `end_turn`, `turn_cap`, and `dollar_cap` stops.

## The Six Words (In My Own Words)
- **Model:** Software that reads text and predicts/writes text in response.
- **Token:** A small piece of a word that a model reads, writes, and bills by.
- **Tool:** A regular code function my app runs when the model asks for facts or actions it does not have.
- **Agent loop:** The code loop that sends a task to the model, runs any requested tool, returns the result, and stops on an answer, turn cap, or dollar cap.
- **MCP server:** A standard way to expose tools, resources, and prompts so Claude, ChatGPT, and my own worker can all reuse them.
- **AI Worker:** An agent loop turned into a dependable digital employee with a clear job, tools, limits, review, and tracked cost per result.

## Practice Questions
- **Score:** Record your score out of 11 after answering on your own (e.g., `Practice: 11/11`).
- **Missed:** None / list domain numbers if any.

## Reflection
- **What I learned:** An agent is simply a loop around a model call, and hard code caps (turn cap and dollar cap) are what keep it safe and affordable.
- **What was hard and how I got past it:** Keeping the loop testable without spending money on API calls, solved by saving recorded model responses as a JSON fixture.
- **What I will learn next on my own:** Writing a spec and failing tests first in Step 3 so I can direct AI coding cleanly.
