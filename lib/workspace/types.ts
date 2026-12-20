export type ProjectMetadata = {
  id: string;
  name: string;
  sourceCategory: string;
  destinationCategory: string;
  recordTypes: string[];
  estimatedVolume: string;
  csvFileName?: string;
  createdAt: string;
};

export type SessionDataset = {
  projectId: string;
  fileName: string;
  headers: string[];
  rows: string[][];
  malformed: { row: number; reason: string }[];
};

export type IntegrationDraft = {
  id: string;
  sourceSystem: string;
  destinationSystem: string;
  event: string;
  recordType: string;
  direction: string;
  frequency: string;
  createdAt: string;
};

export const PROJECTS_KEY = "migrateflow.projects";
export const INTEGRATIONS_KEY = "migrateflow.integrations";
export const STORAGE_DISCLOSURE_KEY = "migrateflow.storage.disclosed";
