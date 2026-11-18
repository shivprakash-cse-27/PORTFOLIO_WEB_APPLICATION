import React from "react";
import { motion } from "framer-motion";
import shivPortrait from "../../assets/shiv-portrait.png";

const Portrait = () => {
  return (
    <div className="absolute right-0 top-0 bottom-0 w-[48%] xl:w-[50%] flex items-end justify-center pointer-events-none select-none z-10 overflow-hidden">
      {/* ── Deep Crimson Ambient Spotlight Behind Portrait ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[650px] xl:w-[780px] h-[520px] sm:h-[650px] xl:h-[780px] rounded-full pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 18, 61, 0.42) 0%, rgba(138, 0, 29, 0.22) 38%, rgba(5, 2, 3, 0) 70%)",
          filter: "blur(45px)",
        }}
      />

      {/* ── High-Resolution Cinematic Cutout of Shiv Prakash ── */}
      <motion.img
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        src={shivPortrait}
        alt="Shiv Prakash - Full-Stack Developer"
        className="w-auto h-[86%] sm:h-[88%] xl:h-[91%] max-h-[900px] object-contain object-bottom filter contrast-110 brightness-105"
      />
    </div>
  );
};

export default Portrait;
