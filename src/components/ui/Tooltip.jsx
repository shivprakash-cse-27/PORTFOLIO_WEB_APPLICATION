import { AnimatePresence, motion } from "framer-motion";
import { MOTION } from "./tokens";

const Tooltip = ({ show, label, className = "" }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 4, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.95 }}
          transition={MOTION.control}
          className={`pointer-events-none absolute -top-10 px-2.5 py-1 rounded-lg whitespace-nowrap
            mac-glass-chrome border text-[11px] font-semibold
            shadow-[0_8px_20px_rgba(0,0,0,0.28)] z-30 ${className}`}
          style={{
            backgroundColor: "var(--mac-tooltip-bg)",
            borderColor: "var(--mac-card-border)",
            color: "var(--mac-tooltip-text)",
          }}
        >
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Tooltip;
