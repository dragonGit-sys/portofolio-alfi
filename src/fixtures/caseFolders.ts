import type { Locale, ProjectScene } from "./profile";

export type CaseFolderId = "network" | "systems" | "operations" | "other";

export type CaseFolder = {
  id: CaseFolderId;
  label: Record<Locale, string>;
  scenes: ProjectScene[];
};

export const CASE_FOLDERS: CaseFolder[] = [
  {
    id: "network",
    label: { en: "Network & security", id: "Jaringan & keamanan" },
    scenes: ["network", "campus", "ospf", "dualwan", "vpn", "firewall"],
  },
  {
    id: "systems",
    label: { en: "Systems & apps", id: "Sistem & aplikasi" },
    scenes: ["server", "database", "cctv", "audit", "web"],
  },
  {
    id: "operations",
    label: { en: "Operations & monitoring", id: "Operasi & monitoring" },
    scenes: ["qos", "noc"],
  },
];

const OTHER_FOLDER: CaseFolder = {
  id: "other",
  label: { en: "Other", id: "Lainnya" },
  scenes: [],
};

export function getCaseFolder(scene: ProjectScene): CaseFolder {
  return CASE_FOLDERS.find((folder) => folder.scenes.includes(scene)) ?? OTHER_FOLDER;
}

export function getCaseFolders(usedScenes: Iterable<ProjectScene>): CaseFolder[] {
  const used = new Set(usedScenes);
  const folders = CASE_FOLDERS.filter((folder) =>
    folder.scenes.some((scene) => used.has(scene)),
  );
  const covered = new Set(folders.flatMap((folder) => folder.scenes));
  if ([...used].some((scene) => !covered.has(scene))) {
    folders.push(OTHER_FOLDER);
  }
  return folders;
}
