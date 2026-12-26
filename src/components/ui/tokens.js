const MAC_EASE = [0.22, 1, 0.36, 1];

export const MOTION = {
  ease: MAC_EASE,
  press: { duration: 0.15, ease: MAC_EASE },
  control: { duration: 0.2, ease: MAC_EASE },
  reveal: { duration: 0.24, ease: MAC_EASE },
  window: { duration: 0.28, ease: MAC_EASE },
  glassHighlight: {
    topSheen: "inset 0 1px 0 rgba(255, 255, 255, 0.28)",
    subtleSheen: "inset 0 1px 0 rgba(255, 255, 255, 0.18)",
  },
};

export const TONE_STYLES = {
  indigo: {
    color: "var(--mac-accent-indigo)",
    backgroundColor: "var(--mac-accent-indigo-bg)",
    borderColor: "var(--mac-accent-indigo-border)",
  },
  violet: {
    color: "var(--mac-accent-violet)",
    backgroundColor: "var(--mac-accent-violet-bg)",
    borderColor: "var(--mac-accent-violet-border)",
  },
  sky: {
    color: "var(--mac-accent-sky)",
    backgroundColor: "var(--mac-accent-sky-bg)",
    borderColor: "var(--mac-accent-sky-border)",
  },
  emerald: {
    color: "var(--mac-accent-emerald)",
    backgroundColor: "var(--mac-accent-emerald-bg)",
    borderColor: "var(--mac-accent-emerald-border)",
  },
  coral: {
    color: "var(--mac-accent-coral)",
    backgroundColor: "var(--mac-accent-coral-bg)",
    borderColor: "var(--mac-accent-coral-border)",
  },
};
