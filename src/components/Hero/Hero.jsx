import React from "react";
import { motion } from "framer-motion";
import Portrait from "./Portrait";
import SocialLinks from "./SocialLinks";

const Hero = () => {
  return (
    <div className="relative w-full flex-1 flex flex-col justify-center overflow-hidden">
      {/* ── Diagonal Laser Divider (Section 8: 50.6% Top -> 37% Bottom) ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <filter id="laserLineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="diagonalLineGrad" x1="50.6%" y1="0%" x2="37%" y2="100%">
            <stop offset="0%" stopColor="#FF123D" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#FF1744" stopOpacity="1" />
            <stop offset="100%" stopColor="#C40026" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Diagonal Slanted Line: 2px stroke equivalent */}
        <line
          x1="50.6"
          y1="0"
          x2="37"
          y2="100"
          stroke="url(#diagonalLineGrad)"
          strokeWidth="0.25"
          filter="url(#laserLineGlow)"
        />
        <line
          x1="50.6"
          y1="0"
          x2="37"
          y2="100"
          stroke="#FFFFFF"
          strokeWidth="0.08"
          opacity="0.85"
        />
      </svg>

      {/* ── Left Panel Content: Flush Aligned with Logo (9.8% on 1920x1080) ── */}
      <div className="w-full z-20 px-[6%] xl:px-[8%] 2xl:px-[9.8%] flex flex-col justify-center my-auto pb-6 sm:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Hi, I am */}
          <h2 className="text-[#FFFFFF] text-2xl sm:text-3xl xl:text-[40px] 2xl:text-[44px] font-bold leading-tight mb-2 sm:mb-3 xl:mb-4 tracking-normal">
            Hi, I am
          </h2>

          {/* Shiv Prakash */}
          <h1 className="text-5xl sm:text-7xl xl:text-[88px] 2xl:text-[94px] font-extrabold tracking-tight leading-[1.06] mb-3 sm:mb-4 xl:whitespace-nowrap">
            <span className="text-[#FFFFFF]">Shiv </span>
            <span className="text-[#FF123D] drop-shadow-[0_0_28px_rgba(255,18,61,0.65)]">
              Prakash
            </span>
          </h1>

          {/* Full-Stack Developer / MERN Developer */}
          <p className="text-[#AFAFAF] text-base sm:text-xl xl:text-[25px] 2xl:text-[27px] font-semibold tracking-normal mb-8 sm:mb-11 xl:mb-14">
            Full-Stack Developer / MERN Developer
          </p>

          {/* Four Square Social Icons (Section 7) */}
          <SocialLinks />
        </motion.div>
      </div>

      {/* ── Right Panel: Cinematic Portrait with Red Halo (Section 9) ── */}
      <Portrait />
    </div>
  );
};

export default Hero;
