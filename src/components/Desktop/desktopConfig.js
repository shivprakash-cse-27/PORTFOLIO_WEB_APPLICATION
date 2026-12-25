export const MENU_BAR_HEIGHT = 32;
export const DOCK_RESERVED_BOTTOM = 104;

export const DESKTOP_SECTIONS = [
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
    windowTitle: "About Me",
    defaultSize: { width: 880, height: 580 },
  },
  {
    id: "skills",
    hash: "#skills",
    label: "Skills",
    windowTitle: "Skills & Tech Stack",
    defaultSize: { width: 920, height: 600 },
  },
  {
    id: "work",
    hash: "#work",
    label: "Projects",
    windowTitle: "Projects & Tech Journey",
    defaultSize: { width: 1020, height: 640 },
  },
  {
    id: "experience",
    hash: "#experience",
    label: "Experience",
    windowTitle: "Experience",
    defaultSize: { width: 840, height: 560 },
  },
  {
    id: "education",
    hash: "#education",
    label: "Education",
    windowTitle: "Education",
    defaultSize: { width: 840, height: 540 },
  },
  {
    id: "contact",
    hash: "#contact",
    label: "Contact",
    windowTitle: "Contact — Send a Message",
    defaultSize: { width: 960, height: 610 },
  },
];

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
};

export function resolveSectionFromHash(hash) {
  if (!hash) return null;
  const normalized = hash.toLowerCase().trim();
  return HASH_ALIASES[normalized] || null;
}

export function getInitialWindowLayout(sectionId, vw, vh) {
  const section = SECTION_BY_ID[sectionId] || DESKTOP_SECTIONS[0];
  const index = DESKTOP_SECTIONS.findIndex((s) => s.id === sectionId);
  const safeW = Math.max(320, vw - 40);
  const safeH = Math.max(340, vh - MENU_BAR_HEIGHT - DOCK_RESERVED_BOTTOM - 16);

  const width = Math.min(section.defaultSize.width, safeW);
  const height = Math.min(section.defaultSize.height, safeH);

  // Place Welcome subtly left-of-center over the quiet midnight-blue zone
  const baseLeft =
    sectionId === "home"
      ? Math.round((vw - width) * 0.42)
      : Math.round((vw - width) * 0.5) + ((index - 2) * 18);
  const baseTop =
    MENU_BAR_HEIGHT +
    14 +
    Math.round((safeH - height) * 0.42) +
    (index > 0 ? ((index % 4) - 1) * 14 : 0);

  const x = Math.max(16, Math.min(vw - width - 16, baseLeft));
  const y = Math.max(MENU_BAR_HEIGHT + 10, Math.min(vh - DOCK_RESERVED_BOTTOM - height, baseTop));

  return { x, y, width, height };
}
