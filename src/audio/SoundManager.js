import {
  DEFAULT_SOUND_PREFS,
  SOUND_CATALOG,
  SOUND_CATEGORIES,
  SOUND_EVENTS,
  loadSoundPrefs,
  sanitizeSoundPrefs,
  saveSoundPrefs,
} from "./soundRegistry.js";

const MAX_CONCURRENT_VOICES = 4;

class SoundManager {
  constructor() {
    this.prefs = loadSoundPrefs();
    this.ctx = null;
    this.masterGain = null;
    this.unlocked = false;
    this.preloadedStarted = false;
    this.buffers = new Map();
    this.inFlight = new Map();
    this.failedUrls = new Set();
    this.activeVoices = new Map();
    this.lastPlayedAt = new Map();
    this.listeners = new Set();

    this._handleGestureUnlock = this._handleGestureUnlock.bind(this);
    this._bindGestureListeners();
  }

  _bindGestureListeners() {
    if (typeof window === "undefined") return;
    window.addEventListener("pointerdown", this._handleGestureUnlock, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", this._handleGestureUnlock, {
      passive: true,
      capture: true,
    });
    window.addEventListener("touchstart", this._handleGestureUnlock, {
      passive: true,
      capture: true,
    });
  }

  _unbindGestureListeners() {
    if (typeof window === "undefined") return;
    window.removeEventListener("pointerdown", this._handleGestureUnlock, {
      capture: true,
    });
    window.removeEventListener("keydown", this._handleGestureUnlock, {
      capture: true,
    });
    window.removeEventListener("touchstart", this._handleGestureUnlock, {
      capture: true,
    });
  }

  _ensureContext() {
    if (typeof window === "undefined") return null;
    if (this.ctx) return this.ctx;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this._effectiveMasterVolume();
      this.masterGain.connect(this.ctx.destination);
      return this.ctx;
    } catch {
      return null;
    }
  }

  _effectiveMasterVolume() {
    if (!this.prefs.masterEnabled || !this.prefs.effectsEnabled) return 0;
    return this.prefs.volume;
  }

  _handleGestureUnlock() {
    this.unlock();
  }

  unlock() {
    if (typeof window === "undefined") return false;
    const ctx = this._ensureContext();
    if (!ctx) return false;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    this.unlocked = true;
    this._unbindGestureListeners();

    if (!this.preloadedStarted && this._effectiveMasterVolume() > 0) {
      this.preloadAll();
    }
    return true;
  }

  preloadAll() {
    if (typeof window === "undefined" || this.preloadedStarted) return;
    this.preloadedStarted = true;
    Object.values(SOUND_CATALOG).forEach((entry) => {
      if (entry.requiresDockHover && !this.prefs.dockHoverEnabled) return;
      this._loadBuffer(entry.src).catch(() => {});
    });
  }

  async _loadBuffer(src) {
    if (!src || this.failedUrls.has(src)) return null;
    if (this.buffers.has(src)) return this.buffers.get(src);
    if (this.inFlight.has(src)) return this.inFlight.get(src);

    const ctx = this._ensureContext();
    if (!ctx || typeof fetch !== "function") return null;

    const task = fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arrayBuffer) => ctx.decodeAudioData(arrayBuffer))
      .then((audioBuffer) => {
        this.buffers.set(src, audioBuffer);
        this.inFlight.delete(src);
        return audioBuffer;
      })
      .catch(() => {
        this.failedUrls.add(src);
        this.inFlight.delete(src);
        return null;
      });

    this.inFlight.set(src, task);
    return task;
  }

  getPrefs() {
    return this.prefs;
  }

  subscribe(listener) {
    if (typeof listener !== "function") return () => {};
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  _emitPrefs() {
    this.listeners.forEach((fn) => {
      try {
        fn(this.prefs);
      } catch {
        // ignore subscriber errors
      }
    });
  }

  updatePrefs(partial) {
    const next = sanitizeSoundPrefs({ ...this.prefs, ...partial });
    this.prefs = next;
    saveSoundPrefs(next);

    const nextGain = this._effectiveMasterVolume();
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(nextGain, this.ctx.currentTime);
      } catch {
        this.masterGain.gain.value = nextGain;
      }
    }

    if (nextGain === 0) {
      this.stopAll();
    } else if (this.unlocked && !this.preloadedStarted) {
      this.preloadAll();
    }

    this._emitPrefs();
    return this.prefs;
  }

  resetPrefs() {
    return this.updatePrefs({ ...DEFAULT_SOUND_PREFS });
  }

  stopAll() {
    this.activeVoices.forEach((meta, node) => {
      try {
        node.stop();
      } catch {
        // ignore already-stopped nodes
      }
      try {
        node.disconnect();
      } catch {
        // ignore disconnect errors
      }
      try {
        meta?.gainNode?.disconnect();
      } catch {
        // ignore disconnect errors
      }
    });
    this.activeVoices.clear();
  }

  _isCategoryEnabled(entry) {
    if (!entry) return false;
    if (entry.requiresDockHover && !this.prefs.dockHoverEnabled) return false;

    switch (entry.category) {
      case SOUND_CATEGORIES.ui:
        return this.prefs.uiEnabled;
      case SOUND_CATEGORIES.dock:
        return this.prefs.dockEnabled;
      case SOUND_CATEGORIES.window:
        return this.prefs.windowEnabled;
      case SOUND_CATEGORIES.notification:
        return this.prefs.notificationEnabled;
      default:
        return true;
    }
  }

  canPlay(eventId) {
    if (typeof window === "undefined") return false;
    if (!this.prefs.masterEnabled || !this.prefs.effectsEnabled) return false;
    if (this.prefs.volume <= 0) return false;
    const entry = SOUND_CATALOG[eventId];
    return this._isCategoryEnabled(entry);
  }

  _stopGroupVoices(group) {
    if (!group) return;
    this.activeVoices.forEach((meta, node) => {
      if (meta?.group === group) {
        try {
          node.stop();
          node.disconnect();
          meta?.gainNode?.disconnect();
        } catch {
          // ignore cleanup issues
        }
        this.activeVoices.delete(node);
      }
    });
  }

  _evictOldestIfNeeded() {
    while (this.activeVoices.size >= MAX_CONCURRENT_VOICES) {
      const oldest = this.activeVoices.keys().next().value;
      if (!oldest) break;
      const meta = this.activeVoices.get(oldest);
      try {
        oldest.stop();
        oldest.disconnect();
        meta?.gainNode?.disconnect();
      } catch {
        // ignore
      }
      this.activeVoices.delete(oldest);
    }
  }

  _playBuffer(entry, buffer) {
    if (!this.ctx || !this.masterGain || !this.canPlay(entry.id)) return false;
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    try {
      this._stopGroupVoices(entry.exclusiveGroup);
      this._evictOldestIfNeeded();

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;

      const eventGain = this.ctx.createGain();
      eventGain.gain.value = entry.gain;

      source.connect(eventGain);
      eventGain.connect(this.masterGain);

      this.activeVoices.set(source, {
        group: entry.exclusiveGroup || null,
        gainNode: eventGain,
      });

      source.onended = () => {
        this.activeVoices.delete(source);
        try {
          source.disconnect();
          eventGain.disconnect();
        } catch {
          // ignore
        }
      };

      source.start(0);
      return true;
    } catch {
      return false;
    }
  }

  _playSynthFallback(entry) {
    if (!this.ctx || !this.masterGain || !this.canPlay(entry.id)) return false;
    if (this.ctx.state === "closed") return false;

    try {
      this._stopGroupVoices(entry.exclusiveGroup);
      this._evictOldestIfNeeded();

      const now = this.ctx.currentTime;
      const dur = entry.fallbackDur || 0.08;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(entry.fallbackFreq || 720, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(
        Math.max(0.02, entry.gain * 0.25),
        now + 0.006
      );
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(env);
      env.connect(this.masterGain);

      this.activeVoices.set(osc, {
        group: entry.exclusiveGroup || null,
        gainNode: env,
      });

      osc.onended = () => {
        this.activeVoices.delete(osc);
        try {
          osc.disconnect();
          env.disconnect();
        } catch {
          // ignore
        }
      };

      osc.start(now);
      osc.stop(now + dur + 0.01);
      return true;
    } catch {
      return false;
    }
  }

  play(eventId, { fromGesture = true } = {}) {
    if (typeof window === "undefined") return false;
    const entry = SOUND_CATALOG[eventId];
    if (!entry) return false;

    if (!this.unlocked) {
      if (!fromGesture) return false;
      if (!this.unlock()) return false;
    }

    if (!this.canPlay(eventId)) return false;

    const nowMs =
      typeof performance !== "undefined" ? performance.now() : Date.now();
    const lastMs = this.lastPlayedAt.get(eventId) ?? -Infinity;
    if (nowMs - lastMs < (entry.cooldownMs || 40)) {
      return false;
    }
    this.lastPlayedAt.set(eventId, nowMs);

    const cachedBuffer = this.buffers.get(entry.src);
    if (cachedBuffer) {
      return this._playBuffer(entry, cachedBuffer);
    }

    // Play ultra-clean WebAudio fallback immediately on first cold trigger while caching WAV buffer
    const fallbackPlayed = this._playSynthFallback(entry);
    this._loadBuffer(entry.src)
      .then((buf) => {
        if (!buf || fallbackPlayed) return;
        // Re-check mute/category so delayed load NEVER plays after mute
        if (!this.canPlay(eventId)) return;
        const elapsed =
          (typeof performance !== "undefined"
            ? performance.now()
            : Date.now()) - nowMs;
        if (elapsed <= 140) {
          this._playBuffer(entry, buf);
        }
      })
      .catch(() => {});

    return true;
  }

  preview(eventId = SOUND_EVENTS.NOTIFICATION) {
    return this.play(eventId, { fromGesture: true });
  }
}

const soundManager = new SoundManager();

export default soundManager;
export { SOUND_EVENTS };
