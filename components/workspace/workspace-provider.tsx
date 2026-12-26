"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { MappingSuggestionResult } from "@/lib/ai/mapping-types";
import { parseCsv } from "@/lib/csv/parse";
import {
  clearWorkspaceStorage,
  getClientReadySnapshot,
  getIntegrationsSnapshot,
  getProjectsSnapshot,
  getServerIntegrationsSnapshot,
  getServerProjectsSnapshot,
  getServerReadySnapshot,
  saveIntegrations,
  saveProjects,
  subscribeWorkspace,
} from "@/lib/workspace/storage";
import type {
  IntegrationDraft,
  ProjectMetadata,
  SessionDataset,
} from "@/lib/workspace/types";
import type { FieldMapping, TargetField, ValidationResult } from "@/lib/csv/validate";
import { validateMappedData } from "@/lib/csv/validate";

type WorkspaceContextValue = {
  ready: boolean;
  projects: ProjectMetadata[];
  integrations: IntegrationDraft[];
  datasets: Record<string, SessionDataset>;
  mappings: Record<string, FieldMapping[]>;
  targets: Record<string, TargetField[]>;
  validations: Record<string, ValidationResult>;
  suggestions: Record<string, MappingSuggestionResult>;
  approvedMappings: Record<string, boolean>;
  createProject: (project: Omit<ProjectMetadata, "id" | "createdAt">) => ProjectMetadata;
  updateProject: (id: string, patch: Partial<ProjectMetadata>) => void;
  loadCsv: (projectId: string, file: File) => Promise<void>;
  setMapping: (projectId: string, mapping: FieldMapping[], targetFields: TargetField[]) => void;
  setSuggestions: (projectId: string, result: MappingSuggestionResult) => void;
  approveMapping: (projectId: string, mapping: FieldMapping[], targetFields: TargetField[]) => void;
  runValidation: (
    projectId: string,
    mappingOverride?: FieldMapping[],
    targetOverride?: TargetField[],
  ) => ValidationResult | null;
  saveIntegration: (draft: Omit<IntegrationDraft, "id" | "createdAt">) => void;
  resetWorkspace: () => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const ready = useSyncExternalStore(
    subscribeWorkspace,
    getClientReadySnapshot,
    getServerReadySnapshot,
  );
  const projects = useSyncExternalStore(
    subscribeWorkspace,
    getProjectsSnapshot,
    getServerProjectsSnapshot,
  );
  const integrations = useSyncExternalStore(
    subscribeWorkspace,
    getIntegrationsSnapshot,
    getServerIntegrationsSnapshot,
  );
  const [datasets, setDatasets] = useState<Record<string, SessionDataset>>({});
  const [mappings, setMappings] = useState<Record<string, FieldMapping[]>>({});
  const [targets, setTargets] = useState<Record<string, TargetField[]>>({});
  const [validations, setValidations] = useState<Record<string, ValidationResult>>({});
  const [suggestions, setSuggestionState] = useState<Record<string, MappingSuggestionResult>>({});
  const [approvedMappings, setApprovedMappings] = useState<Record<string, boolean>>({});

  const persistProjects = useCallback((next: ProjectMetadata[]) => {
    saveProjects(next);
  }, []);

  const createProject = useCallback(
    (project: Omit<ProjectMetadata, "id" | "createdAt">) => {
      const created: ProjectMetadata = {
        ...project,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      persistProjects([created, ...getProjectsSnapshot()]);
      return created;
    },
    [persistProjects],
  );

  const updateProject = useCallback(
    (id: string, patch: Partial<ProjectMetadata>) => {
      persistProjects(
        getProjectsSnapshot().map((project) => (project.id === id ? { ...project, ...patch } : project)),
      );
    },
    [persistProjects],
  );

  const loadCsv = useCallback(
    async (projectId: string, file: File) => {
      const text = await file.text();
      const parsed = parseCsv(text);
      setDatasets((current) => ({
        ...current,
        [projectId]: {
          projectId,
          fileName: file.name,
          headers: parsed.headers,
          rows: parsed.rows,
          malformed: parsed.malformed,
        },
      }));
      setMappings((current) => {
        const next = { ...current };
        delete next[projectId];
        return next;
      });
      setSuggestionState((current) => {
        const next = { ...current };
        delete next[projectId];
        return next;
      });
      setApprovedMappings((current) => ({ ...current, [projectId]: false }));
      setValidations((current) => {
        const next = { ...current };
        delete next[projectId];
        return next;
      });
      persistProjects(
        getProjectsSnapshot().map((project) =>
          project.id === projectId ? { ...project, csvFileName: file.name } : project,
        ),
      );
    },
    [persistProjects],
  );

  const setMapping = useCallback(
    (projectId: string, mapping: FieldMapping[], targetFields: TargetField[]) => {
      setMappings((current) => ({ ...current, [projectId]: mapping }));
      setTargets((current) => ({ ...current, [projectId]: targetFields }));
      setApprovedMappings((current) => ({ ...current, [projectId]: false }));
    },
    [],
  );

  const setSuggestions = useCallback((projectId: string, result: MappingSuggestionResult) => {
    setSuggestionState((current) => ({ ...current, [projectId]: result }));
  }, []);

  const approveMapping = useCallback(
    (projectId: string, mapping: FieldMapping[], targetFields: TargetField[]) => {
      setMappings((current) => ({ ...current, [projectId]: mapping }));
      setTargets((current) => ({ ...current, [projectId]: targetFields }));
      setApprovedMappings((current) => ({ ...current, [projectId]: true }));
    },
    [],
  );

  const runValidation = useCallback(
    (projectId: string, mappingOverride?: FieldMapping[], targetOverride?: TargetField[]) => {
      const dataset = datasets[projectId];
      const mapping = mappingOverride ?? mappings[projectId];
      const targetFields = targetOverride ?? targets[projectId];
      if (!dataset || !mapping || !targetFields) return null;
      const result = validateMappedData({
        headers: dataset.headers,
        rows: dataset.rows,
        mapping,
        targetFields,
      });
      setValidations((current) => ({ ...current, [projectId]: result }));
      return result;
    },
    [datasets, mappings, targets],
  );

  const saveIntegration = useCallback(
    (draft: Omit<IntegrationDraft, "id" | "createdAt">) => {
      const next = [
        { ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
        ...getIntegrationsSnapshot(),
      ];
      saveIntegrations(next);
    },
    [],
  );

  const resetWorkspace = useCallback(() => {
    clearWorkspaceStorage();
    setDatasets({});
    setMappings({});
    setTargets({});
    setValidations({});
    setSuggestionState({});
    setApprovedMappings({});
  }, []);

  const value = useMemo(
    () => ({
      ready,
      projects,
      integrations,
      datasets,
      mappings,
      targets,
      validations,
      suggestions,
      approvedMappings,
      createProject,
      updateProject,
      loadCsv,
      setMapping,
      setSuggestions,
      approveMapping,
      runValidation,
      saveIntegration,
      resetWorkspace,
    }),
    [
      ready,
      projects,
      integrations,
      datasets,
      mappings,
      targets,
      validations,
      suggestions,
      approvedMappings,
      createProject,
      updateProject,
      loadCsv,
      setMapping,
      setSuggestions,
      approveMapping,
      runValidation,
      saveIntegration,
      resetWorkspace,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return context;
}
