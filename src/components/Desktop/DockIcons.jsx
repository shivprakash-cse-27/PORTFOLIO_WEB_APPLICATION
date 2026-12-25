const ICON_CONFIG = {
  home: {
    gradient: "linear-gradient(155deg, #253052 0%, #161d36 58%, #0e1326 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[58%] h-[58%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="homeGlyph" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <linearGradient id="homeAccent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9a8b" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>
        <path
          d="M16 4.5L5.2 13.4a1.2 1.2 0 0 0-.4.9v11.5A1.8 1.8 0 0 0 6.6 27.6h5.8a1 1 0 0 0 1-1v-6.2a1.4 1.4 0 0 1 1.4-1.4h2.4a1.4 1.4 0 0 1 1.4 1.4v6.2a1 1 0 0 0 1 1h5.8a1.8 1.8 0 0 0 1.8-1.8V14.3a1.2 1.2 0 0 0-.4-.9L16 4.5z"
          fill="url(#homeGlyph)"
        />
        <circle cx="16" cy="13.2" r="2.1" fill="url(#homeAccent)" />
      </svg>
    ),
  },
  about: {
    gradient: "linear-gradient(155deg, #3b82f6 0%, #2563eb 58%, #1d4ed8 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[58%] h-[58%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aboutCard" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="11.2" r="4.8" fill="url(#aboutCard)" />
        <path
          d="M6.8 25.4c0-4.3 4.1-7.4 9.2-7.4s9.2 3.1 9.2 7.4a1.6 1.6 0 0 1-1.6 1.6H8.4a1.6 1.6 0 0 1-1.6-1.6z"
          fill="url(#aboutCard)"
        />
      </svg>
    ),
  },
  skills: {
    gradient: "linear-gradient(155deg, #8b5cf6 0%, #6d28d9 60%, #4c1d95 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[58%] h-[58%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.32)]"
        aria-hidden="true"
      >
        <rect x="11" y="3.5" width="2.4" height="3.2" rx="1" fill="#ddd6fe" />
        <rect x="18.6" y="3.5" width="2.4" height="3.2" rx="1" fill="#ddd6fe" />
        <rect x="11" y="25.3" width="2.4" height="3.2" rx="1" fill="#ddd6fe" />
        <rect x="18.6" y="25.3" width="2.4" height="3.2" rx="1" fill="#ddd6fe" />
        <rect x="3.5" y="11" width="3.2" height="2.4" rx="1" fill="#ddd6fe" />
        <rect x="3.5" y="18.6" width="3.2" height="2.4" rx="1" fill="#ddd6fe" />
        <rect x="25.3" y="11" width="3.2" height="2.4" rx="1" fill="#ddd6fe" />
        <rect x="25.3" y="18.6" width="3.2" height="2.4" rx="1" fill="#ddd6fe" />
        <rect x="7" y="7" width="18" height="18" rx="4.2" fill="#ffffff" />
        <rect x="11.5" y="11.5" width="9" height="9" rx="2" fill="#6d28d9" />
        <rect x="14" y="14" width="4" height="4" rx="1" fill="#ede9fe" />
      </svg>
    ),
  },
  work: {
    gradient: "linear-gradient(155deg, #38bdf8 0%, #2563eb 58%, #1e40af 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[60%] h-[60%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <path
          d="M4.5 9.2A2.7 2.7 0 0 1 7.2 6.5h5.2c.8 0 1.5.4 2 1l1.2 1.5h9.2a2.7 2.7 0 0 1 2.7 2.7v2H4.5v-4.5z"
          fill="#bae6fd"
        />
        <rect x="4.5" y="11" width="23" height="14.5" rx="3" fill="#ffffff" />
        <rect x="8.5" y="15.2" width="15" height="2" rx="1" fill="#93c5fd" />
        <rect x="8.5" y="19.2" width="10" height="2" rx="1" fill="#bfdbfe" />
      </svg>
    ),
  },
  experience: {
    gradient: "linear-gradient(155deg, #10b981 0%, #059669 58%, #065f46 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[58%] h-[58%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <path
          d="M11.8 9.2V7.4A2.2 2.2 0 0 1 14 5.2h4a2.2 2.2 0 0 1 2.2 2.2v1.8h-2.2V7.4h-4v1.8h-2.2z"
          fill="#d1fae5"
        />
        <rect x="4.5" y="9.2" width="23" height="16.8" rx="3.2" fill="#ffffff" />
        <path d="M4.5 15.2h23v2.2h-23z" fill="#6ee7b7" />
        <rect x="14" y="14" width="4" height="4.4" rx="1.2" fill="#059669" />
      </svg>
    ),
  },
  education: {
    gradient: "linear-gradient(155deg, #818cf8 0%, #4f46e5 58%, #312e81 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[62%] h-[62%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.32)]"
        aria-hidden="true"
      >
        <path
          d="M16 6.2L3.8 12.2 16 18.2l12.2-6L16 6.2z"
          fill="#ffffff"
        />
        <path
          d="M8.5 16.4v5.3c0 2 3.4 4.1 7.5 4.1s7.5-2.1 7.5-4.1v-5.3l-7.5 3.7-7.5-3.7z"
          fill="#c7d2fe"
        />
        <rect x="25.2" y="13.2" width="2" height="8" rx="1" fill="#e0e7ff" />
        <circle cx="26.2" cy="22.1" r="1.5" fill="#ffffff" />
      </svg>
    ),
  },
  contact: {
    gradient: "linear-gradient(155deg, #fb7185 0%, #e11d48 58%, #9f1239 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[58%] h-[58%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      >
        <rect x="4.5" y="7.5" width="23" height="17" rx="3.2" fill="#ffffff" />
        <path
          d="M5.6 8.8l9.3 7.3a1.8 1.8 0 0 0 2.2 0l9.3-7.3"
          fill="none"
          stroke="#e11d48"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  settings: {
    gradient: "linear-gradient(155deg, #94a3b8 0%, #475569 58%, #1e293b 100%)",
    renderSymbol: () => (
      <svg
        viewBox="0 0 32 32"
        className="w-[60%] h-[60%] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.36)]"
        aria-hidden="true"
      >
        <path
          d="M14.1 4.2h3.8l.7 2.8c.7.2 1.3.5 1.9.9l2.6-1.4 2.7 2.7-1.4 2.6c.4.6.7 1.2.9 1.9l2.8.7v3.8l-2.8.7c-.2.7-.5 1.3-.9 1.9l1.4 2.6-2.7 2.7-2.6-1.4c-.6.4-1.2.7-1.9.9l-.7 2.8h-3.8l-.7-2.8c-.7-.2-1.3-.5-1.9-.9l-2.6 1.4-2.7-2.7 1.4-2.6c-.4-.6-.7-1.2-.9-1.9l-2.8-.7v-3.8l2.8-.7c.2-.7.5-1.3.9-1.9L6.2 9.2l2.7-2.7 2.6 1.4c.6-.4 1.2-.7 1.9-.9l.7-2.8z"
          fill="#f1f5f9"
        />
        <circle cx="16" cy="16" r="5.2" fill="#475569" />
        <circle cx="16" cy="16" r="2.3" fill="#e2e8f0" />
      </svg>
    ),
  },
};

export const DockAppIcon = ({ id }) => {
  const cfg = ICON_CONFIG[id] || ICON_CONFIG.home;

  return (
    <div
      className="relative w-full h-full rounded-[23%] flex items-center justify-center overflow-hidden border border-white/25"
      style={{
        background: cfg.gradient,
        boxShadow:
          "0 6px 14px rgba(2, 6, 20, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.44), inset 0 -1.5px 2px rgba(0, 0, 0, 0.28)",
      }}
    >
      {/* Subtle top-half bevel highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[42%] opacity-25"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 100%)",
        }}
      />
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {cfg.renderSymbol()}
      </div>
    </div>
  );
};
