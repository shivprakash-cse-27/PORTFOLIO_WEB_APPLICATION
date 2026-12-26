/* eslint-disable react/prop-types */
import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  FiAlertCircle,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiLoader,
  FiPlus,
  FiRotateCcw,
  FiShuffle,
  FiTrash2,
  FiUpload,
} from "react-icons/fi";
import {
  DEFAULT_WALLPAPER_ID,
  ROTATION_INTERVAL_OPTIONS,
  formatBytes,
  formatCountdown,
} from "../../data/wallpapers";
import soundManager, { SOUND_EVENTS } from "../../audio/SoundManager";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { TONE_STYLES } from "../ui/tokens";

const CountdownStatus = memo(function CountdownStatus({
  autoRotationEnabled,
  intervalId,
  nextRotationAt,
  cycleRemaining,
  poolSize,
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
    if (!autoRotationEnabled || !nextRotationAt || intervalId === "manual") {
      return undefined;
    }

    const remaining = nextRotationAt - Date.now();
    const tickMs = remaining <= 90_000 ? 1000 : 15_000;
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, tickMs);

    return () => window.clearInterval(id);
  }, [autoRotationEnabled, intervalId, nextRotationAt]);

  const isAutoActive = Boolean(
    autoRotationEnabled && intervalId !== "manual" && nextRotationAt
  );
  const nextLabel = isAutoActive
    ? formatCountdown(nextRotationAt - now)
    : "Manual Only";

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border bg-[var(--mac-surface-subtle)]"
      style={{ borderColor: "var(--mac-card-border)" }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold tracking-wider uppercase border"
          style={isAutoActive ? TONE_STYLES.emerald : TONE_STYLES.coral}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isAutoActive ? "bg-emerald-400" : "bg-current"
            }`}
          />
          AUTO WALLPAPER: {isAutoActive ? "ON" : "OFF"}
        </span>

        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold tracking-wider uppercase border"
          style={TONE_STYLES.indigo}
          data-testid="wallpaper-countdown"
        >
          <FiClock size={11} aria-hidden="true" />
          NEXT CHANGE: {nextLabel}
        </span>
      </div>

      <span className="text-[11px] font-semibold text-[var(--mac-text-muted)] tabular-nums">
        Pool: {poolSize} wallpapers · {cycleRemaining} left in shuffle cycle
      </span>
    </div>
  );
});

const SwitchControl = ({ checked, onToggle, label, disabled = false }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={onToggle}
    className={`relative w-12 h-7 rounded-full transition-all duration-150 shrink-0
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--mac-window-bg)]
      ${
        disabled
          ? "opacity-45 cursor-not-allowed bg-slate-500/30"
          : checked
          ? "bg-indigo-600 cursor-pointer active:scale-95"
          : "bg-slate-500/40 cursor-pointer active:scale-95"
      }`}
  >
    <span
      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-150 ${
        checked ? "translate-x-6" : "translate-x-1"
      }`}
    />
  </button>
);

const WallpaperPanel = ({
  allWallpapers,
  customWallpapers,
  wallpaperState,
  activeWallpaper,
  wallpaperLoading,
  wallpaperError,
  onSelectWallpaper,
  onRestoreDefaultWallpaper,
  onPrevWallpaper,
  onNextWallpaper,
  onShuffleNow,
  onUpdateRotationPrefs,
  onPrepareCustomFile,
  onSaveCustomWallpaper,
  onToggleCustomInRotation,
  onDeleteCustomWallpaper,
}) => {
  const [thumbErrors, setThumbErrors] = useState({});
  const [activeTag, setActiveTag] = useState("All");
  const [customDraft, setCustomDraft] = useState(null);
  const [customDraftName, setCustomDraftName] = useState("");
  const [customDraftInclude, setCustomDraftInclude] = useState(true);
  const [customBusy, setCustomBusy] = useState(false);
  const [customError, setCustomError] = useState(null);
  const fileInputRef = useRef(null);

  const poolSize = useMemo(() => {
    const bundledCount = allWallpapers.filter(
      (w) => !w.isCustom && (w.isDefault ? wallpaperState.includeDefaultInShuffle : true)
    ).length;
    const customCount = customWallpapers.filter(
      (w) => w.includeInRotation !== false
    ).length;
    return Math.max(1, bundledCount + customCount);
  }, [allWallpapers, customWallpapers, wallpaperState.includeDefaultInShuffle]);

  const filterTabs = useMemo(() => {
    const counts = { All: allWallpapers.length };
    allWallpapers.forEach((wp) => {
      const t = wp.isDefault ? "Default" : wp.tag || "Imported";
      counts[t] = (counts[t] || 0) + 1;
    });
    const order = [
      "All",
      "Default",
      "Blue",
      "Classic",
      "Green",
      "Violet",
      "Warm",
      "Studio",
      "Custom",
    ];
    return order
      .filter((tag) => tag === "All" || (counts[tag] && counts[tag] > 0))
      .map((tag) => ({ tag, count: counts[tag] || 0 }));
  }, [allWallpapers]);

  const effectiveTag = filterTabs.some((t) => t.tag === activeTag) ? activeTag : "All";

  const filteredWallpapers = useMemo(() => {
    if (effectiveTag === "All") return allWallpapers;
    if (effectiveTag === "Default") return allWallpapers.filter((wp) => wp.isDefault);
    return allWallpapers.filter((wp) => !wp.isDefault && wp.tag === effectiveTag);
  }, [allWallpapers, effectiveTag]);

  const handleFilePick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setCustomError(null);
    setCustomBusy(true);
    try {
      const prepared = await onPrepareCustomFile(file);
      setCustomDraft(prepared);
      setCustomDraftName(prepared.name);
      setCustomDraftInclude(prepared.includeInRotation !== false);
      soundManager.play(SOUND_EVENTS.NOTIFICATION);
    } catch (err) {
      setCustomError(err?.message || "Failed to load selected image.");
      soundManager.play(SOUND_EVENTS.ERROR);
    } finally {
      setCustomBusy(false);
    }
  };

  const handleCommitCustom = async (applyNow) => {
    if (!customDraft) return;
    setCustomBusy(true);
    setCustomError(null);
    try {
      const cleanTitle = customDraftName.trim() || customDraft.name;
      await onSaveCustomWallpaper(
        {
          ...customDraft,
          name: cleanTitle,
          label: cleanTitle,
          includeInRotation: customDraftInclude,
        },
        applyNow
      );
      setCustomDraft(null);
      setCustomDraftName("");
      if (!applyNow) {
        soundManager.play(SOUND_EVENTS.SUCCESS);
      }
    } catch (err) {
      setCustomError(err?.message || "Could not save custom wallpaper.");
      soundManager.play(SOUND_EVENTS.ERROR);
    } finally {
      setCustomBusy(false);
    }
  };

  const currentResLabel =
    activeWallpaper?.width && activeWallpaper?.height
      ? `${activeWallpaper.width} × ${activeWallpaper.height}`
      : "1920 × 1080";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[var(--mac-text-primary)] tracking-tight">
            Dynamic Wallpaper Engine
          </h3>
          <p className="text-xs sm:text-sm text-[var(--mac-text-muted)] mt-0.5">
            {allWallpapers.length} wallpapers available · Auto-rotates cleanly on schedule
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          disableSound
          onClick={onRestoreDefaultWallpaper}
          disabled={
            wallpaperState.selectedWallpaperId === DEFAULT_WALLPAPER_ID &&
            !wallpaperError
          }
        >
          <FiRotateCcw size={13} />
          <span>Reset to Default</span>
        </Button>
      </div>

      {/* Live Rotation Status Badge (isolated timer re-render) */}
      <CountdownStatus
        autoRotationEnabled={wallpaperState.autoRotationEnabled}
        intervalId={wallpaperState.intervalId}
        nextRotationAt={wallpaperState.nextRotationAt}
        cycleRemaining={wallpaperState.shuffleQueue?.length || 0}
        poolSize={poolSize}
      />

      {/* Active Wallpaper Large Preview + Navigation Controls */}
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--mac-card-border)] bg-[var(--mac-surface-subtle)] shadow-inner">
            <img
              src={activeWallpaper.thumbSrc || activeWallpaper.fullSrc}
              alt={activeWallpaper.name || activeWallpaper.label}
              className="w-full h-full object-cover"
              style={{ objectPosition: activeWallpaper.focalPosition || "center center" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/55 text-white mac-glass-chrome border border-white/15">
                {activeWallpaper.tag || "Wallpaper"}
              </span>
              {activeWallpaper.isDefault && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-600/85 text-white border border-white/20">
                  Primary Default
                </span>
              )}
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold truncate">
                  {activeWallpaper.name || activeWallpaper.label}
                </p>
                <p className="text-[11px] text-white/80 truncate">
                  {activeWallpaper.description}
                </p>
              </div>
              <span className="shrink-0 text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-black/50 border border-white/15 tabular-nums">
                {currentResLabel}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--mac-text-muted)]">
                Currently Active
              </p>
              <p className="text-base font-bold text-[var(--mac-text-primary)]">
                {activeWallpaper.name || activeWallpaper.label}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--mac-text-muted)]">
                <span>Source: {currentResLabel}</span>
                <span>·</span>
                <span>
                  {activeWallpaper.fullSrc === activeWallpaper.originalSrc &&
                  !activeWallpaper.isCustom &&
                  activeWallpaper.id !== "aurora-glass"
                    ? `${formatBytes(activeWallpaper.fileSize)} Original`
                    : formatBytes(activeWallpaper.fileSize)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                disableSound
                onClick={onPrevWallpaper}
                aria-label="Previous wallpaper"
              >
                <FiChevronLeft size={14} />
                <span>Previous</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disableSound
                onClick={onNextWallpaper}
                aria-label="Next wallpaper"
              >
                <span>Next</span>
                <FiChevronRight size={14} />
              </Button>
            </div>

            <Button
              variant="primary"
              size="sm"
              disableSound
              onClick={onShuffleNow}
              className="w-full"
            >
              <FiShuffle size={13} />
              <span>Shuffle Now</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Rotation Engine Controls */}
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)]">
              Auto Wallpaper Rotation
            </h4>
            <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
              Cycle automatically through shuffled wallpapers without consecutive repeats.
            </p>
          </div>
          <SwitchControl
            checked={wallpaperState.autoRotationEnabled}
            label="Toggle Auto Wallpaper Rotation"
            onToggle={() => {
              soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
              onUpdateRotationPrefs({
                autoRotationEnabled: !wallpaperState.autoRotationEnabled,
              });
            }}
          />
        </div>

        <div className="h-px bg-[var(--mac-card-border)]" />

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-[var(--mac-text-primary)]">
              Rotation Interval
            </p>
            <span className="text-[11px] text-[var(--mac-text-muted)]">
              Default: 12 hours
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Wallpaper rotation interval"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          >
            {ROTATION_INTERVAL_OPTIONS.map((opt) => {
              const isSelected = wallpaperState.intervalId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
                    onUpdateRotationPrefs({ intervalId: opt.id });
                  }}
                  className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-150 active:scale-[0.97] cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                    ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-400 shadow-[0_4px_14px_rgba(99,102,241,0.3)]"
                        : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)]"
                    }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-[var(--mac-card-border)]" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[var(--mac-text-primary)]">
              Include Default Wallpaper in Shuffle
            </p>
            <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
              When enabled, Cobalt Glass Waves also enters the automatic shuffle rotation pool.
            </p>
          </div>
          <SwitchControl
            checked={wallpaperState.includeDefaultInShuffle}
            label="Toggle Include Default Wallpaper in Shuffle"
            onToggle={() => {
              soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
              onUpdateRotationPrefs({
                includeDefaultInShuffle: !wallpaperState.includeDefaultInShuffle,
              });
            }}
          />
        </div>

        <p className="text-[11px] text-[var(--mac-text-muted)] pt-1">
          Schedule persists across refreshes using real timestamps; any overdue change applies automatically when you reopen or return to this tab.
        </p>
      </Card>

      {/* Custom Wallpaper Library Upload & IndexedDB Management */}
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-[var(--mac-text-primary)]">
              Custom Wallpapers
            </h4>
            <p className="text-xs text-[var(--mac-text-muted)] mt-0.5">
              Upload JPG, PNG, WebP, or AVIF images and store them permanently in your browser library.
            </p>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.avif,image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFilePick}
              className="sr-only"
              aria-label="Choose custom wallpaper image"
            />
            <Button
              variant="secondary"
              size="sm"
              disabled={customBusy}
              onClick={() => fileInputRef.current?.click()}
            >
              <FiPlus size={14} />
              <span>Add Custom Wallpaper</span>
            </Button>
          </div>
        </div>

        {customError && (
          <div
            role="alert"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-medium"
            style={TONE_STYLES.coral}
          >
            <FiAlertCircle size={15} className="shrink-0" />
            <span>{customError}</span>
          </div>
        )}

        {/* Preview Before Applying Draft */}
        {customDraft && (
          <div className="rounded-xl border border-indigo-400/45 bg-indigo-500/10 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                <FiUpload size={13} />
                Preview Before Saving
              </p>
              <span className="text-[11px] text-[var(--mac-text-muted)] tabular-nums">
                {customDraft.width} × {customDraft.height} · {formatBytes(customDraft.fileSize)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5 aspect-[16/9] rounded-lg overflow-hidden border border-[var(--mac-card-border)] bg-black/30">
                <img
                  src={customDraft.thumbSrc}
                  alt="Custom wallpaper preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-7 space-y-2.5">
                <div>
                  <label
                    htmlFor="custom-wp-name"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[var(--mac-text-muted)] mb-1"
                  >
                    Wallpaper Name
                  </label>
                  <input
                    id="custom-wp-name"
                    type="text"
                    value={customDraftName}
                    onChange={(e) => setCustomDraftName(e.target.value)}
                    maxLength={48}
                    className="w-full px-3 py-1.5 rounded-lg text-xs text-[var(--mac-text-primary)] bg-[var(--mac-input-bg)] border border-[var(--mac-input-border)] focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-[var(--mac-text-secondary)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={customDraftInclude}
                    onChange={(e) => setCustomDraftInclude(e.target.checked)}
                    className="rounded accent-indigo-500"
                  />
                  <span>Include in automatic 12-hour rotation</span>
                </label>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    disableSound
                    disabled={customBusy}
                    onClick={() => handleCommitCustom(true)}
                  >
                    Save &amp; Apply
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disableSound
                    disabled={customBusy}
                    onClick={() => handleCommitCustom(false)}
                  >
                    Save to Library
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={customBusy}
                    onClick={() => setCustomDraft(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Saved Custom Wallpapers Management List */}
        {customWallpapers.length > 0 && (
          <div className="space-y-2 pt-1">
            {customWallpapers.map((cw) => {
              const isSelected = cw.id === wallpaperState.selectedWallpaperId;
              return (
                <div
                  key={cw.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-2.5 rounded-xl border bg-[var(--mac-surface-subtle)]"
                  style={{
                    borderColor: isSelected
                      ? "var(--mac-accent-indigo-border)"
                      : "var(--mac-card-border)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => onSelectWallpaper(cw.id)}
                      className="w-16 aspect-[16/9] rounded-lg overflow-hidden border border-[var(--mac-card-border)] shrink-0 cursor-pointer"
                      aria-label={`Apply custom wallpaper ${cw.name}`}
                    >
                      <img
                        src={cw.thumbSrc || cw.fullSrc}
                        alt={cw.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[var(--mac-text-primary)] truncate">
                        {cw.name}
                      </p>
                      <p className="text-[11px] text-[var(--mac-text-muted)]">
                        {cw.width} × {cw.height} · {formatBytes(cw.fileSize)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--mac-text-secondary)] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cw.includeInRotation !== false}
                        onChange={(e) => {
                          soundManager.play(SOUND_EVENTS.SETTINGS_TOGGLE);
                          onToggleCustomInRotation(cw.id, e.target.checked);
                        }}
                        className="rounded accent-indigo-500"
                      />
                      <span>In Shuffle</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                        onDeleteCustomWallpaper(cw.id);
                      }}
                      aria-label={`Remove ${cw.name}`}
                      className="p-1.5 rounded-lg text-[var(--mac-text-muted)] hover:text-[var(--mac-accent-coral)] hover:bg-[var(--mac-surface-hover)] transition-colors cursor-pointer"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Loading / Error Banner */}
      {wallpaperLoading && (
        <div
          role="status"
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-medium"
          style={TONE_STYLES.indigo}
        >
          <FiLoader size={14} className="animate-spin" />
          <span>Transitioning wallpaper…</span>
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
            onClick={() => onSelectWallpaper(wallpaperState.selectedWallpaperId)}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Filter Chips + Complete Wallpaper Gallery Grid */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map(({ tag, count }) => {
            const active = effectiveTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  soundManager.play(SOUND_EVENTS.BUTTON_CLICK);
                  setActiveTag(tag);
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150 active:scale-[0.97] cursor-pointer
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
                  ${
                    active
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-[0_2px_10px_rgba(99,102,241,0.28)]"
                      : "bg-[var(--mac-surface-subtle)] border-[var(--mac-card-border)] text-[var(--mac-text-secondary)] hover:bg-[var(--mac-surface-hover)]"
                  }`}
              >
                <span>{tag}</span>
                <span
                  className={`text-[10px] px-1.5 rounded-full ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--mac-surface-hover)] text-[var(--mac-text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
          data-testid="wallpaper-grid"
        >
          {filteredWallpapers.map((wp) => {
            const isSelected = wp.id === wallpaperState.selectedWallpaperId;
            const hasThumbError = Boolean(thumbErrors[wp.id]);

            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onSelectWallpaper(wp.id)}
                aria-pressed={isSelected}
                aria-label={`Select ${wp.name || wp.label} wallpaper`}
                className={`group text-left rounded-2xl overflow-hidden border transition-all duration-150 active:scale-[0.985] cursor-pointer mac-card-surface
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
                      alt={wp.name || wp.label}
                      loading="lazy"
                      onError={() =>
                        setThumbErrors((prev) => ({
                          ...prev,
                          [wp.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                      style={{ objectPosition: wp.focalPosition || "center center" }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[var(--mac-text-muted)] text-[11px] p-3 text-center">
                      <FiAlertCircle size={18} />
                      <span className="font-semibold">Preview unavailable</span>
                    </div>
                  )}

                  {isSelected && (
                    <span
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-indigo-600 text-white
                        flex items-center justify-center shadow-md border border-white/30"
                      aria-hidden="true"
                    >
                      <FiCheck size={13} strokeWidth={3} />
                    </span>
                  )}

                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/55 text-white mac-glass-chrome border border-white/15">
                    {wp.isDefault ? "Default" : wp.tag}
                  </span>
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-[var(--mac-text-primary)] truncate">
                      {wp.name || wp.label}
                    </p>
                    {isSelected && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 shrink-0">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--mac-text-muted)] mt-0.5 line-clamp-1">
                    {wp.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WallpaperPanel;
