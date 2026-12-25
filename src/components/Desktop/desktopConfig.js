export const MENU_BAR_HEIGHT = 32;
export const DOCK_RESERVED_BOTTOM = 104;

export const PORTFOLIO_SECTIONS = [
  {
    id: "home",
    hash: "#home",
    label: "Welcome",
    windowTitle: "Welcome — Shiv Prakash",
    defaultSize: { width: 920, height: 560 },
  },
  {
    id: "about",
    hash: "#about",
    label: "About Me",
    windowTitle: "About Me — Profile",
    defaultSize: { width: 900, height: 580 },
  },
  {
    id: "skills",
    hash: "#skills",
    label: "Skills",
    windowTitle: "Technical Skills",
    defaultSize: { width: 940, height: 610 },
  },
  {
    id: "work",
    hash: "#work",
    label: "Projects",
    windowTitle: "Finder — Projects",
    defaultSize: { width: 1020, height: 650 },
  },
  {
    id: "experience",
    hash: "#experience",
    label: "Experience",
    windowTitle: "Experience — Timeline",
    defaultSize: { width: 860, height: 580 },
  },
  {
    id: "education",
    hash: "#education",
    label: "Education",
    windowTitle: "Education — Academic History",
    defaultSize: { width: 840, height: 540 },
  },
  {
    id: "contact",
    hash: "#contact",
    label: "Contact",
    windowTitle: "Messages — Get In Touch",
    defaultSize: { width: 960, height: 620 },
  },
];

export const SETTINGS_SECTION = {
  id: "settings",
  hash: "#settings",
  label: "Settings",
  windowTitle: "System Settings",
  defaultSize: { width: 900, height: 610 },
};

export const DESKTOP_SECTIONS = [...PORTFOLIO_SECTIONS, SETTINGS_SECTION];

export const SECTION_BY_ID = Object.fromEntries(
  DESKTOP_SECTIONS.map((s) => [s.id, s])
);

const HASH_ALIASES = {
  "#home": "home",
  "#about": "about",
  "#skills": "skills",
  "#work": "work",
  "#projects": "work",
  "#experience": "experience",
  "#education": "education",
  "#contact": "contact",
  "#settings": "settings",
};

export function getProjectSlug(project) {
  return project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function resolveHashTarget(hash) {
  if (!hash) return { sectionId: null, projectQuery: null };
  const raw = hash.trim();
  const lower = raw.toLowerCase();

  if (HASH_ALIASES[lower]) {
    return { sectionId: HASH_ALIASES[lower], projectQuery: null };
  }

  const slashMatch = lower.match(/^#(?:work|projects)\/(.+)$/);
  if (slashMatch) {
    return { sectionId: "work", projectQuery: decodeURIComponent(slashMatch[1]) };
  }

  const queryMatch = lower.match(/^#(?:work|projects)\?project=([^&]+)$/);
  if (queryMatch) {
    return { sectionId: "work", projectQuery: decodeURIComponent(queryMatch[1]) };
  }

  return { sectionId: null, projectQuery: null };
}

export function resolveSectionFromHash(hash) {
  return resolveHashTarget(hash).sectionId;
}

export function getInitialWindowLayout(sectionId, vw, vh) {
  const section = SECTION_BY_ID[sectionId] || DESKTOP_SECTIONS[0];
  const index = DESKTOP_SECTIONS.findIndex((s) => s.id === sectionId);
  const safeW = Math.max(320, vw - 40);
  const safeH = Math.max(340, vh - MENU_BAR_HEIGHT - DOCK_RESERVED_BOTTOM - 16);

  const width = Math.min(section.defaultSize.width, safeW);
  const height = Math.min(section.defaultSize.height, safeH);

  const baseLeft =
    sectionId === "home"
      ? Math.round((vw - width) * 0.42)
      : Math.round((vw - width) * 0.5) + (index - 2) * 16;
  const baseTop =
    MENU_BAR_HEIGHT +
    14 +
    Math.round((safeH - height) * 0.42) +
    (index > 0 ? ((index % 4) - 1) * 14 : 0);

  const x = Math.max(16, Math.min(vw - width - 16, baseLeft));
  const y = Math.max(
    MENU_BAR_HEIGHT + 10,
    Math.min(vh - DOCK_RESERVED_BOTTOM - height, baseTop)
  );

  return { x, y, width, height };
}
