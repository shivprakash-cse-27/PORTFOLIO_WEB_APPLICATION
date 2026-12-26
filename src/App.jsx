import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import {
  DEFAULT_WALLPAPER_ID,
  WALLPAPERS,
  WALLPAPER_BY_ID,
} from "./data/wallpapers";
import DynamicWallpaperBackdrop from "./components/Desktop/DynamicWallpaperBackdrop";
import MenuBar from "./components/Desktop/MenuBar";
import Dock from "./components/Desktop/Dock";
import DesktopWindow from "./components/Desktop/DesktopWindow";
import StartupLoader from "./components/Desktop/StartupLoader";
import { DOCK_ICON_URLS } from "./components/Desktop/dockIconRegistry";
import {
  DESKTOP_SECTIONS,
  SECTION_BY_ID,
  getInitialWindowLayout,
  resolveHashTarget,
} from "./components/Desktop/desktopConfig";
import { preloadStartupAssets } from "./utils/startupPreloader";
import {
  deleteCustomWallpaperRecord,
  listCustomWallpapers,
  prepareCustomWallpaperUpload,
  saveCustomWallpaperRecord,
  updateCustomWallpaperRecord,
} from "./utils/customWallpaperStore";
import {
  isRotationOverdue,
  loadWallpaperEngineState,
  pickNextShuffledState,
  saveWallpaperEngineState,
  selectWallpaperState,
  stepOrderedWallpaperState,
  updateRotationPrefsState,
} from "./utils/wallpaperEngine";
import shivPortrait from "./assets/shiv-portrait.png";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Settings from "./components/Settings/Settings";
import soundManager, { SOUND_EVENTS } from "./audio/SoundManager";

const STORAGE_KEYS = {
  appearance: "sp-portfolio-appearance",
  magnification: "sp-portfolio-dock-magnification",
  motion: "sp-portfolio-motion",
};

const readStoredAppearance = () => {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.appearance);
    return saved === "light" || saved === "dark" || saved === "system"
      ? saved
      : "dark";
  } catch {
    return "dark";
  }
};

const readStoredMagnification = () => {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.magnification);
    return saved === "false" ? false : true;
  } catch {
    return true;
  }
};

const readInitialMotion = () => {
  if (typeof window === "undefined") {
    return { mode: "full", hasExplicit: false };
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.motion);
    if (saved === "full" || saved === "reduced") {
      return { mode: saved, hasExplicit: true };
    }
  } catch {
    // ignore storage access issues
  }
  const osReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches || false;
  return { mode: osReduced ? "reduced" : "full", hasExplicit: false };
};

const buildInitialWindows = (initialId, vw, vh) => {
  const state = {};
  DESKTOP_SECTIONS.forEach((sec) => {
    const layout = getInitialWindowLayout(sec.id, vw, vh);
    state[sec.id] = {
      ...layout,
      isOpen: sec.id === initialId,
      isMinimized: false,
      isMaximized: false,
      zIndex: sec.id === initialId ? 20 : 10,
      originRect: null,
    };
  });
  return state;
};

const App = () => {
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(pointer: coarse)")?.matches ||
      "ontouchstart" in window
    );
  });

  // Dynamic Wallpaper Engine state & IndexedDB custom wallpapers
  const [customWallpapers, setCustomWallpapers] = useState([]);
  const [wallpaperState, setWallpaperState] = useState(() =>
    loadWallpaperEngineState({
      bundledWallpapers: WALLPAPERS,
      customWallpapers: [],
    })
  );
  const [wallpaperLoading, setWallpaperLoading] = useState(false);
  const [wallpaperError, setWallpaperError] = useState(null);
  const wallpaperReqRef = useRef(0);
  const rotationTimerRef = useRef(null);
  const rotationLockRef = useRef(false);

  const wallpaperId = wallpaperState.selectedWallpaperId;
  const allWallpapers = useMemo(
    () => [...WALLPAPERS, ...customWallpapers],
    [customWallpapers]
  );
  const allWallpapersById = useMemo(
    () => Object.fromEntries(allWallpapers.map((w) => [w.id, w])),
    [allWallpapers]
  );

  // Appearance state (light | dark | system)
  const [appearanceMode, setAppearanceMode] = useState(readStoredAppearance);
  const [osDark, setOsDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? true
      : true
  );

  // Dock magnification & Motion preferences
  const [dockMagnification, setDockMagnification] = useState(
    readStoredMagnification
  );
  const initialMotion = useRef(readInitialMotion());
  const [motionMode, setMotionMode] = useState(initialMotion.current.mode);
  const [hasExplicitMotion, setHasExplicitMotion] = useState(
    initialMotion.current.hasExplicit
  );
  const [osPrefersReducedMotion, setOsPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
      : false
  );

  const initialTarget =
    typeof window !== "undefined"
      ? resolveHashTarget(window.location.hash)
      : { sectionId: "home", projectQuery: null };

  const initialSection = initialTarget.sectionId || "home";

  const [windows, setWindows] = useState(() =>
    buildInitialWindows(
      initialSection,
      typeof window !== "undefined" ? window.innerWidth : 1440,
      typeof window !== "undefined" ? window.innerHeight : 900
    )
  );
  const [activeId, setActiveId] = useState(initialSection);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(
    initialTarget.sectionId === "work" ? initialTarget.projectQuery : null
  );
  const [startupPhase, setStartupPhase] = useState("loading");
  const [startupWallpaperFallback, setStartupWallpaperFallback] = useState(false);
  const desktopShellRef = useRef(null);
  const zCounterRef = useRef(25);
  const initialWallpaperSrcRef = useRef(
    (WALLPAPER_BY_ID[wallpaperId]?.available
      ? WALLPAPER_BY_ID[wallpaperId]
      : WALLPAPER_BY_ID[DEFAULT_WALLPAPER_ID]
    ).fullSrc
  );

  const isMobile = viewport.width < 768;
  const isLoaderVisible = startupPhase !== "done";
  const resolvedAppearance =
    appearanceMode === "system" ? (osDark ? "dark" : "light") : appearanceMode;
  const effectiveReducedMotion = motionMode === "reduced";

  // Keep refs synced with committed state so sound & transition checks stay side-effect-safe
  const windowsRef = useRef(windows);
  const activeIdRef = useRef(activeId);
  const isLoaderVisibleRef = useRef(isLoaderVisible);
  const wallpaperIdRef = useRef(wallpaperId);
  const wallpaperStateRef = useRef(wallpaperState);
  const customWallpapersRef = useRef(customWallpapers);
  const allWallpapersRef = useRef(allWallpapers);
  const allWallpapersByIdRef = useRef(allWallpapersById);
  const startupWallpaperFallbackRef = useRef(startupWallpaperFallback);
  const dockMagnificationRef = useRef(dockMagnification);
  const motionModeRef = useRef(motionMode);

  useEffect(() => {
    windowsRef.current = windows;
  }, [windows]);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    isLoaderVisibleRef.current = isLoaderVisible;
  }, [isLoaderVisible]);

  useEffect(() => {
    wallpaperIdRef.current = wallpaperId;
  }, [wallpaperId]);

  useEffect(() => {
    wallpaperStateRef.current = wallpaperState;
  }, [wallpaperState]);

  useEffect(() => {
    customWallpapersRef.current = customWallpapers;
  }, [customWallpapers]);

  useEffect(() => {
    allWallpapersRef.current = allWallpapers;
  }, [allWallpapers]);

  useEffect(() => {
    allWallpapersByIdRef.current = allWallpapersById;
  }, [allWallpapersById]);

  // Initial-mount startup asset preloader (wallpaper, portrait, Dock icons, fonts & mount frame)
  useEffect(() => {
    let cancelled = false;
    const defaultSrc = WALLPAPER_BY_ID[DEFAULT_WALLPAPER_ID].fullSrc;
    const primarySrc = initialWallpaperSrcRef.current;

    preloadStartupAssets({
      wallpaperSrc: primarySrc,
      fallbackWallpaperSrc: defaultSrc,
      portraitSrc: shivPortrait,
      dockIconUrls: DOCK_ICON_URLS,
    }).then((result) => {
      if (cancelled) return;
      if (result.wallpaperFailed) {
        setStartupWallpaperFallback(true);
      } else if (
        result.resolvedWallpaperSrc &&
        result.resolvedWallpaperSrc === defaultSrc &&
        primarySrc !== defaultSrc
      ) {
        setWallpaperState((prev) => {
          const fallbackState = selectWallpaperState({
            state: prev,
            wallpaperId: DEFAULT_WALLPAPER_ID,
            bundledWallpapers: WALLPAPERS,
            customWallpapers: customWallpapersRef.current,
          });
          saveWallpaperEngineState(fallbackState);
          return fallbackState;
        });
      }
      setStartupPhase((prev) => (prev === "loading" ? "revealing" : prev));
    });

    listCustomWallpapers().then((loadedCustom) => {
      if (cancelled || loadedCustom.length === 0) return;
      setCustomWallpapers(loadedCustom);
      const hydrated = loadWallpaperEngineState({
        bundledWallpapers: WALLPAPERS,
        customWallpapers: loadedCustom,
      });
      setWallpaperState(hydrated);
      saveWallpaperEngineState(hydrated);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Guarantee desktop becomes interactive cleanly even if exit animation callback is skipped
  useEffect(() => {
    if (startupPhase !== "revealing") return;
    const timer = window.setTimeout(() => {
      setStartupPhase("done");
    }, effectiveReducedMotion ? 120 : 420);
    return () => window.clearTimeout(timer);
  }, [startupPhase, effectiveReducedMotion]);

  // Prevent pointer and keyboard focus interaction with desktop while startup loader is active
  const syncDesktopInert = useCallback((node, inert) => {
    if (!node) return;
    node.inert = inert;
    if (inert) {
      node.setAttribute("inert", "");
    } else {
      node.removeAttribute("inert");
    }
  }, []);

  const setDesktopShellNode = useCallback(
    (node) => {
      desktopShellRef.current = node;
      syncDesktopInert(node, isLoaderVisible);
    },
    [isLoaderVisible, syncDesktopInert]
  );

  useEffect(() => {
    syncDesktopInert(desktopShellRef.current, isLoaderVisible);
  }, [isLoaderVisible, syncDesktopInert]);

  // Sync data-appearance attribute and persist theme choice
  useEffect(() => {
    document.documentElement.setAttribute("data-appearance", resolvedAppearance);
    try {
      window.localStorage.setItem(STORAGE_KEYS.appearance, appearanceMode);
    } catch {
      // ignore storage issues
    }
  }, [appearanceMode, resolvedAppearance]);

  // Watch OS color scheme & OS reduced-motion preferences
  useEffect(() => {
    const darkQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");

    const onDarkChange = (e) => setOsDark(e.matches);
    const onMotionChange = (e) => {
      setOsPrefersReducedMotion(e.matches);
      if (!hasExplicitMotion) {
        setMotionMode(e.matches ? "reduced" : "full");
      }
    };

    darkQuery?.addEventListener?.("change", onDarkChange);
    motionQuery?.addEventListener?.("change", onMotionChange);
    return () => {
      darkQuery?.removeEventListener?.("change", onDarkChange);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [hasExplicitMotion]);

  // Keep viewport & pointer capability updated; adapt window layouts across resizes and breakpoints
  useEffect(() => {
    let wasMobile = window.innerWidth < 768;
    const onResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      const nowMobile = nextW < 768;
      setViewport({ width: nextW, height: nextH });

      const breakpointChanged = wasMobile !== nowMobile;
      wasMobile = nowMobile;

      setWindows((prev) => {
        const updated = { ...prev };
        DESKTOP_SECTIONS.forEach((sec) => {
          const cur = updated[sec.id];
          const layout = getInitialWindowLayout(sec.id, nextW, nextH);

          if (breakpointChanged || !cur?.isOpen) {
            updated[sec.id] = { ...cur, ...layout };
          } else {
            const clampedW = Math.min(cur.width, layout.width);
            const clampedH = Math.min(cur.height, layout.height);
            const maxX = Math.max(16, nextW - clampedW - 16);
            const maxY = Math.max(42, nextH - 108 - clampedH);
            updated[sec.id] = {
              ...cur,
              width: clampedW,
              height: clampedH,
              x: Math.max(16, Math.min(maxX, cur.x)),
              y: Math.max(42, Math.min(maxY, cur.y)),
            };
          }
        });
        return updated;
      });
    };

    const coarseQuery = window.matchMedia?.("(pointer: coarse)");
    const onPointerChange = (e) => setIsTouchDevice(e.matches);

    window.addEventListener("resize", onResize);
    coarseQuery?.addEventListener?.("change", onPointerChange);
    return () => {
      window.removeEventListener("resize", onResize);
      coarseQuery?.removeEventListener?.("change", onPointerChange);
    };
  }, []);

  const commitWallpaperTransition = useCallback(
    (nextState, { isUserAction = true, customLookup = null } = {}) => {
      const lookup = customLookup || allWallpapersByIdRef.current;
      const targetWp = lookup[nextState.selectedWallpaperId];

      if (!targetWp || !targetWp.available || !targetWp.fullSrc) {
        setWallpaperLoading(false);
        setWallpaperError(
          `${targetWp?.name || nextState.selectedWallpaperId} is unavailable.`
        );
        if (isUserAction && !isLoaderVisibleRef.current) {
          soundManager.play(SOUND_EVENTS.ERROR);
        }
        return false;
      }

      const reqId = ++wallpaperReqRef.current;
      const prevId = wallpaperIdRef.current;
      setWallpaperError(null);
      setWallpaperLoading(true);

      const img = new Image();
      const finalize = () => {
        if (wallpaperReqRef.current !== reqId) return;
        const actuallyChanged =
          prevId !== nextState.selectedWallpaperId ||
          startupWallpaperFallbackRef.current;

        setStartupWallpaperFallback(false);
        startupWallpaperFallbackRef.current = false;
        wallpaperIdRef.current = nextState.selectedWallpaperId;
        wallpaperStateRef.current = nextState;
        setWallpaperState(nextState);
        saveWallpaperEngineState(nextState);
        setWallpaperLoading(false);

        if (
          actuallyChanged &&
          !isLoaderVisibleRef.current &&
          (isUserAction || soundManager.unlocked)
        ) {
          soundManager.play(SOUND_EVENTS.WALLPAPER_CHANGE, {
            fromGesture: isUserAction,
          });
        }
      };

      img.onload = () => {
        if (typeof img.decode === "function") {
          img.decode().catch(() => {}).finally(finalize);
        } else {
          finalize();
        }
      };

      img.onerror = () => {
        if (wallpaperReqRef.current !== reqId) return;
        setWallpaperLoading(false);
        setWallpaperError(
          `Failed to load ${targetWp.name || targetWp.label}. Please try again or restore default.`
        );
        if (isUserAction && !isLoaderVisibleRef.current) {
          soundManager.play(SOUND_EVENTS.ERROR);
        }
      };

      img.src = targetWp.fullSrc;
      return true;
    },
    []
  );

  const handleSelectWallpaper = useCallback(
    (nextId) => {
      const nextState = selectWallpaperState({
        state: wallpaperStateRef.current,
        wallpaperId: nextId,
        bundledWallpapers: WALLPAPERS,
        customWallpapers: customWallpapersRef.current,
        now: Date.now(),
      });
      commitWallpaperTransition(nextState, { isUserAction: true });
    },
    [commitWallpaperTransition]
  );

  const handleRestoreDefaultWallpaper = useCallback(() => {
    handleSelectWallpaper(DEFAULT_WALLPAPER_ID);
  }, [handleSelectWallpaper]);

  const handleStepWallpaper = useCallback(
    (direction) => {
      const nextState = stepOrderedWallpaperState({
        state: wallpaperStateRef.current,
        allWallpapers: allWallpapersRef.current,
        bundledWallpapers: WALLPAPERS,
        customWallpapers: customWallpapersRef.current,
        direction,
        now: Date.now(),
      });
      commitWallpaperTransition(nextState, { isUserAction: true });
    },
    [commitWallpaperTransition]
  );

  const handleShuffleNow = useCallback(() => {
    const nextState = pickNextShuffledState({
      state: wallpaperStateRef.current,
      bundledWallpapers: WALLPAPERS,
      customWallpapers: customWallpapersRef.current,
      now: Date.now(),
    });
    commitWallpaperTransition(nextState, { isUserAction: true });
  }, [commitWallpaperTransition]);

  const handleUpdateRotationPrefs = useCallback((partial) => {
    const nextState = updateRotationPrefsState({
      state: wallpaperStateRef.current,
      partial,
      bundledWallpapers: WALLPAPERS,
      customWallpapers: customWallpapersRef.current,
      now: Date.now(),
    });
    wallpaperStateRef.current = nextState;
    setWallpaperState(nextState);
    saveWallpaperEngineState(nextState);
  }, []);

  const handlePrepareCustomFile = useCallback((file) => {
    return prepareCustomWallpaperUpload(file, customWallpapersRef.current);
  }, []);

  const handleSaveCustomWallpaper = useCallback(
    async (record, applyNow) => {
      await saveCustomWallpaperRecord(record);
      const nextCustom = [record, ...customWallpapersRef.current];
      customWallpapersRef.current = nextCustom;
      setCustomWallpapers(nextCustom);

      const nextAll = [...WALLPAPERS, ...nextCustom];
      allWallpapersRef.current = nextAll;
      const nextLookup = Object.fromEntries(nextAll.map((w) => [w.id, w]));
      allWallpapersByIdRef.current = nextLookup;

      if (applyNow) {
        const nextState = selectWallpaperState({
          state: wallpaperStateRef.current,
          wallpaperId: record.id,
          bundledWallpapers: WALLPAPERS,
          customWallpapers: nextCustom,
          now: Date.now(),
        });
        commitWallpaperTransition(nextState, {
          isUserAction: true,
          customLookup: nextLookup,
        });
      } else {
        const syncedState = updateRotationPrefsState({
          state: wallpaperStateRef.current,
          partial: {},
          bundledWallpapers: WALLPAPERS,
          customWallpapers: nextCustom,
          now: Date.now(),
        });
        wallpaperStateRef.current = syncedState;
        setWallpaperState(syncedState);
        saveWallpaperEngineState(syncedState);
      }
    },
    [commitWallpaperTransition]
  );

  const handleToggleCustomInRotation = useCallback(async (id, includeInRotation) => {
    const updated = await updateCustomWallpaperRecord(id, { includeInRotation });
    const nextCustom = customWallpapersRef.current.map((item) =>
      item.id === id ? updated || { ...item, includeInRotation } : item
    );
    customWallpapersRef.current = nextCustom;
    setCustomWallpapers(nextCustom);

    const syncedState = updateRotationPrefsState({
      state: wallpaperStateRef.current,
      partial: {},
      bundledWallpapers: WALLPAPERS,
      customWallpapers: nextCustom,
      now: Date.now(),
    });
    wallpaperStateRef.current = syncedState;
    setWallpaperState(syncedState);
    saveWallpaperEngineState(syncedState);
  }, []);

  const handleDeleteCustomWallpaper = useCallback(
    async (id) => {
      await deleteCustomWallpaperRecord(id);
      const nextCustom = customWallpapersRef.current.filter((item) => item.id !== id);
      customWallpapersRef.current = nextCustom;
      setCustomWallpapers(nextCustom);

      const nextAll = [...WALLPAPERS, ...nextCustom];
      allWallpapersRef.current = nextAll;
      const nextLookup = Object.fromEntries(nextAll.map((w) => [w.id, w]));
      allWallpapersByIdRef.current = nextLookup;

      if (wallpaperStateRef.current.selectedWallpaperId === id) {
        const fallbackState = selectWallpaperState({
          state: wallpaperStateRef.current,
          wallpaperId: DEFAULT_WALLPAPER_ID,
          bundledWallpapers: WALLPAPERS,
          customWallpapers: nextCustom,
          now: Date.now(),
        });
        commitWallpaperTransition(fallbackState, {
          isUserAction: true,
          customLookup: nextLookup,
        });
      } else {
        const syncedState = updateRotationPrefsState({
          state: wallpaperStateRef.current,
          partial: {},
          bundledWallpapers: WALLPAPERS,
          customWallpapers: nextCustom,
          now: Date.now(),
        });
        wallpaperStateRef.current = syncedState;
        setWallpaperState(syncedState);
        saveWallpaperEngineState(syncedState);
      }
    },
    [commitWallpaperTransition]
  );

  // Automatic 12-hour rotation scheduler & overdue check (single active timer, zero duplicates)
  const runScheduledRotation = useCallback(() => {
    if (rotationLockRef.current || isLoaderVisibleRef.current) return;
    if (!isRotationOverdue(wallpaperStateRef.current, Date.now())) return;

    rotationLockRef.current = true;
    try {
      const nextState = pickNextShuffledState({
        state: wallpaperStateRef.current,
        bundledWallpapers: WALLPAPERS,
        customWallpapers: customWallpapersRef.current,
        now: Date.now(),
      });
      commitWallpaperTransition(nextState, { isUserAction: false });
    } finally {
      window.setTimeout(() => {
        rotationLockRef.current = false;
      }, 300);
    }
  }, [commitWallpaperTransition]);

  useEffect(() => {
    if (rotationTimerRef.current) {
      window.clearTimeout(rotationTimerRef.current);
      rotationTimerRef.current = null;
    }

    if (
      isLoaderVisible ||
      !wallpaperState.autoRotationEnabled ||
      wallpaperState.intervalId === "manual" ||
      !wallpaperState.nextRotationAt
    ) {
      return undefined;
    }

    const delayMs = wallpaperState.nextRotationAt - Date.now();
    if (delayMs <= 0) {
      runScheduledRotation();
      return undefined;
    }

    const MAX_TIMEOUT_MS = 2_147_483_647;
    const boundedDelay = Math.min(delayMs, MAX_TIMEOUT_MS);
    rotationTimerRef.current = window.setTimeout(() => {
      rotationTimerRef.current = null;
      if (isRotationOverdue(wallpaperStateRef.current, Date.now())) {
        runScheduledRotation();
      }
    }, boundedDelay);

    return () => {
      if (rotationTimerRef.current) {
        window.clearTimeout(rotationTimerRef.current);
        rotationTimerRef.current = null;
      }
    };
  }, [
    isLoaderVisible,
    wallpaperState.autoRotationEnabled,
    wallpaperState.intervalId,
    wallpaperState.nextRotationAt,
    runScheduledRotation,
  ]);

  useEffect(() => {
    const checkOverdue = () => {
      if (document.visibilityState === "hidden") return;
      if (isRotationOverdue(wallpaperStateRef.current, Date.now())) {
        runScheduledRotation();
      }
    };
    window.addEventListener("visibilitychange", checkOverdue);
    window.addEventListener("focus", checkOverdue);
    return () => {
      window.removeEventListener("visibilitychange", checkOverdue);
      window.removeEventListener("focus", checkOverdue);
    };
  }, [runScheduledRotation]);

  const handleToggleDockMagnification = useCallback((enabled) => {
    if (
      dockMagnificationRef.current !== enabled &&
      !isLoaderVisibleRef.current
    ) {
      soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
    }
    dockMagnificationRef.current = enabled;
    setDockMagnification(enabled);
    try {
      window.localStorage.setItem(STORAGE_KEYS.magnification, String(enabled));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleChangeMotionMode = useCallback((mode) => {
    if (motionModeRef.current !== mode && !isLoaderVisibleRef.current) {
      soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
    }
    motionModeRef.current = mode;
    setMotionMode(mode);
    setHasExplicitMotion(true);
    try {
      window.localStorage.setItem(STORAGE_KEYS.motion, mode);
    } catch {
      // ignore storage errors
    }
  }, []);

  const pushHash = useCallback((targetHash) => {
    if (targetHash && window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
  }, []);

  const openOrFocusSection = useCallback(
    (sectionId, originRect = null, options = {}) => {
      const { skipHistory = false, projectSlug = undefined, source } = options;
      if (!SECTION_BY_ID[sectionId]) return;

      const curWin = windowsRef.current?.[sectionId];
      const wasClosed = !curWin?.isOpen;
      const wasMinimized = Boolean(curWin?.isOpen && curWin?.isMinimized);
      const wasFocused = Boolean(
        curWin?.isOpen &&
          !curWin?.isMinimized &&
          activeIdRef.current === sectionId
      );

      if (!skipHistory && !isLoaderVisibleRef.current) {
        if (wasClosed) {
          soundManager.play(
            source === "dock"
              ? SOUND_EVENTS.APP_LAUNCH
              : SOUND_EVENTS.WINDOW_OPEN
          );
        } else if (wasMinimized) {
          soundManager.play(SOUND_EVENTS.WINDOW_OPEN);
        } else if (!wasFocused) {
          soundManager.play(SOUND_EVENTS.TAB_SWITCH);
        }
      }

      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;

      setWindows((prev) => {
        const next = { ...prev };
        if (window.innerWidth < 768) {
          Object.keys(next).forEach((key) => {
            if (key !== sectionId && next[key].isOpen) {
              next[key] = { ...next[key], isOpen: false, isMinimized: false };
            }
          });
        }

        const cur = next[sectionId];
        const freshLayout =
          cur && cur.width && cur.height
            ? { x: cur.x, y: cur.y, width: cur.width, height: cur.height }
            : getInitialWindowLayout(
                sectionId,
                window.innerWidth,
                window.innerHeight
              );

        next[sectionId] = {
          ...cur,
          ...freshLayout,
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
          originRect: originRect || cur?.originRect || null,
        };
        return next;
      });

      activeIdRef.current = sectionId;
      setActiveId(sectionId);

      const resolvedProjectSlug =
        sectionId === "work"
          ? projectSlug !== undefined
            ? projectSlug
            : selectedProjectSlug
          : null;

      if (projectSlug !== undefined) {
        setSelectedProjectSlug(projectSlug);
      }

      if (!skipHistory) {
        const targetHash =
          sectionId === "work" && resolvedProjectSlug
            ? `#work/${resolvedProjectSlug}`
            : SECTION_BY_ID[sectionId].hash;
        pushHash(targetHash);
      }
    },
    [pushHash, selectedProjectSlug]
  );

  const focusWindow = useCallback(
    (sectionId) => {
      const curWin = windowsRef.current?.[sectionId];
      if (!curWin || !curWin.isOpen || curWin.isMinimized) return;
      if (activeIdRef.current === sectionId) return;

      if (!isLoaderVisibleRef.current) {
        soundManager.play(SOUND_EVENTS.TAB_SWITCH);
      }

      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;
      activeIdRef.current = sectionId;
      setWindows((prev) => {
        const cur = prev[sectionId];
        if (!cur || !cur.isOpen) return prev;
        return {
          ...prev,
          [sectionId]: { ...cur, zIndex: nextZ },
        };
      });
      setActiveId(sectionId);

      const targetHash =
        sectionId === "work" && selectedProjectSlug
          ? `#work/${selectedProjectSlug}`
          : SECTION_BY_ID[sectionId]?.hash;
      if (targetHash) pushHash(targetHash);
    },
    [pushHash, selectedProjectSlug]
  );

  const closeWindow = useCallback((sectionId) => {
    const curWin = windowsRef.current?.[sectionId];
    if (!curWin?.isOpen) return;

    if (!isLoaderVisibleRef.current) {
      soundManager.play(SOUND_EVENTS.WINDOW_CLOSE);
    }

    const visible = Object.entries(windowsRef.current)
      .filter(([id, w]) => id !== sectionId && w.isOpen && !w.isMinimized)
      .sort((a, b) => b[1].zIndex - a[1].zIndex);
    const nextActiveId = visible[0]?.[0] || null;
    activeIdRef.current = nextActiveId;
    setActiveId(nextActiveId);

    setWindows((prev) => {
      if (!prev[sectionId]?.isOpen) return prev;
      return {
        ...prev,
        [sectionId]: {
          ...prev[sectionId],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
    });
  }, []);

  const minimizeWindow = useCallback((sectionId) => {
    const curWin = windowsRef.current?.[sectionId];
    if (!curWin?.isOpen || curWin.isMinimized) return;

    if (!isLoaderVisibleRef.current) {
      soundManager.play(SOUND_EVENTS.WINDOW_MINIMIZE);
    }

    const visible = Object.entries(windowsRef.current)
      .filter(([id, w]) => id !== sectionId && w.isOpen && !w.isMinimized)
      .sort((a, b) => b[1].zIndex - a[1].zIndex);
    const nextActiveId = visible[0]?.[0] || null;
    activeIdRef.current = nextActiveId;
    setActiveId(nextActiveId);

    setWindows((prev) => {
      if (!prev[sectionId]?.isOpen || prev[sectionId]?.isMinimized) return prev;
      return {
        ...prev,
        [sectionId]: {
          ...prev[sectionId],
          isMinimized: true,
        },
      };
    });
  }, []);

  const toggleMaximizeWindow = useCallback((sectionId) => {
    const curWin = windowsRef.current?.[sectionId];
    if (!curWin?.isOpen) return;

    if (!isLoaderVisibleRef.current) {
      soundManager.play(SOUND_EVENTS.WINDOW_MAXIMIZE);
    }

    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    activeIdRef.current = sectionId;
    setWindows((prev) => {
      if (!prev[sectionId]) return prev;
      return {
        ...prev,
        [sectionId]: {
          ...prev[sectionId],
          isMaximized: !prev[sectionId].isMaximized,
          zIndex: nextZ,
        },
      };
    });
    setActiveId(sectionId);
  }, []);

  const moveWindow = useCallback((sectionId, nextX, nextY) => {
    setWindows((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        x: nextX,
        y: nextY,
      },
    }));
  }, []);

  const handleSelectProjectSlug = useCallback(
    (slug) => {
      setSelectedProjectSlug(slug);
      pushHash(slug ? `#work/${slug}` : "#work");
    },
    [pushHash]
  );

  // Sync deep links, project URLs, and browser Back / Forward navigation
  useEffect(() => {
    const onRouteChange = () => {
      const rawHash = window.location.hash;
      const { sectionId, projectQuery } = resolveHashTarget(rawHash);
      const targetSection = sectionId || (rawHash === "" ? "home" : null);
      if (targetSection) {
        openOrFocusSection(targetSection, null, {
          skipHistory: true,
          projectSlug: targetSection === "work" ? projectQuery : null,
        });
      }
    };
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    return () => {
      window.removeEventListener("hashchange", onRouteChange);
      window.removeEventListener("popstate", onRouteChange);
    };
  }, [openOrFocusSection]);

  // Escape closes the currently focused window (disabled while startup loader covers screen)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (isLoaderVisible) return;
      if (
        e.key === "Escape" &&
        activeId &&
        windows[activeId]?.isOpen &&
        !windows[activeId]?.isMinimized
      ) {
        closeWindow(activeId);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLoaderVisible, activeId, windows, closeWindow]);

  const activeWallpaper =
    allWallpapersById[wallpaperId] || WALLPAPER_BY_ID[DEFAULT_WALLPAPER_ID];

  const renderSectionContent = (sectionId) => {
    switch (sectionId) {
      case "home":
        return <Hero onOpenSection={(id) => openOrFocusSection(id)} />;
      case "about":
        return <About onOpenSection={(id) => openOrFocusSection(id)} />;
      case "skills":
        return <Skills />;
      case "work":
        return (
          <Work
            selectedProjectSlug={selectedProjectSlug}
            onSelectProjectSlug={handleSelectProjectSlug}
          />
        );
      case "experience":
        return <Experience onOpenSection={(id) => openOrFocusSection(id)} />;
      case "education":
        return <Education />;
      case "contact":
        return <Contact />;
      case "settings":
        return (
          <Settings
            allWallpapers={allWallpapers}
            customWallpapers={customWallpapers}
            wallpaperState={wallpaperState}
            activeWallpaper={activeWallpaper}
            wallpaperLoading={wallpaperLoading}
            wallpaperError={wallpaperError}
            onSelectWallpaper={handleSelectWallpaper}
            onRestoreDefaultWallpaper={handleRestoreDefaultWallpaper}
            onPrevWallpaper={() => handleStepWallpaper(-1)}
            onNextWallpaper={() => handleStepWallpaper(1)}
            onShuffleNow={handleShuffleNow}
            onUpdateRotationPrefs={handleUpdateRotationPrefs}
            onPrepareCustomFile={handlePrepareCustomFile}
            onSaveCustomWallpaper={handleSaveCustomWallpaper}
            onToggleCustomInRotation={handleToggleCustomInRotation}
            onDeleteCustomWallpaper={handleDeleteCustomWallpaper}
            appearanceMode={appearanceMode}
            resolvedAppearance={resolvedAppearance}
            onChangeAppearance={setAppearanceMode}
            dockMagnification={dockMagnification}
            onToggleDockMagnification={handleToggleDockMagnification}
            motionMode={motionMode}
            osPrefersReducedMotion={osPrefersReducedMotion}
            onChangeMotionMode={handleChangeMotionMode}
            isTouchDevice={isTouchDevice}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion={effectiveReducedMotion ? "always" : "user"}>
      <div
        className="relative w-screen h-screen overflow-hidden select-text transition-colors duration-200"
        style={{
          backgroundColor: "var(--mac-desktop-bg)",
          color: "var(--mac-text-primary)",
        }}
      >
        {/* Mounted Desktop Shell (inert & hidden from AT while startup overlay is visible) */}
        <div
          ref={setDesktopShellNode}
          aria-hidden={isLoaderVisible}
          className="relative w-full h-full"
        >
          {/* Full-Screen Dual-Layer Crossfade Desktop Wallpaper */}
          <DynamicWallpaperBackdrop
            src={activeWallpaper.fullSrc}
            focalPosition={activeWallpaper.focalPosition}
            reducedMotion={effectiveReducedMotion}
            hidden={startupWallpaperFallback}
            onFatalError={() => setStartupWallpaperFallback(true)}
          />

          {/* Slim macOS-Style Top System Menu Bar */}
          <MenuBar
            onMonogramClick={(options) =>
              openOrFocusSection("home", null, options)
            }
          />

          {/* Desktop Workspace / Open Windows */}
          <main
            className="relative w-full h-full z-10"
            aria-label="Portfolio desktop workspace"
          >
            <AnimatePresence>
              {DESKTOP_SECTIONS.map((section) => {
                const win = windows[section.id];
                if (!win?.isOpen || win?.isMinimized) return null;

                return (
                  <DesktopWindow
                    key={section.id}
                    id={section.id}
                    title={section.windowTitle}
                    windowState={win}
                    isFocused={activeId === section.id}
                    isMobile={isMobile}
                    isTouchDevice={isTouchDevice}
                    reducedMotion={effectiveReducedMotion}
                    viewport={viewport}
                    onFocus={focusWindow}
                    onClose={closeWindow}
                    onMinimize={minimizeWindow}
                    onToggleMaximize={toggleMaximizeWindow}
                    onMove={moveWindow}
                  >
                    {renderSectionContent(section.id)}
                  </DesktopWindow>
                );
              })}
            </AnimatePresence>
          </main>

          {/* Floating Bottom macOS Dock */}
          <Dock
            windows={windows}
            activeId={activeId}
            isMobile={isMobile}
            isTouchDevice={isTouchDevice}
            reducedMotion={effectiveReducedMotion}
            dockMagnification={dockMagnification}
            onSelectSection={openOrFocusSection}
          />
        </div>

        {/* macOS-Inspired Startup Loader Overlay */}
        <AnimatePresence onExitComplete={() => setStartupPhase("done")}>
          {startupPhase === "loading" && (
            <StartupLoader
              key="mac-startup-loader"
              reducedMotion={effectiveReducedMotion}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default App;
