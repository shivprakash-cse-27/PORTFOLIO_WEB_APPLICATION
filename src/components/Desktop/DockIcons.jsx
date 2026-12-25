import { DOCK_ICON_ASSETS } from "./dockIconRegistry";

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
