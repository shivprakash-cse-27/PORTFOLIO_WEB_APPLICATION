export const SOUND_STORAGE_KEY = "sp-portfolio-sound-prefs";

export const SOUND_CATEGORIES = {
  ui: "ui",
  dock: "dock",
  window: "window",
  notification: "notification",
};

export const SOUND_EVENTS = {
  BUTTON_CLICK: "click",
  DOCK_HOVER: "dockHover",
  APP_LAUNCH: "appLaunch",
  WINDOW_OPEN: "windowOpen",
  WINDOW_CLOSE: "windowClose",
  WINDOW_MINIMIZE: "windowMinimize",
  WINDOW_MAXIMIZE: "windowMaximize",
  TAB_SWITCH: "tabSwitch",
  SETTINGS_TOGGLE: "toggle",
  WALLPAPER_CHANGE: "wallpaperChange",
  NOTIFICATION: "notification",
  SUCCESS: "success",
  ERROR: "error",
};

export const SOUND_CATALOG = {
  [SOUND_EVENTS.BUTTON_CLICK]: {
    id: SOUND_EVENTS.BUTTON_CLICK,
    label: "Button Click",
    category: SOUND_CATEGORIES.ui,
    src: "/sounds/click.wav",
    gain: 0.56,
    cooldownMs: 45,
    fallbackFreq: 1350,
    fallbackDur: 0.025,
  },
  [SOUND_EVENTS.DOCK_HOVER]: {
    id: SOUND_EVENTS.DOCK_HOVER,
    label: "Dock Hover",
    category: SOUND_CATEGORIES.dock,
    requiresDockHover: true,
    src: "/sounds/dock-hover.wav",
    gain: 0.28,
    cooldownMs: 95,
    fallbackFreq: 980,
    fallbackDur: 0.018,
  },
  [SOUND_EVENTS.APP_LAUNCH]: {
    id: SOUND_EVENTS.APP_LAUNCH,
    label: "App Launch",
    category: SOUND_CATEGORIES.dock,
    exclusiveGroup: "window-transition",
    src: "/sounds/app-launch.wav",
    gain: 0.7,
    cooldownMs: 140,
    fallbackFreq: 740,
    fallbackDur: 0.16,
  },
  [SOUND_EVENTS.WINDOW_OPEN]: {
    id: SOUND_EVENTS.WINDOW_OPEN,
    label: "Window Open",
    category: SOUND_CATEGORIES.window,
    exclusiveGroup: "window-transition",
    src: "/sounds/window-open.wav",
    gain: 0.62,
    cooldownMs: 120,
    fallbackFreq: 540,
    fallbackDur: 0.12,
  },
  [SOUND_EVENTS.WINDOW_CLOSE]: {
    id: SOUND_EVENTS.WINDOW_CLOSE,
    label: "Window Close",
    category: SOUND_CATEGORIES.window,
    exclusiveGroup: "window-transition",
    src: "/sounds/window-close.wav",
    gain: 0.62,
    cooldownMs: 120,
    fallbackFreq: 420,
    fallbackDur: 0.13,
  },
  [SOUND_EVENTS.WINDOW_MINIMIZE]: {
    id: SOUND_EVENTS.WINDOW_MINIMIZE,
    label: "Window Minimize",
    category: SOUND_CATEGORIES.window,
    exclusiveGroup: "window-transition",
    src: "/sounds/window-minimize.wav",
    gain: 0.62,
    cooldownMs: 120,
    fallbackFreq: 460,
    fallbackDur: 0.14,
  },
  [SOUND_EVENTS.WINDOW_MAXIMIZE]: {
    id: SOUND_EVENTS.WINDOW_MAXIMIZE,
    label: "Window Maximize",
    category: SOUND_CATEGORIES.window,
    exclusiveGroup: "window-transition",
    src: "/sounds/window-maximize.wav",
    gain: 0.6,
    cooldownMs: 120,
    fallbackFreq: 580,
    fallbackDur: 0.14,
  },
  [SOUND_EVENTS.TAB_SWITCH]: {
    id: SOUND_EVENTS.TAB_SWITCH,
    label: "Tab Switch",
    category: SOUND_CATEGORIES.ui,
    src: "/sounds/tab-switch.wav",
    gain: 0.48,
    cooldownMs: 45,
    fallbackFreq: 1680,
    fallbackDur: 0.02,
  },
  [SOUND_EVENTS.SETTINGS_TOGGLE]: {
    id: SOUND_EVENTS.SETTINGS_TOGGLE,
    label: "Settings Toggle",
    category: SOUND_CATEGORIES.ui,
    src: "/sounds/toggle.wav",
    gain: 0.58,
    cooldownMs: 45,
    fallbackFreq: 920,
    fallbackDur: 0.032,
  },
  [SOUND_EVENTS.WALLPAPER_CHANGE]: {
    id: SOUND_EVENTS.WALLPAPER_CHANGE,
    label: "Wallpaper Change",
    category: SOUND_CATEGORIES.window,
    exclusiveGroup: "backdrop",
    src: "/sounds/wallpaper-change.wav",
    gain: 0.68,
    cooldownMs: 220,
    fallbackFreq: 660,
    fallbackDur: 0.18,
  },
  [SOUND_EVENTS.NOTIFICATION]: {
    id: SOUND_EVENTS.NOTIFICATION,
    label: "Notification",
    category: SOUND_CATEGORIES.notification,
    exclusiveGroup: "alert",
    src: "/sounds/notification.wav",
    gain: 0.68,
    cooldownMs: 180,
    fallbackFreq: 880,
    fallbackDur: 0.16,
  },
  [SOUND_EVENTS.SUCCESS]: {
    id: SOUND_EVENTS.SUCCESS,
    label: "Success",
    category: SOUND_CATEGORIES.notification,
    exclusiveGroup: "alert",
    src: "/sounds/success.wav",
    gain: 0.72,
    cooldownMs: 180,
    fallbackFreq: 784,
    fallbackDur: 0.18,
  },
  [SOUND_EVENTS.ERROR]: {
    id: SOUND_EVENTS.ERROR,
    label: "Error",
    category: SOUND_CATEGORIES.notification,
    exclusiveGroup: "alert",
    src: "/sounds/error.wav",
    gain: 0.68,
    cooldownMs: 180,
    fallbackFreq: 280,
    fallbackDur: 0.16,
  },
};

export const DEFAULT_SOUND_PREFS = {
  masterEnabled: true,
  effectsEnabled: true,
  volume: 0.35,
  uiEnabled: true,
  dockEnabled: true,
  dockHoverEnabled: false,
  windowEnabled: true,
  notificationEnabled: true,
};

export const sanitizeSoundPrefs = (raw = {}) => {
  const volNum = Number(raw.volume);
  const safeVolume = Number.isFinite(volNum)
    ? Math.max(0, Math.min(1, volNum))
    : DEFAULT_SOUND_PREFS.volume;

  return {
    masterEnabled:
      typeof raw.masterEnabled === "boolean"
        ? raw.masterEnabled
        : DEFAULT_SOUND_PREFS.masterEnabled,
    effectsEnabled:
      typeof raw.effectsEnabled === "boolean"
        ? raw.effectsEnabled
        : DEFAULT_SOUND_PREFS.effectsEnabled,
    volume: safeVolume,
    uiEnabled:
      typeof raw.uiEnabled === "boolean"
        ? raw.uiEnabled
        : DEFAULT_SOUND_PREFS.uiEnabled,
    dockEnabled:
      typeof raw.dockEnabled === "boolean"
        ? raw.dockEnabled
        : DEFAULT_SOUND_PREFS.dockEnabled,
    dockHoverEnabled:
      typeof raw.dockHoverEnabled === "boolean"
        ? raw.dockHoverEnabled
        : DEFAULT_SOUND_PREFS.dockHoverEnabled,
    windowEnabled:
      typeof raw.windowEnabled === "boolean"
        ? raw.windowEnabled
        : DEFAULT_SOUND_PREFS.windowEnabled,
    notificationEnabled:
      typeof raw.notificationEnabled === "boolean"
        ? raw.notificationEnabled
        : DEFAULT_SOUND_PREFS.notificationEnabled,
  };
};

export const loadSoundPrefs = () => {
  if (typeof window === "undefined") return { ...DEFAULT_SOUND_PREFS };
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SOUND_PREFS };
    return sanitizeSoundPrefs(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_SOUND_PREFS };
  }
};

export const saveSoundPrefs = (prefs) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      SOUND_STORAGE_KEY,
      JSON.stringify(sanitizeSoundPrefs(prefs))
    );
  } catch {
    // ignore storage quota/privacy mode failures
  }
};
