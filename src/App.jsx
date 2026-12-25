import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import wallpaperImg from "./assets/macos-wallpaper.jpg";
import MenuBar from "./components/Desktop/MenuBar";
import Dock from "./components/Desktop/Dock";
import DesktopWindow from "./components/Desktop/DesktopWindow";
import {
  DESKTOP_SECTIONS,
  SECTION_BY_ID,
  getInitialWindowLayout,
  resolveHashTarget,
} from "./components/Desktop/desktopConfig";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";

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
  const reducedMotion = Boolean(useReducedMotion());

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
  const zCounterRef = useRef(25);

  const isMobile = viewport.width < 768;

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
        // On mobile, show one readable full-width panel at a time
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

  // Escape closes the currently focused window (after any open sub-modal/detail capture)
  useEffect(() => {
    const onKeyDown = (e) => {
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
  }, [activeId, windows, closeWindow]);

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
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-screen h-screen overflow-hidden bg-[#050816] text-white select-text">
        {/* Full-Screen Cover Desktop Wallpaper */}
        <img
          src={wallpaperImg}
          alt=""
          aria-hidden="true"
          className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
        />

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
                  reducedMotion={reducedMotion}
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
          reducedMotion={reducedMotion}
          onSelectSection={(id, rect) => openOrFocusSection(id, rect)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
