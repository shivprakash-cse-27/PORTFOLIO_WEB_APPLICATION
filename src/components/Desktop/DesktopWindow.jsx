import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiX, FiMinus, FiMaximize2, FiMinimize2 } from "react-icons/fi";
import { MENU_BAR_HEIGHT, DOCK_RESERVED_BOTTOM } from "./desktopConfig";
import { MOTION } from "../ui/tokens";

const DesktopWindow = ({
  id,
  title,
  windowState,
  isFocused,
  isMobile,
  isTouchDevice,
  reducedMotion,
  viewport,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}) => {
  const { x, y, width, height, zIndex, isMaximized, originRect } = windowState;
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  const vw = viewport.width;
  const vh = viewport.height;

  const targetW = isMaximized
    ? Math.max(320, vw - 32)
    : Math.min(width, vw - 24);
  const targetH = isMaximized
    ? Math.max(340, vh - MENU_BAR_HEIGHT - DOCK_RESERVED_BOTTOM - 8)
    : Math.min(height, vh - MENU_BAR_HEIGHT - DOCK_RESERVED_BOTTOM - 8);

  const targetX = isMaximized
    ? 16
    : Math.max(-targetW + 160, Math.min(vw - 160, x));
  const targetY = isMaximized
    ? MENU_BAR_HEIGHT + 8
    : Math.max(MENU_BAR_HEIGHT + 4, Math.min(vh - 128, y));

  let deltaX = 0;
  let deltaY = 0;
  if (originRect && !isMobile && !reducedMotion) {
    const iconCx = originRect.left + originRect.width / 2;
    const iconCy = originRect.top + originRect.height / 2;
    const winCx = targetX + targetW / 2;
    const winCy = targetY + targetH / 2;
    deltaX = iconCx - winCx;
    deltaY = iconCy - winCy;
  }

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const nextX = Math.max(
        -targetW + 160,
        Math.min(vw - 160, dragRef.current.originX + dx)
      );
      const nextY = Math.max(
        MENU_BAR_HEIGHT + 4,
        Math.min(vh - 128, dragRef.current.originY + dy)
      );
      onMove(id, nextX, nextY);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      dragRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [isDragging, id, onMove, targetW, vw, vh]);

  const handleTitleBarPointerDown = (e) => {
    onFocus(id);
    if (isMobile || isTouchDevice || isMaximized) return;
    if (e.target.closest("button")) return;
    if (e.button !== 0) return;

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: targetX,
      originY: targetY,
    };
    setIsDragging(true);
  };

  if (isMobile) {
    return (
      <motion.section
        key={`${id}-mobile`}
        role="dialog"
        aria-label={title}
        aria-modal="false"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
        transition={MOTION.window}
        style={{
          zIndex,
          backgroundColor: "var(--mac-window-bg)",
          borderColor: "var(--mac-window-border)",
          boxShadow:
            "var(--mac-shadow-window), inset 0 1px 0 var(--mac-window-highlight)",
        }}
        className="fixed top-10 bottom-[78px] left-2.5 right-2.5 flex flex-col rounded-2xl overflow-hidden mac-glass-window border transition-[background-color,border-color,box-shadow] duration-200"
      >
        <div
          className="flex items-center justify-between px-4 py-3 border-b shrink-0"
          style={{
            backgroundColor: "var(--mac-titlebar-bg)",
            borderColor: "var(--mac-titlebar-border)",
          }}
        >
          <h2 className="text-sm font-semibold text-[var(--mac-text-primary)] truncate pr-3">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => onClose(id)}
            aria-label={`Close ${title}`}
            className="w-7 h-7 rounded-full bg-[var(--mac-surface-subtle)] hover:bg-[var(--mac-surface-hover)] hover:brightness-110 hover:scale-105 active:scale-90 transition-all duration-150 flex items-center justify-center text-[var(--mac-text-primary)] cursor-pointer
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <FiX size={15} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-window-scroll">
          {children}
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      key={`${id}-desktop`}
      role="dialog"
      aria-label={title}
      onPointerDown={() => onFocus(id)}
      initial={
        reducedMotion
          ? { opacity: 0, x: targetX, y: targetY, width: targetW, height: targetH }
          : {
              opacity: 0,
              scale: originRect ? 0.16 : 0.94,
              x: targetX + deltaX,
              y: targetY + deltaY,
              width: targetW,
              height: targetH,
            }
      }
      animate={{
        opacity: 1,
        scale: 1,
        x: targetX,
        y: targetY,
        width: targetW,
        height: targetH,
      }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: originRect ? 0.18 : 0.94,
              x: targetX + deltaX,
              y: targetY + deltaY,
            }
      }
      transition={{
        duration: isDragging ? 0 : reducedMotion ? 0.16 : MOTION.window.duration,
        ease: MOTION.ease,
      }}
      style={{
        zIndex,
        position: "fixed",
        top: 0,
        left: 0,
        backgroundColor: isFocused
          ? "var(--mac-window-bg)"
          : "var(--mac-window-bg-inactive)",
        borderColor: isFocused
          ? "var(--mac-window-border)"
          : "var(--mac-window-border-inactive)",
        boxShadow: isFocused
          ? "var(--mac-shadow-window), inset 0 1px 0 var(--mac-window-highlight)"
          : "var(--mac-shadow-window-inactive), inset 0 1px 0 var(--mac-window-highlight)",
      }}
      className="flex flex-col rounded-2xl overflow-hidden mac-glass-window border transition-[background-color,border-color,box-shadow] duration-200"
    >
      {/* Translucent Title Bar */}
      <div
        onPointerDown={handleTitleBarPointerDown}
        onDoubleClick={(e) => {
          if (e.target.closest("button")) return;
          onToggleMaximize(id);
        }}
        style={{
          backgroundColor: "var(--mac-titlebar-bg)",
          borderColor: "var(--mac-titlebar-border)",
        }}
        className={`relative h-11 px-4 flex items-center justify-between shrink-0 select-none border-b
          ${!isMaximized && !isTouchDevice ? "cursor-grab active:cursor-grabbing" : "cursor-default"}`}
      >
        {/* macOS Traffic Lights */}
        <div
          className="group/lights flex items-center gap-2 z-10"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onClose(id)}
            aria-label={`Close ${title}`}
            title="Close"
            className="w-3.5 h-3.5 rounded-full bg-[#FF5F57] border border-black/20 flex items-center justify-center
              text-black/75 hover:brightness-110 hover:scale-110 active:scale-90 transition-all duration-150 cursor-pointer
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <FiX
              size={9}
              strokeWidth={3}
              className="opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100 transition-opacity duration-150"
            />
          </button>

          <button
            type="button"
            onClick={() => onMinimize(id)}
            aria-label={`Minimize ${title}`}
            title="Minimize"
            className="w-3.5 h-3.5 rounded-full bg-[#FEBC2E] border border-black/20 flex items-center justify-center
              text-black/75 hover:brightness-110 hover:scale-110 active:scale-90 transition-all duration-150 cursor-pointer
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <FiMinus
              size={9}
              strokeWidth={3}
              className="opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100 transition-opacity duration-150"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleMaximize(id)}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            title={isMaximized ? "Restore" : "Maximize"}
            className="w-3.5 h-3.5 rounded-full bg-[#28C840] border border-black/20 flex items-center justify-center
              text-black/75 hover:brightness-110 hover:scale-110 active:scale-90 transition-all duration-150 cursor-pointer
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            {isMaximized ? (
              <FiMinimize2
                size={8}
                strokeWidth={3}
                className="opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100 transition-opacity duration-150"
              />
            ) : (
              <FiMaximize2
                size={8}
                strokeWidth={3}
                className="opacity-0 group-hover/lights:opacity-100 group-focus-within/lights:opacity-100 transition-opacity duration-150"
              />
            )}
          </button>
        </div>

        {/* Centered Window Title */}
        <h2
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 text-[13px] font-semibold tracking-tight truncate max-w-[55%] transition-colors duration-200
            ${isFocused ? "text-[var(--mac-text-primary)]" : "text-[var(--mac-text-muted)]"}`}
        >
          {title}
        </h2>

        <div className="w-12" aria-hidden="true" />
      </div>

      {/* Scrollable Window Body */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-window-scroll">
        {children}
      </div>
    </motion.section>
  );
};

export default DesktopWindow;
