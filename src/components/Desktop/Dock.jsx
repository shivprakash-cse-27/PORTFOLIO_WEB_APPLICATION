import { useRef, useState } from "react";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  PORTFOLIO_SECTIONS,
  SETTINGS_SECTION,
  DESKTOP_SECTIONS,
} from "./desktopConfig";
import { DOCK_ICON_META } from "./dockIconRegistry";
import { DockAppIcon } from "./DockIcons";
import Tooltip from "../ui/Tooltip";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";

const BASE_SIZE = 48;
const MAX_SIZE = 68;
const DISTANCE_LIMIT = 136;

const DockItem = ({
  section,
  mouseX,
  enableMagnification,
  reducedMotion,
  isMobile,
  isActive,
  isOpen,
  onSelect,
  onHoverIcon,
  onKeyNavigate,
  itemIndex,
  buttonRefCallback,
}) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const bounceControls = useAnimationControls();
  const meta = DOCK_ICON_META[section.id] || { label: section.label };

  const distance = useTransform(mouseX, (val) => {
    if (!enableMagnification || val === Infinity) return DISTANCE_LIMIT + 1;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return DISTANCE_LIMIT + 1;
    return val - (bounds.left + bounds.width / 2);
  });

  const widthSync = useTransform(
    distance,
    [-DISTANCE_LIMIT, -68, 0, 68, DISTANCE_LIMIT],
    [BASE_SIZE, 56, MAX_SIZE, 56, BASE_SIZE]
  );

  const animatedSize = useSpring(widthSync, {
    mass: 0.12,
    stiffness: 280,
    damping: 22,
  });

  const handleActivate = () => {
    const rect = ref.current?.getBoundingClientRect() || null;
    if (!reducedMotion && (!isOpen || !isActive)) {
      bounceControls.start({
        y: [0, -9, 0, -3, 0],
        transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
      });
    }
    onSelect(section.id, rect, { source: "dock" });
  };

  const handleMouseEnter = () => {
    setHovered(true);
    onHoverIcon?.(section.id);
  };

  const setRefs = (el) => {
    ref.current = el;
    buttonRefCallback(itemIndex, el);
  };

  return (
    <div className="relative flex flex-col items-center justify-end">
      <Tooltip show={hovered && !isMobile} label={meta.label} />

      <motion.button
        ref={setRefs}
        type="button"
        onClick={handleActivate}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onKeyDown={(e) => onKeyNavigate(e, itemIndex)}
        aria-label={meta.label}
        aria-current={isActive ? "page" : undefined}
        style={
          enableMagnification
            ? {
                width: animatedSize,
                height: animatedSize,
                transformOrigin: "bottom center",
              }
            : { transformOrigin: "bottom center" }
        }
        whileTap={
          reducedMotion
            ? undefined
            : { scale: 0.94, transition: { duration: 0.15 } }
        }
        className={`relative flex items-center justify-center rounded-xl cursor-pointer
          transition-[filter] duration-150 hover:brightness-110
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-desktop-bg)]
          ${
            enableMagnification
              ? "will-change-[width,height]"
              : isMobile
              ? "w-9 h-9"
              : "w-12 h-12 hover:-translate-y-0.5"
          }`}
      >
        <motion.div animate={bounceControls} className="w-full h-full">
          <DockAppIcon id={section.id} />
        </motion.div>
      </motion.button>

      {/* Restrained Active / Open Section Indicator Dot */}
      <div className="mt-1 h-1.5 flex items-center justify-center">
        <span
          className="rounded-full transition-all duration-200"
          style={{
            width: isActive ? "5px" : "4px",
            height: isActive ? "5px" : "4px",
            opacity: isActive || isOpen ? 1 : 0,
            backgroundColor: isActive
              ? "var(--mac-dock-dot)"
              : "var(--mac-dock-dot-muted)",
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
  const lastHoveredIdRef = useRef(null);

  const enableMagnification =
    dockMagnification && !isMobile && !isTouchDevice && !reducedMotion;

  const handleHoverIcon = (sectionId) => {
    if (isMobile || isTouchDevice || reducedMotion) return;
    if (lastHoveredIdRef.current === sectionId) return;
    lastHoveredIdRef.current = sectionId;
    soundManager.play(SOUND_EVENTS.DOCK_HOVER, { fromGesture: false });
  };

  const handleDockMouseLeave = () => {
    lastHoveredIdRef.current = null;
    if (enableMagnification) {
      mouseX.set(Infinity);
    }
  };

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
    } else if (e.key === "Home") {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      buttonRefs.current[DESKTOP_SECTIONS.length - 1]?.focus();
    }
  };

  const settingsWin = windows[SETTINGS_SECTION.id];
  const settingsOpen = Boolean(settingsWin?.isOpen);
  const settingsActive =
    activeId === SETTINGS_SECTION.id &&
    settingsOpen &&
    !settingsWin?.isMinimized;

  return (
    <div className="fixed bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[calc(100vw-16px)]">
      <nav
        aria-label="Portfolio Dock"
        role="toolbar"
        onMouseMove={
          enableMagnification ? (e) => mouseX.set(e.clientX) : undefined
        }
        onMouseLeave={handleDockMouseLeave}
        style={{
          backgroundColor: "var(--mac-dock-bg)",
          borderColor: "var(--mac-dock-border)",
          boxShadow: "var(--mac-shadow-dock)",
        }}
        className={`flex items-end justify-center mac-glass-chrome border overflow-visible transition-colors duration-200
          ${
            isMobile
              ? "gap-1.5 px-2.5 pt-2 pb-1.5 rounded-2xl"
              : "gap-2.5 px-3.5 pt-2.5 pb-1.5 rounded-[22px] h-[72px]"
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
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              isActive={isActive}
              isOpen={isOpen}
              onSelect={onSelectSection}
              onHoverIcon={handleHoverIcon}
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
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          isActive={settingsActive}
          isOpen={settingsOpen}
          onSelect={onSelectSection}
          onHoverIcon={handleHoverIcon}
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
