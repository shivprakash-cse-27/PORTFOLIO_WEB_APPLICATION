import React from "react";
import { motion } from "framer-motion";
import shivPortrait from "../../assets/shiv-portrait.png";

const Portrait = () => {
  return (
    <div className="absolute right-0 top-0 bottom-0 w-[52%] xl:w-[55%] 2xl:w-[56%] flex items-end justify-center sm:justify-end pr-0 xl:pr-[2%] pointer-events-none select-none z-10 overflow-hidden">
      {/* ── High-Resolution Cinematic Portrait with Glowing Red Halo (Section 9) ── */}
      <motion.img
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        src={shivPortrait}
        alt="Shiv Prakash - Full-Stack Developer"
        className="w-auto h-[86%] sm:h-[90%] xl:h-[93%] max-h-[920px] object-contain object-bottom filter contrast-105 brightness-105"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 100%)",
        }}
      />
    </div>
  );
};

export default Portrait;
