import { useEffect, useState } from "react";

const formatMenuDateTime = (date) => {
  const datePart = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);

  const timePart = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return { datePart, timePart };
};

const MenuBar = ({ onMonogramClick }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const { datePart, timePart } = formatMenuDateTime(now);

  return (
    <header
      className="fixed top-0 left-0 right-0 h-8 z-[95] px-3.5 sm:px-5 flex items-center justify-between
        bg-[#070b18]/70 backdrop-blur-xl border-b border-white/[0.08]
        shadow-[0_1px_12px_rgba(0,0,0,0.35)] select-none"
      aria-label="System menu bar"
    >
      {/* Left: Portfolio Monogram */}
      <button
        type="button"
        onClick={onMonogramClick}
        className="flex items-center gap-2 px-2 py-0.5 rounded-md text-xs font-semibold tracking-tight
          text-white/90 hover:text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
        title="Open Welcome — Shiv Prakash"
        aria-label="Shiv Prakash portfolio monogram, open Welcome window"
      >
        <span className="font-bold text-[#FF8577] tracking-tighter">&lt;/&gt;</span>
        <span className="font-bold tracking-tight">SP</span>
        <span className="hidden sm:inline text-white/55 font-medium">
          · Shiv Prakash
        </span>
      </button>

      {/* Right: Live Date & Time */}
      <div
        className="flex items-center gap-2.5 text-[11.5px] sm:text-xs font-medium text-white/85 tabular-nums tracking-tight"
        aria-live="off"
      >
        <span className="hidden sm:inline text-white/75">{datePart}</span>
        <span className="text-white/95 font-semibold">{timePart}</span>
      </div>
    </header>
  );
};

export default MenuBar;
