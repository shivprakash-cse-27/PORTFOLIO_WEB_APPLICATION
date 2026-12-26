import {
  DEFAULT_ROTATION_INTERVAL_ID,
  DEFAULT_WALLPAPER_ID,
  LEGACY_WALLPAPER_STORAGE_KEY,
  ROTATION_INTERVAL_BY_ID,
  WALLPAPER_STORAGE_KEY,
} from "../data/wallpapers.js";

export const buildRotationPool = ({
  bundledWallpapers = [],
  customWallpapers = [],
  includeDefaultInShuffle = false,
}) => {
  const pool = [];
  bundledWallpapers.forEach((wp) => {
    if (!wp?.available) return;
    if (wp.isDefault && !includeDefaultInShuffle) return;
    pool.push(wp.id);
  });

  customWallpapers.forEach((wp) => {
    if (wp?.includeInRotation !== false) {
      pool.push(wp.id);
    }
  });

  if (pool.length === 0) {
    return [DEFAULT_WALLPAPER_ID];
  }
  return pool;
};

export const createShuffledCycle = (poolIds, avoidFirstId = null, rng = Math.random) => {
  const unique = Array.from(new Set(poolIds)).filter(Boolean);
  if (unique.length <= 1) return unique;

  const arr = [...unique];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  // Guarantee no consecutive repeat across cycle boundaries when pool > 1
  if (avoidFirstId && arr[0] === avoidFirstId) {
    const swapIdx = arr.findIndex((id) => id !== avoidFirstId);
    if (swapIdx > 0) {
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
  }

  return arr;
};

export const getIntervalMs = (intervalId) => {
  return ROTATION_INTERVAL_BY_ID[intervalId]?.ms ?? null;
};

export const computeNextRotationAt = (now, autoRotationEnabled, intervalId) => {
  if (!autoRotationEnabled) return null;
  const ms = getIntervalMs(intervalId);
  if (!ms) return null;
  return now + ms;
};

const WALLPAPER_ENGINE_VERSION = 2;

export const createDefaultEngineState = (
  bundledWallpapers = [],
  now = Date.now(),
  rng = Math.random
) => {
  const pool = buildRotationPool({
    bundledWallpapers,
    customWallpapers: [],
    includeDefaultInShuffle: false,
  });
  const shuffleQueue = createShuffledCycle(pool, DEFAULT_WALLPAPER_ID, rng);

  return {
    stateVersion: WALLPAPER_ENGINE_VERSION,
    selectedWallpaperId: DEFAULT_WALLPAPER_ID,
    autoRotationEnabled: true,
    intervalId: DEFAULT_ROTATION_INTERVAL_ID,
    includeDefaultInShuffle: false,
    lastChangedAt: now,
    nextRotationAt: computeNextRotationAt(
      now,
      true,
      DEFAULT_ROTATION_INTERVAL_ID
    ),
    shuffleQueue,
    shufflePoolKey: pool.join(","),
  };
};

export const loadWallpaperEngineState = ({
  bundledWallpapers = [],
  customWallpapers = [],
  now = Date.now(),
} = {}) => {
  const fallback = createDefaultEngineState(bundledWallpapers, now);
  if (typeof window === "undefined") return fallback;

  const validIds = new Set([
    ...bundledWallpapers.map((w) => w.id),
    ...customWallpapers.map((w) => w.id),
  ]);

  try {
    const raw = window.localStorage.getItem(WALLPAPER_STORAGE_KEY);
    if (!raw) {
      const legacyId = window.localStorage.getItem(LEGACY_WALLPAPER_STORAGE_KEY);
      if (legacyId && validIds.has(legacyId)) {
        return {
          ...fallback,
          selectedWallpaperId: legacyId,
        };
      }
      return fallback;
    }

    const parsed = JSON.parse(raw);
    const intervalId = ROTATION_INTERVAL_BY_ID[parsed.intervalId]
      ? parsed.intervalId
      : DEFAULT_ROTATION_INTERVAL_ID;
    const autoRotationEnabled =
      typeof parsed.autoRotationEnabled === "boolean"
        ? parsed.autoRotationEnabled
        : true;
    const includeDefaultInShuffle =
      typeof parsed.includeDefaultInShuffle === "boolean"
        ? parsed.includeDefaultInShuffle
        : false;
    const needsDefaultMigration =
      (parsed.stateVersion || 1) < WALLPAPER_ENGINE_VERSION &&
      parsed.selectedWallpaperId === "aurora-glass";
    const selectedWallpaperId = needsDefaultMigration
      ? DEFAULT_WALLPAPER_ID
      : validIds.has(parsed.selectedWallpaperId)
      ? parsed.selectedWallpaperId
      : DEFAULT_WALLPAPER_ID;

    const pool = buildRotationPool({
      bundledWallpapers,
      customWallpapers,
      includeDefaultInShuffle,
    });
    const poolSet = new Set(pool);
    const storedQueue = Array.isArray(parsed.shuffleQueue)
      ? parsed.shuffleQueue.filter((id) => poolSet.has(id))
      : [];

    const lastChangedAt = Number.isFinite(Number(parsed.lastChangedAt))
      ? Number(parsed.lastChangedAt)
      : now;

    const intervalMs = getIntervalMs(intervalId);
    let nextRotationAt = null;
    if (autoRotationEnabled && intervalMs) {
      const storedNext = Number(parsed.nextRotationAt);
      nextRotationAt = Number.isFinite(storedNext) && storedNext > 0
        ? storedNext
        : lastChangedAt + intervalMs;
    }

    return {
      stateVersion: WALLPAPER_ENGINE_VERSION,
      selectedWallpaperId,
      autoRotationEnabled,
      intervalId,
      includeDefaultInShuffle,
      lastChangedAt,
      nextRotationAt,
      shuffleQueue:
        storedQueue.length > 0
          ? storedQueue
          : createShuffledCycle(pool, selectedWallpaperId),
      shufflePoolKey: pool.join(","),
    };
  } catch {
    return fallback;
  }
};

export const saveWallpaperEngineState = (state) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WALLPAPER_STORAGE_KEY, JSON.stringify(state));
    window.localStorage.setItem(
      LEGACY_WALLPAPER_STORAGE_KEY,
      state.selectedWallpaperId
    );
  } catch {
    // ignore quota / storage restriction
  }
};

export const selectWallpaperState = ({
  state,
  wallpaperId,
  bundledWallpapers = [],
  customWallpapers = [],
  now = Date.now(),
}) => {
  const pool = buildRotationPool({
    bundledWallpapers,
    customWallpapers,
    includeDefaultInShuffle: state.includeDefaultInShuffle,
  });
  const poolKey = pool.join(",");

  let queue =
    state.shufflePoolKey === poolKey
      ? state.shuffleQueue.filter((id) => id !== wallpaperId)
      : createShuffledCycle(pool, wallpaperId);

  if (queue.length === 0) {
    queue = createShuffledCycle(pool, wallpaperId);
  }

  return {
    ...state,
    selectedWallpaperId: wallpaperId,
    lastChangedAt: now,
    nextRotationAt: computeNextRotationAt(
      now,
      state.autoRotationEnabled,
      state.intervalId
    ),
    shuffleQueue: queue,
    shufflePoolKey: poolKey,
  };
};

export const pickNextShuffledState = ({
  state,
  bundledWallpapers = [],
  customWallpapers = [],
  now = Date.now(),
  rng = Math.random,
}) => {
  const pool = buildRotationPool({
    bundledWallpapers,
    customWallpapers,
    includeDefaultInShuffle: state.includeDefaultInShuffle,
  });
  const poolKey = pool.join(",");
  const poolSet = new Set(pool);

  let queue =
    state.shufflePoolKey === poolKey
      ? state.shuffleQueue.filter(
          (id) => poolSet.has(id) && id !== state.selectedWallpaperId
        )
      : [];

  if (queue.length === 0) {
    queue = createShuffledCycle(pool, state.selectedWallpaperId, rng);
  }

  const nextId = queue[0] || DEFAULT_WALLPAPER_ID;
  const remaining = queue.slice(1);
  const nextQueue =
    remaining.length > 0 ? remaining : createShuffledCycle(pool, nextId, rng);

  return {
    ...state,
    selectedWallpaperId: nextId,
    lastChangedAt: now,
    nextRotationAt: computeNextRotationAt(
      now,
      state.autoRotationEnabled,
      state.intervalId
    ),
    shuffleQueue: nextQueue,
    shufflePoolKey: poolKey,
  };
};

export const stepOrderedWallpaperState = ({
  state,
  allWallpapers = [],
  bundledWallpapers = [],
  customWallpapers = [],
  direction = 1,
  now = Date.now(),
}) => {
  if (!allWallpapers.length) return state;
  const currentIdx = allWallpapers.findIndex(
    (w) => w.id === state.selectedWallpaperId
  );
  const baseIdx = currentIdx >= 0 ? currentIdx : 0;
  const nextIdx =
    (baseIdx + direction + allWallpapers.length) % allWallpapers.length;
  const nextId = allWallpapers[nextIdx].id;

  return selectWallpaperState({
    state,
    wallpaperId: nextId,
    bundledWallpapers,
    customWallpapers,
    now,
  });
};

export const updateRotationPrefsState = ({
  state,
  partial,
  bundledWallpapers = [],
  customWallpapers = [],
  now = Date.now(),
}) => {
  let nextAuto =
    typeof partial.autoRotationEnabled === "boolean"
      ? partial.autoRotationEnabled
      : state.autoRotationEnabled;

  let nextIntervalId =
    partial.intervalId && ROTATION_INTERVAL_BY_ID[partial.intervalId]
      ? partial.intervalId
      : state.intervalId;

  if (partial.intervalId === "manual") {
    nextAuto = false;
  } else if (partial.autoRotationEnabled === true && nextIntervalId === "manual") {
    nextIntervalId = DEFAULT_ROTATION_INTERVAL_ID;
  } else if (partial.intervalId && partial.intervalId !== "manual") {
    if (partial.autoRotationEnabled === undefined) {
      nextAuto = true;
    }
  }

  const nextIncludeDefault =
    typeof partial.includeDefaultInShuffle === "boolean"
      ? partial.includeDefaultInShuffle
      : state.includeDefaultInShuffle;

  const pool = buildRotationPool({
    bundledWallpapers,
    customWallpapers,
    includeDefaultInShuffle: nextIncludeDefault,
  });
  const poolKey = pool.join(",");

  const scheduleNeedsReset =
    partial.intervalId !== undefined ||
    (partial.autoRotationEnabled === true && !state.autoRotationEnabled);

  let nextRotationAt = state.nextRotationAt;
  if (!nextAuto || !getIntervalMs(nextIntervalId)) {
    nextRotationAt = null;
  } else if (scheduleNeedsReset || !nextRotationAt) {
    nextRotationAt = computeNextRotationAt(now, nextAuto, nextIntervalId);
  }

  const poolChanged = poolKey !== state.shufflePoolKey;
  const nextQueue = poolChanged
    ? createShuffledCycle(pool, state.selectedWallpaperId)
    : state.shuffleQueue;

  return {
    ...state,
    autoRotationEnabled: nextAuto,
    intervalId: nextIntervalId,
    includeDefaultInShuffle: nextIncludeDefault,
    nextRotationAt,
    shuffleQueue: nextQueue,
    shufflePoolKey: poolKey,
  };
};

export const isRotationOverdue = (state, now = Date.now()) => {
  if (!state?.autoRotationEnabled) return false;
  if (!getIntervalMs(state.intervalId)) return false;
  if (!state.nextRotationAt) return false;
  return now >= state.nextRotationAt;
};
