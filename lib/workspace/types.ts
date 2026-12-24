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

export const PROJECTS_KEY = "gberaflow.projects";
export const INTEGRATIONS_KEY = "gberaflow.integrations";
export const STORAGE_DISCLOSURE_KEY = "gberaflow.storage.disclosed";
export const LEGACY_PROJECTS_KEY = "migrateflow.projects";
export const LEGACY_INTEGRATIONS_KEY = "migrateflow.integrations";
