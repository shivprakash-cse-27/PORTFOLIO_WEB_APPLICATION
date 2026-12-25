import homeIconPng from "../../assets/dock-icons/home.png";
import aboutIconPng from "../../assets/dock-icons/about.png";
import skillsIconPng from "../../assets/dock-icons/skills.png";
import workIconPng from "../../assets/dock-icons/work.png";
import experienceIconPng from "../../assets/dock-icons/experience.png";
import educationIconPng from "../../assets/dock-icons/education.png";
import contactIconPng from "../../assets/dock-icons/contact.png";
import settingsIconPng from "../../assets/dock-icons/settings.png";

export const DOCK_ICON_ASSETS = {
  home: homeIconPng,
  about: aboutIconPng,
  skills: skillsIconPng,
  work: workIconPng,
  experience: experienceIconPng,
  education: educationIconPng,
  contact: contactIconPng,
  settings: settingsIconPng,
};

export const DOCK_ICON_URLS = Object.values(DOCK_ICON_ASSETS);

export const DOCK_ICON_META = {
  home: {
    id: "home",
    label: "Welcome",
    ariaLabel: "Open Welcome",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel 3D house motif",
  },
  about: {
    id: "about",
    label: "About Me",
    ariaLabel: "Open About Me",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel ringed profile motif",
  },
  skills: {
    id: "skills",
    label: "Skills",
    ariaLabel: "Open Skills",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel lightbulb motif",
  },
  work: {
    id: "work",
    label: "Projects",
    ariaLabel: "Open Projects",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel </> folder motif",
  },
  experience: {
    id: "experience",
    label: "Experience",
    ariaLabel: "Open Experience",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel briefcase motif",
  },
  education: {
    id: "education",
    label: "Education",
    ariaLabel: "Open Education",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel graduation cap motif",
  },
  contact: {
    id: "contact",
    label: "Contact",
    ariaLabel: "Open Contact",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted pastel envelope motif",
  },
  settings: {
    id: "settings",
    label: "Settings",
    ariaLabel: "Open Settings",
    silhouette:
      "Clear liquid-glass squircle with chromatic ribbon corners and frosted iridescent dual-gear motif",
  },
};
