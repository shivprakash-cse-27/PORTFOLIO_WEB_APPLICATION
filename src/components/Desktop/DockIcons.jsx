import homeIconPng from "../../assets/dock-icons/home.png";
import aboutIconPng from "../../assets/dock-icons/about.png";
import skillsIconPng from "../../assets/dock-icons/skills.png";
import workIconPng from "../../assets/dock-icons/work.png";
import experienceIconPng from "../../assets/dock-icons/experience.png";
import educationIconPng from "../../assets/dock-icons/education.png";
import contactIconPng from "../../assets/dock-icons/contact.png";
import settingsIconPng from "../../assets/dock-icons/settings.png";

const DOCK_ICON_ASSETS = {
  home: homeIconPng,
  about: aboutIconPng,
  skills: skillsIconPng,
  work: workIconPng,
  experience: experienceIconPng,
  education: educationIconPng,
  contact: contactIconPng,
  settings: settingsIconPng,
};

// eslint-disable-next-line react/prop-types
export const DockAppIcon = ({ id }) => {
  const src = DOCK_ICON_ASSETS[id] || DOCK_ICON_ASSETS.home;

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
};
