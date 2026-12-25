import React from "react";
import { FiUser, FiCpu, FiFolder, FiBriefcase, FiSend } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

const ICON_CONFIG = {
  home: {
    gradient: "linear-gradient(145deg, #27325c 0%, #151b38 55%, #0c1026 100%)",
    glow: "rgba(129, 140, 248, 0.35)",
    renderSymbol: () => (
      <div className="flex flex-col items-center justify-center leading-none">
        <span className="text-[15px] sm:text-[17px] font-extrabold tracking-tighter text-[#FF8577] drop-shadow-[0_1px_6px_rgba(255,133,119,0.55)]">
          &lt;/&gt;
        </span>
      </div>
    ),
  },
  about: {
    gradient: "linear-gradient(145deg, #38bdf8 0%, #2563eb 65%, #1d4ed8 100%)",
    glow: "rgba(56, 189, 248, 0.35)",
    renderSymbol: () => <FiUser className="w-[46%] h-[46%] text-white drop-shadow-sm" strokeWidth={2.3} />,
  },
  skills: {
    gradient: "linear-gradient(145deg, #c084fc 0%, #7c3aed 60%, #4c1d95 100%)",
    glow: "rgba(167, 139, 250, 0.35)",
    renderSymbol: () => <FiCpu className="w-[46%] h-[46%] text-white drop-shadow-sm" strokeWidth={2.2} />,
  },
  work: {
    gradient: "linear-gradient(145deg, #60a5fa 0%, #4f46e5 60%, #312e81 100%)",
    glow: "rgba(96, 165, 250, 0.38)",
    renderSymbol: () => <FiFolder className="w-[46%] h-[46%] text-white drop-shadow-sm" strokeWidth={2.2} />,
  },
  experience: {
    gradient: "linear-gradient(145deg, #34d399 0%, #0d9488 60%, #115e59 100%)",
    glow: "rgba(52, 211, 153, 0.35)",
    renderSymbol: () => <FiBriefcase className="w-[46%] h-[46%] text-white drop-shadow-sm" strokeWidth={2.2} />,
  },
  education: {
    gradient: "linear-gradient(145deg, #a78bfa 0%, #6366f1 60%, #3730a3 100%)",
    glow: "rgba(167, 139, 250, 0.35)",
    renderSymbol: () => <FaGraduationCap className="w-[48%] h-[48%] text-white drop-shadow-sm" />,
  },
  contact: {
    gradient: "linear-gradient(145deg, #ff8577 0%, #f43f5e 60%, #be123c 100%)",
    glow: "rgba(255, 133, 119, 0.42)",
    renderSymbol: () => <FiSend className="w-[44%] h-[44%] text-white -translate-x-[1px] translate-y-[1px] drop-shadow-sm" strokeWidth={2.2} />,
  },
};

export const DockAppIcon = ({ id }) => {
  const cfg = ICON_CONFIG[id] || ICON_CONFIG.home;

  return (
    <div
      className="relative w-full h-full rounded-[24%] flex items-center justify-center overflow-hidden
        border border-white/25 transition-shadow duration-200"
      style={{
        background: cfg.gradient,
        boxShadow: `inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -2px 4px rgba(0,0,0,0.35), 0 8px 18px ${cfg.glow}`,
      }}
    >
      {/* Subtle macOS top specular sheen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[44%] opacity-30"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {cfg.renderSymbol()}
      </div>
    </div>
  );
};
