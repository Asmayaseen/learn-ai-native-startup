import { describe, it, expect } from "vitest";
import { PlatformControlPlane } from "../../src/platform/control-plane.js";
import { PublicApiGateway } from "../../src/api/public-api.js";

describe("Step 29 — Control Plane, Model Router, Governance & Public API", () => {
  const setupPlane = () => {
    const plane = new PlatformControlPlane();
    plane.registerWorker({
      id: "categorize-worker",
      version: "v1",
      status: "active",
      allowedTools: ["list_transactions", "suggest_category"],
      allowedDataClasses: ["public", "customer-financial"],
      tokenBudget: 8000
    });
    plane.registerModel({
      id: "frontier-claude",
      provider: "anthropic",
      inputPerMillionUsd: 3,
      outputPerMillionUsd: 15,
      allowedDataClasses: ["public", "customer-financial", "personal"]
    });
    plane.registerModel({
      id: "economy-public-only",
      provider: "generic",
      inputPerMillionUsd: 0.2,
      outputPerMillionUsd: 0.8,
      allowedDataClasses: ["public"]
    });
    return plane;
  };

  it("PLAT-01: suspended worker accepts no assignments", () => {
    const plane = setupPlane();
    plane.setWorkerStatus("categorize-worker", "suspended");
    expect(() =>
      plane.routeAssignment({
        correlationId: "c1",
        companyId: "shop-a",
        workerId: "categorize-worker",
        toolRequested: "suggest_category",
        activity: "categorize",
        dataClass: "customer-financial",
        preferredModelId: "frontier-claude",
        fallbackModelId: "economy-public-only",
        requestedTokens: 1000
      })
    ).toThrow("WORKER_UNAVAILABLE");
  });

  it("PLAT-02: role contract denies post_entries on categorize-worker", () => {
    const plane = setupPlane();
    expect(() =>
      plane.routeAssignment({
        correlationId: "c2",
        companyId: "shop-a",
        workerId: "categorize-worker",
        toolRequested: "post_entries",
        activity: "categorize",
        dataClass: "customer-financial",
        preferredModelId: "frontier-claude",
        fallbackModelId: "economy-public-only",
        requestedTokens: 1000
      })
    ).toThrow("ROLE_CONTRACT_DENIED");
  });

  it("PLAT-03: fallback never sends customer-financial data to a public-only model", () => {
    const plane = setupPlane();
    expect(() =>
      plane.routeAssignment({
        correlationId: "c3",
        companyId: "shop-a",
        workerId: "categorize-worker",
        toolRequested: "suggest_category",
        activity: "categorize",
        dataClass: "customer-financial",
        preferredModelId: "frontier-claude",
        fallbackModelId: "economy-public-only",
        requestedTokens: 1000,
        simulatePrimaryDown: true
      })
    ).toThrow("NO_POLICY_COMPLIANT_MODEL_FOR_customer-financial");
  });

  it("API-01: hashes API keys, enforces tenant/scope, revokes immediately, and signs webhooks", () => {
    const api = new PublicApiGateway();
    const { keyId, rawKeyOnce } = api.createApiKey("shop-a", "viewer");

    expect(api.authenticateAndAuthorize(rawKeyOnce, "read_books").companyId).toBe("shop-a");
    expect(() => api.authenticateAndAuthorize(rawKeyOnce, "read_books", "shop-b")).toThrow("FORBIDDEN");
    expect(() => api.authenticateAndAuthorize(rawKeyOnce, "approve_close")).toThrow("FORBIDDEN");

    api.revokeApiKey("shop-a", keyId);
    expect(() => api.authenticateAndAuthorize(rawKeyOnce, "read_books")).toThrow("UNAUTHORIZED");

    const spec = api.generateOpenApiSpec();
    expect(spec.openapi).toBe("3.1.0");

    const payload = JSON.stringify({ event: "close.ready", companyId: "shop-a" });
    const sig = api.signWebhook(payload, "wh-sec");
    expect(api.receiveWebhookOnce("evt-1", payload, sig, "wh-sec")).toBe(true);
    expect(api.receiveWebhookOnce("evt-1", payload, sig, "wh-sec")).toBe(false);
  });
});