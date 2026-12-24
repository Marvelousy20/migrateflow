import {
  INTEGRATIONS_KEY,
  LEGACY_INTEGRATIONS_KEY,
  LEGACY_PROJECTS_KEY,
  PROJECTS_KEY,
  type IntegrationDraft,
  type ProjectMetadata,
} from "@/lib/workspace/types";

const EMPTY_PROJECTS: ProjectMetadata[] = [];
const EMPTY_INTEGRATIONS: IntegrationDraft[] = [];

let projectsCache: ProjectMetadata[] = EMPTY_PROJECTS;
let integrationsCache: IntegrationDraft[] = EMPTY_INTEGRATIONS;
let hydrated = false;
let clientHydrated = false;
const listeners = new Set<() => void>();

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function readStoredJson<T>(key: string, legacyKey: string, fallback: T): T {
  const current = window.localStorage.getItem(key);
  if (current) return readJson<T>(key, fallback);
  const legacy = window.localStorage.getItem(legacyKey);
  if (!legacy) return fallback;
  window.localStorage.setItem(key, legacy);
  window.localStorage.removeItem(legacyKey);
  return readJson<T>(key, fallback);
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  projectsCache = readStoredJson<ProjectMetadata[]>(PROJECTS_KEY, LEGACY_PROJECTS_KEY, EMPTY_PROJECTS);
  integrationsCache = readStoredJson<IntegrationDraft[]>(
    INTEGRATIONS_KEY,
    LEGACY_INTEGRATIONS_KEY,
    EMPTY_INTEGRATIONS,
  );
  hydrated = true;
}

export function subscribeWorkspace(listener: () => void) {
  listeners.add(listener);
  if (!clientHydrated && typeof window !== "undefined") {
    clientHydrated = true;
    hydrate();
    queueMicrotask(emit);
  }
  return () => listeners.delete(listener);
}

export function getProjectsSnapshot() {
  if (!clientHydrated) return EMPTY_PROJECTS;
  hydrate();
  return projectsCache;
}

export function getIntegrationsSnapshot() {
  if (!clientHydrated) return EMPTY_INTEGRATIONS;
  hydrate();
  return integrationsCache;
}

export function getServerProjectsSnapshot() {
  return EMPTY_PROJECTS;
}

export function getServerIntegrationsSnapshot() {
  return EMPTY_INTEGRATIONS;
}

export function getClientReadySnapshot() {
  return clientHydrated;
}

export function getServerReadySnapshot() {
  return false;
}

export function saveProjects(projects: ProjectMetadata[]) {
  projectsCache = projects;
  window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  emit();
}

export function saveIntegrations(drafts: IntegrationDraft[]) {
  integrationsCache = drafts;
  window.localStorage.setItem(INTEGRATIONS_KEY, JSON.stringify(drafts));
  emit();
}

export function clearWorkspaceStorage() {
  projectsCache = EMPTY_PROJECTS;
  integrationsCache = EMPTY_INTEGRATIONS;
  window.localStorage.removeItem(PROJECTS_KEY);
  window.localStorage.removeItem(INTEGRATIONS_KEY);
  window.localStorage.removeItem(LEGACY_PROJECTS_KEY);
  window.localStorage.removeItem(LEGACY_INTEGRATIONS_KEY);
  emit();
}
