import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { DESKTOP_SECTIONS } from "./desktopConfig";
import { DockAppIcon } from "./DockIcons";

const BASE_SIZE = 48;
const MAX_SIZE = 72;
const DISTANCE_LIMIT = 145;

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
    [-DISTANCE_LIMIT, -75, 0, 75, DISTANCE_LIMIT],
    [BASE_SIZE, 56, MAX_SIZE, 56, BASE_SIZE]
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
      {/* Hover / Keyboard Focus Label Above Icon */}
      <AnimatePresence>
        {hovered && !isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="pointer-events-none absolute -top-10 px-2.5 py-1 rounded-lg whitespace-nowrap
              bg-[#0a0f22]/90 backdrop-blur-xl border border-white/15 text-[11px] font-semibold text-white/95
              shadow-[0_8px_20px_rgba(0,0,0,0.45)] z-20"
            role="tooltip"
          >
            {section.label}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dock Icon Button */}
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
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8577] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f22]
          ${
            enableMagnification
              ? "will-change-[width,height]"
              : isMobile
              ? "w-10 h-10"
              : "w-12 h-12 transition-transform duration-200 hover:-translate-y-0.5"
          }`}
      >
        <DockAppIcon id={section.id} />
      </motion.button>

      {/* Active / Open Section Indicator Dot */}
      <div className="mt-1 h-1.5 flex items-center justify-center">
        <span
          className={`rounded-full transition-all duration-200 ${
            isActive
              ? "w-1.5 h-1.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)] opacity-100"
              : isOpen
              ? "w-1 h-1 bg-white/50 opacity-100"
              : "w-1 h-1 opacity-0"
          }`}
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
  onSelectSection,
}) => {
  const mouseX = useMotionValue(Infinity);
  const buttonRefs = useRef([]);

  const enableMagnification = !isMobile && !isTouchDevice && !reducedMotion;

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

  return (
    <div className="fixed bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[calc(100vw-16px)]">
      <nav
        aria-label="Portfolio Dock"
        role="toolbar"
        onMouseMove={
          enableMagnification ? (e) => mouseX.set(e.clientX) : undefined
        }
        onMouseLeave={
          enableMagnification ? () => mouseX.set(Infinity) : undefined
        }
        className={`flex items-end justify-center
          bg-[#0c1126]/65 backdrop-blur-2xl
          border border-white/[0.16] border-t-white/[0.26]
          shadow-[0_20px_55px_rgba(2,5,16,0.75),inset_0_1px_1px_rgba(255,255,255,0.22)]
          ${
            isMobile
              ? "gap-2 px-2.5 pt-2 pb-1.5 rounded-2xl"
              : "gap-2.5 px-3.5 pt-2.5 pb-1.5 rounded-[22px] h-[70px]"
          }`}
      >
        {DESKTOP_SECTIONS.map((section, idx) => {
          const win = windows[section.id];
          const isOpen = Boolean(win?.isOpen);
          const isActive = activeId === section.id && isOpen && !win?.isMinimized;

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
      </nav>
    </div>
  );
};

export default Dock;
