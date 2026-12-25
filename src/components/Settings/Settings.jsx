import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiImage,
  FiSun,
  FiMoon,
  FiMonitor,
  FiSliders,
  FiCheck,
  FiRotateCcw,
  FiAlertCircle,
  FiLoader,
  FiClock,
} from "react-icons/fi";
import { DEFAULT_WALLPAPER_ID, WALLPAPERS } from "../../data/wallpapers";
import Button from "../ui/Button";
import Card from "../ui/Card";
import IconTile from "../ui/IconTile";
import { MOTION, TONE_STYLES } from "../ui/tokens";

const NAV_TABS = [
  { id: "wallpaper", label: "Wallpaper", icon: FiImage, tone: "indigo" },
  { id: "appearance", label: "Appearance", icon: FiSun, tone: "violet" },
  { id: "dock-motion", label: "Dock & Motion", icon: FiSliders, tone: "sky" },
  { id: "coming-soon", label: "Coming Soon", icon: FiClock, tone: "coral" },
];

const COMING_SOON_ITEMS = [
  {
    title: "Custom accent colors",
    description: "Pick custom highlight hues across windows, buttons, and focus rings.",
  },
  {
    title: "Animated wallpapers",
    description: "Subtle hardware-accelerated live shaders and ambient motion backdrops.",
  },
  {
    title: "Upload your own wallpaper",
    description: "Import a local image directly from your device as your desktop backdrop.",
  },
  {
    title: "Custom Dock arrangement",
    description: "Reorder, pin, or hide Dock applications to match your workflow.",
  },
  {
    title: "Desktop widgets",
    description: "Compact glass widgets for GitHub stats, tech stack, and quick notes.",
  },
  {
    title: "Custom keyboard shortcuts",
    description: "Remap section launchers and window management keybindings.",
  },
  {
    title: "Workspace presets",
    description: "Save and switch between multi-window arrangements with one click.",
  },
  {
    title: "Additional icon packs",
    description: "Alternate monochrome, frosted, and classic macOS app icon sets.",
  },
];

const Settings = ({
  wallpaperId,
  wallpaperLoading,
  wallpaperError,
  onSelectWallpaper,
  onRestoreDefaultWallpaper,
  appearanceMode,
  resolvedAppearance,
  onChangeAppearance,
  dockMagnification,
  onToggleDockMagnification,
  motionMode,
  osPrefersReducedMotion,
  onChangeMotionMode,
  isTouchDevice,
}) => {
  const [activeTab, setActiveTab] = useState("wallpaper");
  const [thumbErrors, setThumbErrors] = useState({});

  const activeWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) || WALLPAPERS[0];

  return (
    <section
      id="settings"
      className="flex flex-col md:flex-row min-h-full"
      aria-label="System Settings"
    >
      {/* Sidebar */}
      <aside
        className="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r p-3 sm:p-4"
        style={{
          backgroundColor: "var(--mac-sidebar-bg)",
          borderColor: "var(--mac-titlebar-border)",
        }}
      >
        <div className="hidden md:flex items-center gap-3 px-2.5 py-2.5 mb-3 rounded-xl bg-[var(--mac-surface-subtle)] border border-[var(--mac-card-border)]">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center text-white text-xs font-extrabold shrink-0">
            SP
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-[var(--mac-text-primary)] truncate">
              Shiv Prakash
            </p>
            <p className="text-[11px] text-[var(--mac-text-muted)] truncate">
              Desktop Preferences
            </p>
          </div>
        </div>

        <nav
          aria-label="Settings sections"
          className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0"
        >
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                  ${
                    active
                      ? "bg-indigo-500/20 text-[var(--mac-text-primary)] border border-indigo-400/35 shadow-sm"
                      : "text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-subtle)] border border-transparent"
                  }`}
              >
                <IconTile
                  icon={<Icon size={14} />}
                  tone={tab.tone}
                  size="sm"
                  className="!w-7 !h-7 !rounded-lg"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-7 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === "wallpaper" && (
            <motion.div
              key="panel-wallpaper"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION.reveal}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
                    Wallpaper
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--mac-text-muted)] mt-0.5">
                    Current: <span className="font-semibold text-[var(--mac-text-primary)]">{activeWallpaper.label}</span> · Saved automatically across visits
                  </p>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onRestoreDefaultWallpaper}
                  disabled={wallpaperId === DEFAULT_WALLPAPER_ID && !wallpaperError}
                >
                  <FiRotateCcw size={13} />
                  <span>Restore Default</span>
                </Button>
              </div>

              {/* Loading / Error Banner */}
              {wallpaperLoading && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-medium"
                  style={TONE_STYLES.indigo}
                >
                  <FiLoader size={14} className="animate-spin" />
                  <span>Applying high-resolution wallpaper…</span>
                </div>
              )}

              {wallpaperError && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border text-xs font-medium"
                  style={TONE_STYLES.coral}
                >
                  <div className="flex items-center gap-2">
                    <FiAlertCircle size={15} />
                    <span>{wallpaperError}</span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onSelectWallpaper(wallpaperId)}
                  >
                    Retry
                  </Button>
                </div>
              )}

              {/* 6 Wallpaper Thumbnail Previews Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WALLPAPERS.map((wp) => {
                  const isSelected = wp.id === wallpaperId;
                  const hasThumbError = Boolean(thumbErrors[wp.id]);

                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => onSelectWallpaper(wp.id)}
                      aria-pressed={isSelected}
                      aria-label={`Select ${wp.label} wallpaper`}
                      className={`group text-left rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer mac-card-surface
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                        ${
                          isSelected
                            ? "ring-2 ring-indigo-500 border-indigo-400 shadow-[0_10px_28px_rgba(99,102,241,0.22)]"
                            : "hover:border-indigo-400/50 hover:-translate-y-0.5"
                        }`}
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--mac-surface-subtle)]">
                        {wp.available && wp.thumbSrc && !hasThumbError ? (
                          <img
                            src={wp.thumbSrc}
                            alt={wp.label}
                            loading="lazy"
                            onError={() =>
                              setThumbErrors((prev) => ({
                                ...prev,
                                [wp.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                            style={{ objectPosition: wp.focalPosition }}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[var(--mac-text-muted)] text-[11px] p-3 text-center">
                            <FiAlertCircle size={18} />
                            <span className="font-semibold">
                              {wp.available ? "Preview unavailable" : "Asset not generated"}
                            </span>
                          </div>
                        )}

                        {isSelected && (
                          <span
                            className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-indigo-600 text-white
                              flex items-center justify-center shadow-md border border-white/30"
                            aria-hidden="true"
                          >
                            <FiCheck size={13} strokeWidth={3} />
                          </span>
                        )}

                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/55 text-white backdrop-blur-md border border-white/15">
                          {wp.tag}
                        </span>
                      </div>

                      <div className="p-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-[var(--mac-text-primary)] truncate">
                            {wp.label}
                          </p>
                          {isSelected && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[var(--mac-text-muted)] mt-0.5 line-clamp-1">
                          {wp.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === "appearance" && (
            <motion.div
              key="panel-appearance"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION.reveal}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
                  Appearance
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mac-text-muted)] mt-0.5">
                  Customize how windows, the top menu bar, and the bottom Dock look across the desktop.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: "light",
                    label: "Light",
                    desc: "Bright frosted glass surfaces",
                    icon: FiSun,
                    previewBg: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                    previewBar: "#ffffff",
                  },
                  {
                    id: "dark",
                    label: "Dark",
                    desc: "Deep midnight glass surfaces",
                    icon: FiMoon,
                    previewBg: "linear-gradient(135deg, #0f172a 0%, #050816 100%)",
                    previewBar: "#1e293b",
                  },
                  {
                    id: "system",
                    label: "System",
                    desc: `Follows OS (${resolvedAppearance === "light" ? "Light" : "Dark"})`,
                    icon: FiMonitor,
                    previewBg:
                      "linear-gradient(135deg, #f8fafc 0%, #f8fafc 50%, #0f172a 50%, #050816 100%)",
                    previewBar: "linear-gradient(90deg, #ffffff 50%, #1e293b 50%)",
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = appearanceMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeAppearance(opt.id)}
                      aria-pressed={active}
                      className={`text-left rounded-2xl p-3.5 border transition-all duration-200 cursor-pointer mac-card-surface
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                        ${
                          active
                            ? "ring-2 ring-indigo-500 border-indigo-400"
                            : "hover:border-indigo-400/50"
                        }`}
                    >
                      <div
                        className="relative h-24 rounded-xl border border-black/10 overflow-hidden mb-3 p-2.5 flex flex-col justify-between"
                        style={{ background: opt.previewBg }}
                      >
                        <div
                          className="h-3 w-16 rounded-full opacity-90 shadow-sm"
                          style={{ background: opt.previewBar }}
                        />
                        <div
                          className="h-8 rounded-lg opacity-90 shadow-sm border border-black/5"
                          style={{ background: opt.previewBar }}
                        />
                        {active && (
                          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow">
                            <FiCheck size={11} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Icon size={15} className="text-[var(--mac-text-primary)]" />
                        <span className="text-sm font-bold text-[var(--mac-text-primary)]">
                          {opt.label}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === "dock-motion" && (
            <motion.div
              key="panel-dock-motion"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION.reveal}
              className="space-y-5"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
                  Dock &amp; Motion
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mac-text-muted)] mt-0.5">
                  Configure Dock pointer magnification and window animation intensity.
                </p>
              </div>

              <Card className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)]">
                    Dock Magnification
                  </h4>
                  <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
                    {isTouchDevice
                      ? "Automatically disabled on touch screens to preserve touch ergonomics."
                      : "Smoothly enlarge Dock icons under the pointer while keeping keyboard navigation active."}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={dockMagnification}
                  aria-label="Toggle Dock magnification"
                  onClick={() => onToggleDockMagnification(!dockMagnification)}
                  className={`relative w-12 h-7 rounded-full transition-colors duration-200 shrink-0 cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]
                    ${dockMagnification ? "bg-indigo-600" : "bg-slate-500/40"}`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      dockMagnification ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </Card>

              <Card className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)]">
                      Motion
                    </h4>
                    <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
                      OS reduced-motion preference is{" "}
                      <span className="font-semibold text-[var(--mac-text-primary)]">
                        {osPrefersReducedMotion ? "Enabled" : "Off"}
                      </span>{" "}
                      by default.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: "full",
                      label: "Full",
                      desc: "Smooth 150–300ms window launches, icon scaling, and staggered reveals.",
                    },
                    {
                      id: "reduced",
                      label: "Reduced",
                      desc: "Minimal opacity fades without spatial movement or Dock magnification.",
                    },
                  ].map((item) => {
                    const active = motionMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onChangeMotionMode(item.id)}
                        aria-pressed={active}
                        className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                          ${
                            active
                              ? "bg-indigo-500/15 border-indigo-400/55 ring-1 ring-indigo-400/40"
                              : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] hover:border-indigo-400/40"
                          }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-bold text-[var(--mac-text-primary)]">
                            {item.label}
                          </span>
                          {active && (
                            <FiCheck size={14} className="text-indigo-400" />
                          )}
                        </div>
                        <p className="text-xs text-[var(--mac-text-muted)] leading-relaxed">
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === "coming-soon" && (
            <motion.div
              key="panel-coming-soon"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={MOTION.reveal}
              className="space-y-5"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
                  Coming Soon
                </h3>
                <p className="text-xs sm:text-sm text-[var(--mac-text-muted)] mt-0.5">
                  Planned desktop enhancements on the roadmap (currently unavailable).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMING_SOON_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    aria-disabled="true"
                    className="rounded-xl p-4 border opacity-75 select-none cursor-not-allowed"
                    style={{
                      backgroundColor: "var(--mac-surface-subtle)",
                      borderColor: "var(--mac-card-border)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-[var(--mac-text-primary)]">
                        {item.title}
                      </span>
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--mac-surface-hover)] text-[var(--mac-text-muted)] border border-[var(--mac-card-border)]">
                        Coming Soon
                      </span>
                    </div>
                    <p className="text-xs text-[var(--mac-text-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Settings;
