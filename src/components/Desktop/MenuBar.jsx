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
        mac-glass-chrome border-b shadow-[0_1px_12px_rgba(0,0,0,0.16)] select-none transition-colors duration-200"
      style={{
        backgroundColor: "var(--mac-menubar-bg)",
        borderColor: "var(--mac-menubar-border)",
        color: "var(--mac-text-primary)",
      }}
      aria-label="System menu bar"
    >
      <button
        type="button"
        onClick={() => onMonogramClick?.({ source: "menubar" })}
        className="flex items-center gap-2 px-2 py-0.5 rounded-md text-xs font-semibold tracking-tight
          hover:bg-[var(--mac-surface-subtle)] active:scale-95 transition-all duration-150 cursor-pointer
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        title="Open Welcome — Shiv Prakash"
        aria-label="Shiv Prakash portfolio monogram, open Welcome window"
      >
        <span
          className="font-bold tracking-tighter"
          style={{ color: "var(--mac-accent-coral)" }}
        >
          &lt;/&gt;
        </span>
        <span className="font-bold tracking-tight text-[var(--mac-text-primary)]">
          SP
        </span>
        <span className="hidden sm:inline text-[var(--mac-text-muted)] font-medium">
          · Shiv Prakash
        </span>
      </button>

      <div
        className="flex items-center gap-2.5 text-[11.5px] sm:text-xs font-medium tabular-nums tracking-tight"
        aria-live="off"
      >
        <span className="hidden sm:inline text-[var(--mac-text-muted)]">
          {datePart}
        </span>
        <span className="font-semibold text-[var(--mac-text-primary)]">
          {timePart}
        </span>
      </div>
    </header>
  );
};

export default MenuBar;
