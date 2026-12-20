export type MigrationExecutionRequest = {
  projectId: string;
  sourceCategory: string;
  destinationCategory: string;
};

export type MigrationExecutionResult = {
  status: "unavailable";
  reason: string;
};

export interface MigrationAdapter {
  execute(request: MigrationExecutionRequest): Promise<MigrationExecutionResult>;
}

export const localMigrationAdapter: MigrationAdapter = {
  async execute() {
    return {
      status: "unavailable",
      reason: "Destination transfer is not available in this workspace.",
    };
  },
};
