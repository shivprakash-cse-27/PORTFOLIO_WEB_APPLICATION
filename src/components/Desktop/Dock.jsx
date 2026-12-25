import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  PORTFOLIO_SECTIONS,
  SETTINGS_SECTION,
  DESKTOP_SECTIONS,
} from "./desktopConfig";
import { DockAppIcon } from "./DockIcons";
import Tooltip from "../ui/Tooltip";

const BASE_SIZE = 46;
const MAX_SIZE = 68;
const DISTANCE_LIMIT = 140;

const DockItem = ({
  section,
  mouseX,
  enableMagnification,
  isMobile,
  isActive,
  isOpen,
  onSelect,
  onKeyNavigate,
  itemIndex,
  buttonRefCallback,
}) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    if (!enableMagnification || val === Infinity) return DISTANCE_LIMIT + 1;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return DISTANCE_LIMIT + 1;
    return val - (bounds.left + bounds.width / 2);
  });

  const widthSync = useTransform(
    distance,
    [-DISTANCE_LIMIT, -72, 0, 72, DISTANCE_LIMIT],
    [BASE_SIZE, 54, MAX_SIZE, 54, BASE_SIZE]
  );

  const animatedSize = useSpring(widthSync, {
    mass: 0.12,
    stiffness: 280,
    damping: 22,
  });

  const handleActivate = () => {
    const rect = ref.current?.getBoundingClientRect() || null;
    onSelect(section.id, rect);
  };

  const setRefs = (el) => {
    ref.current = el;
    buttonRefCallback(itemIndex, el);
  };

  return (
    <div className="relative flex flex-col items-center justify-end">
      <Tooltip show={hovered && !isMobile} label={section.label} />

      <motion.button
        ref={setRefs}
        type="button"
        onClick={handleActivate}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onKeyDown={(e) => onKeyNavigate(e, itemIndex)}
        aria-label={`Open ${section.label}`}
        aria-current={isActive ? "page" : undefined}
        style={
          enableMagnification
            ? { width: animatedSize, height: animatedSize }
            : undefined
        }
        whileTap={{ scale: 0.92 }}
        className={`relative flex items-center justify-center rounded-[24%] cursor-pointer
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-desktop-bg)]
          ${
            enableMagnification
              ? "will-change-[width,height]"
              : isMobile
              ? "w-9 h-9"
              : "w-[46px] h-[46px] transition-transform duration-200 hover:-translate-y-0.5"
          }`}
      >
        <DockAppIcon id={section.id} />
      </motion.button>

      {/* Active / Open Section Indicator Dot */}
      <div className="mt-1 h-1.5 flex items-center justify-center">
        <span
          className="rounded-full transition-all duration-200"
          style={{
            width: isActive ? "6px" : "4px",
            height: isActive ? "6px" : "4px",
            opacity: isActive || isOpen ? 1 : 0,
            backgroundColor: isActive
              ? "var(--mac-dock-dot)"
              : "var(--mac-dock-dot-muted)",
            boxShadow: isActive ? "0 0 8px rgba(129,140,248,0.65)" : "none",
          }}
        />
      </div>
    </div>
  );
};

const Dock = ({
  windows,
  activeId,
  isMobile,
  isTouchDevice,
  reducedMotion,
  dockMagnification = true,
  onSelectSection,
}) => {
  const mouseX = useMotionValue(Infinity);
  const buttonRefs = useRef([]);

  const enableMagnification =
    dockMagnification && !isMobile && !isTouchDevice && !reducedMotion;

  const handleKeyNavigate = (e, index) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (index + 1) % DESKTOP_SECTIONS.length;
      buttonRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        (index - 1 + DESKTOP_SECTIONS.length) % DESKTOP_SECTIONS.length;
      buttonRefs.current[prev]?.focus();
    }
  };

  const settingsWin = windows[SETTINGS_SECTION.id];
  const settingsOpen = Boolean(settingsWin?.isOpen);
  const settingsActive =
    activeId === SETTINGS_SECTION.id &&
    settingsOpen &&
    !settingsWin?.isMinimized;

  return (
    <div className="fixed bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[calc(100vw-12px)]">
      <nav
        aria-label="Portfolio Dock"
        role="toolbar"
        onMouseMove={
          enableMagnification ? (e) => mouseX.set(e.clientX) : undefined
        }
        onMouseLeave={
          enableMagnification ? () => mouseX.set(Infinity) : undefined
        }
        style={{
          backgroundColor: "var(--mac-dock-bg)",
          borderColor: "var(--mac-dock-border)",
          boxShadow:
            "0 20px 55px rgba(2,5,16,0.35), inset 0 1px 1px var(--mac-dock-highlight)",
        }}
        className={`flex items-end justify-center backdrop-blur-2xl border transition-colors duration-200
          ${
            isMobile
              ? "gap-1.5 px-2 pt-2 pb-1.5 rounded-2xl"
              : "gap-2.5 px-3.5 pt-2.5 pb-1.5 rounded-[22px] h-[68px]"
          }`}
      >
        {PORTFOLIO_SECTIONS.map((section, idx) => {
          const win = windows[section.id];
          const isOpen = Boolean(win?.isOpen);
          const isActive =
            activeId === section.id && isOpen && !win?.isMinimized;

          return (
            <DockItem
              key={section.id}
              section={section}
              mouseX={mouseX}
              enableMagnification={enableMagnification}
              isMobile={isMobile}
              isActive={isActive}
              isOpen={isOpen}
              onSelect={onSelectSection}
              onKeyNavigate={handleKeyNavigate}
              itemIndex={idx}
              buttonRefCallback={(i, el) => {
                buttonRefs.current[i] = el;
              }}
            />
          );
        })}

        {/* Subtle divider separating portfolio sections from System Settings */}
        <div
          aria-hidden="true"
          className={`self-center w-px shrink-0 ${
            isMobile ? "h-6 mx-0.5" : "h-9 mx-1"
          }`}
          style={{ backgroundColor: "var(--mac-card-border)" }}
        />

        <DockItem
          section={SETTINGS_SECTION}
          mouseX={mouseX}
          enableMagnification={enableMagnification}
          isMobile={isMobile}
          isActive={settingsActive}
          isOpen={settingsOpen}
          onSelect={onSelectSection}
          onKeyNavigate={handleKeyNavigate}
          itemIndex={PORTFOLIO_SECTIONS.length}
          buttonRefCallback={(i, el) => {
            buttonRefs.current[i] = el;
          }}
        />
      </nav>
    </div>
  );
};

export default Dock;
