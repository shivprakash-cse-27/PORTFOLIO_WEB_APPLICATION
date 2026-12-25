import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import {
  DEFAULT_WALLPAPER_ID,
  WALLPAPER_BY_ID,
} from "./data/wallpapers";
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
import shivPortrait from "./assets/shiv-portrait.png";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Settings from "./components/Settings/Settings";

const STORAGE_KEYS = {
  wallpaper: "sp-portfolio-wallpaper",
  appearance: "sp-portfolio-appearance",
  magnification: "sp-portfolio-dock-magnification",
  motion: "sp-portfolio-motion",
};

const readStoredWallpaper = () => {
  if (typeof window === "undefined") return DEFAULT_WALLPAPER_ID;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.wallpaper);
    const wp = saved ? WALLPAPER_BY_ID[saved] : null;
    return wp?.available ? wp.id : DEFAULT_WALLPAPER_ID;
  } catch {
    return DEFAULT_WALLPAPER_ID;
  }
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

  // Wallpaper state
  const [wallpaperId, setWallpaperId] = useState(readStoredWallpaper);
  const [wallpaperLoading, setWallpaperLoading] = useState(false);
  const [wallpaperError, setWallpaperError] = useState(null);
  const wallpaperReqRef = useRef(0);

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
        setWallpaperId(DEFAULT_WALLPAPER_ID);
        try {
          window.localStorage.setItem(STORAGE_KEYS.wallpaper, DEFAULT_WALLPAPER_ID);
        } catch {
          // ignore storage errors
        }
      }
      setStartupPhase((prev) => (prev === "loading" ? "revealing" : prev));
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

  const handleSelectWallpaper = useCallback((nextId) => {
    const wp = WALLPAPER_BY_ID[nextId];
    if (!wp || !wp.available || !wp.fullSrc) {
      setWallpaperLoading(false);
      setWallpaperError(
        `${wp?.label || nextId} is unavailable — asset public/wallpapers/${nextId}.webp has not been generated yet (image generation quota exhausted).`
      );
      return;
    }

    const reqId = ++wallpaperReqRef.current;
    setWallpaperError(null);
    setWallpaperLoading(true);

    const img = new Image();
    img.onload = () => {
      if (wallpaperReqRef.current !== reqId) return;
      setStartupWallpaperFallback(false);
      setWallpaperId(nextId);
      setWallpaperLoading(false);
      try {
        window.localStorage.setItem(STORAGE_KEYS.wallpaper, nextId);
      } catch {
        // ignore storage errors
      }
    };
    img.onerror = () => {
      if (wallpaperReqRef.current !== reqId) return;
      setWallpaperLoading(false);
      setWallpaperError(
        `Failed to load ${wp.label} (${wp.fullSrc}). Please try again or restore default.`
      );
    };
    img.src = wp.fullSrc;
  }, []);

  const handleRestoreDefaultWallpaper = useCallback(() => {
    handleSelectWallpaper(DEFAULT_WALLPAPER_ID);
  }, [handleSelectWallpaper]);

  const handleToggleDockMagnification = useCallback((enabled) => {
    setDockMagnification(enabled);
    try {
      window.localStorage.setItem(STORAGE_KEYS.magnification, String(enabled));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleChangeMotionMode = useCallback((mode) => {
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
      const { skipHistory = false, projectSlug = undefined } = options;
      if (!SECTION_BY_ID[sectionId]) return;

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
      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;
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
    setWindows((prev) => {
      const next = {
        ...prev,
        [sectionId]: {
          ...prev[sectionId],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
      const visible = Object.entries(next)
        .filter(([, w]) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b[1].zIndex - a[1].zIndex);
      setActiveId(visible[0]?.[0] || null);
      return next;
    });
  }, []);

  const minimizeWindow = useCallback((sectionId) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [sectionId]: {
          ...prev[sectionId],
          isMinimized: true,
        },
      };
      const visible = Object.entries(next)
        .filter(([, w]) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b[1].zIndex - a[1].zIndex);
      setActiveId(visible[0]?.[0] || null);
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback((sectionId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setWindows((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        isMaximized: !prev[sectionId].isMaximized,
        zIndex: nextZ,
      },
    }));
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
    WALLPAPER_BY_ID[wallpaperId]?.available
      ? WALLPAPER_BY_ID[wallpaperId]
      : WALLPAPER_BY_ID[DEFAULT_WALLPAPER_ID];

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
            wallpaperId={wallpaperId}
            wallpaperLoading={wallpaperLoading}
            wallpaperError={wallpaperError}
            onSelectWallpaper={handleSelectWallpaper}
            onRestoreDefaultWallpaper={handleRestoreDefaultWallpaper}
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
          {/* Full-Screen Cover Desktop Wallpaper */}
          {!startupWallpaperFallback && (
            <img
              src={activeWallpaper.fullSrc}
              alt=""
              aria-hidden="true"
              onError={() => setStartupWallpaperFallback(true)}
              className="fixed inset-0 w-full h-full object-cover pointer-events-none select-none z-0 transition-opacity duration-300"
              style={{ objectPosition: activeWallpaper.focalPosition }}
            />
          )}

          {/* Slim macOS-Style Top System Menu Bar */}
          <MenuBar onMonogramClick={() => openOrFocusSection("home")} />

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
            onSelectSection={(id, rect) => openOrFocusSection(id, rect)}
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
