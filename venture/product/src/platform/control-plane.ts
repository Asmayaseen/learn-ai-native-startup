export type DataClass = "public" | "customer-financial" | "personal";
export type WorkerStatus = "active" | "suspended" | "retired";

export interface WorkerDefinition {
  id: string;
  version: string;
  status: WorkerStatus;
  allowedTools: string[];
  allowedDataClasses: DataClass[];
  tokenBudget: number;
}

export interface ModelEntry {
  id: string;
  provider: string;
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
  allowedDataClasses: DataClass[];
}

export interface AssignmentUsage {
  correlationId: string;
  companyId: string;
  workerId: string;
  workerVersion: string;
  modelId: string;
  activity: string;
  dataClass: DataClass;
  fallbackUsed: boolean;
}

export class PlatformControlPlane {
  private workers = new Map<string, WorkerDefinition>();
  private models = new Map<string, ModelEntry>();
  private usageLog: AssignmentUsage[] = [];

  registerWorker(def: WorkerDefinition) {
    this.workers.set(def.id, def);
  }

  setWorkerStatus(workerId: string, status: WorkerStatus) {
    const w = this.workers.get(workerId);
    if (!w) throw new Error(`WORKER_NOT_FOUND: ${workerId}`);
    w.status = status;
  }

  registerModel(model: ModelEntry) {
    this.models.set(model.id, model);
  }

  // Enforces lifecycle, role contract, data class, and context budget
  routeAssignment(input: {
    correlationId: string;
    companyId: string;
    workerId: string;
    toolRequested: string;
    activity: string;
    dataClass: DataClass;
    preferredModelId: string;
    fallbackModelId: string;
    requestedTokens: number;
    simulatePrimaryDown?: boolean;
  }): AssignmentUsage {
    const worker = this.workers.get(input.workerId);
    if (!worker) throw new Error(`WORKER_NOT_FOUND: ${input.workerId}`);
    if (worker.status !== "active") {
      throw new Error(`WORKER_UNAVAILABLE: ${input.workerId} is ${worker.status}`);
    }
    if (!worker.allowedTools.includes(input.toolRequested)) {
      throw new Error(`ROLE_CONTRACT_DENIED: ${input.workerId} cannot call ${input.toolRequested}`);
    }
    if (!worker.allowedDataClasses.includes(input.dataClass)) {
      throw new Error(`DATA_CLASS_DENIED: ${input.workerId} cannot handle ${input.dataClass}`);
    }
    if (input.requestedTokens > worker.tokenBudget) {
      throw new Error(`CONTEXT_BUDGET_EXCEEDED: ${input.requestedTokens} > ${worker.tokenBudget}`);
    }

    const pickAllowedModel = (modelId: string): ModelEntry | null => {
      const m = this.models.get(modelId);
      if (!m) return null;
      return m.allowedDataClasses.includes(input.dataClass) ? m : null;
    };

    let selected: ModelEntry | null = null;
    let fallbackUsed = false;

    if (!input.simulatePrimaryDown) {
      selected = pickAllowedModel(input.preferredModelId);
    }
    if (!selected) {
      selected = pickAllowedModel(input.fallbackModelId);
      fallbackUsed = true;
    }
    if (!selected) {
      throw new Error(`NO_POLICY_COMPLIANT_MODEL_FOR_${input.dataClass}`);
    }

    const record: AssignmentUsage = {
      correlationId: input.correlationId,
      companyId: input.companyId,
      workerId: worker.id,
      workerVersion: worker.version,
      modelId: selected.id,
      activity: input.activity,
      dataClass: input.dataClass,
      fallbackUsed
    };
    this.usageLog.push(record);
    return record;
  }

  getUsageForCompany(companyId: string): AssignmentUsage[] {
    return this.usageLog.filter((u) => u.companyId === companyId);
  }
}