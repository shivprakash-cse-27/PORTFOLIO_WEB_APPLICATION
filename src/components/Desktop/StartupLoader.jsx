import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const BLADE_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

const SYSTEM_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", system-ui, sans-serif';

// eslint-disable-next-line react/prop-types
const StartupLoader = ({ reducedMotion = false }) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    overlayRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      ref={overlayRef}
      tabIndex={-1}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0.06 : 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#000000] select-none outline-none pointer-events-auto"
      aria-modal="true"
      aria-label="Portfolio startup screen"
    >
      <motion.div
        initial={{ opacity: reducedMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
        className="flex flex-col items-center justify-center gap-4"
      >
        <p
          className="m-0 text-white text-[20px] sm:text-[21px] font-medium leading-tight tracking-[-0.015em]"
          style={{
            fontFamily: SYSTEM_FONT_STACK,
            fontWeight: 500,
            color: "#ffffff",
          }}
        >
          Shiv Prakash
        </p>

        <div
          role="status"
          aria-live="polite"
          aria-label="Loading Shiv Prakash portfolio"
          className="flex items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[22px] h-[22px]"
            aria-hidden="true"
          >
            {BLADE_ANGLES.map((angle, idx) => {
              const staticOpacity = Number(
                (0.26 + ((idx + 1) / BLADE_ANGLES.length) * 0.64).toFixed(2)
              );

              return (
                <rect
                  key={angle}
                  x="11"
                  y="2.2"
                  width="2"
                  height="5.2"
                  rx="1"
                  fill="#ffffff"
                  transform={`rotate(${angle} 12 12)`}
                  className={reducedMotion ? undefined : "mac-spinner-blade"}
                  style={
                    reducedMotion
                      ? { opacity: staticOpacity }
                      : {
                          animationDelay: `${-(
                            (BLADE_ANGLES.length - idx) /
                            BLADE_ANGLES.length
                          ).toFixed(4)}s`,
                        }
                  }
                />
              );
            })}
          </svg>
          <span className="sr-only">Loading portfolio desktop…</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StartupLoader;
