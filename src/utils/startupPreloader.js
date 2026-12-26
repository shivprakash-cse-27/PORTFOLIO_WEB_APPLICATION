const settleWithTimeout = (promise, timeoutMs, fallbackValue) => {
  if (typeof window === "undefined") {
    return Promise.resolve(fallbackValue);
  }

  let timerId = null;
  const timeoutPromise = new Promise((resolve) => {
    timerId = window.setTimeout(() => resolve(fallbackValue), timeoutMs);
  });

  return Promise.race([
    Promise.resolve(promise).finally(() => {
      if (timerId !== null) window.clearTimeout(timerId);
    }),
    timeoutPromise,
  ]);
};

export const preloadImageAsset = (src, { timeoutMs = 4500 } = {}) => {
  if (typeof window === "undefined" || !src) {
    return Promise.resolve({ src, status: "empty" });
  }

  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    let timerId = null;

    const finish = (status) => {
      if (settled) return;
      settled = true;
      if (timerId !== null) window.clearTimeout(timerId);
      img.onload = null;
      img.onerror = null;
      resolve({ src, status });
    };

    const decodeAndFinish = (status) => {
      if (typeof img.decode === "function") {
        settleWithTimeout(
          img.decode().then(() => status).catch(() => status),
          600,
          status
        ).then(finish);
      } else {
        finish(status);
      }
    };

    timerId = window.setTimeout(() => finish("timeout"), timeoutMs);

    img.onload = () => decodeAndFinish("loaded");
    img.onerror = () => finish("error");
    img.decoding = "async";
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      decodeAndFinish("cached");
    }
  });
};

export const waitForInitialFonts = ({ timeoutMs = 1500 } = {}) => {
  if (typeof document === "undefined" || !document.fonts) {
    return Promise.resolve({ status: "skipped" });
  }

  const fontLoads = [];
  if (typeof document.fonts.load === "function") {
    fontLoads.push(
      document.fonts.load('500 16px "Plus Jakarta Sans"').catch(() => []),
      document.fonts.load('700 16px "Plus Jakarta Sans"').catch(() => [])
    );
  }

  const readyPromise = Promise.all([
    document.fonts.ready.catch(() => null),
    ...fontLoads,
  ]).then(() => ({ status: "ready" }));

  return settleWithTimeout(readyPromise, timeoutMs, { status: "timeout" });
};

export const waitForDesktopMount = () => {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  const rafPromise = new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve());
    });
  });

  // Safety guard so throttled background tabs still finish promptly
  return settleWithTimeout(rafPromise, 80, undefined);
};

export const preloadStartupAssets = async ({
  wallpaperSrc,
  fallbackWallpaperSrc,
  portraitSrc,
  dockIconUrls = [],
  assetTimeoutMs = 8000,
  maxWaitMs = 9500,
}) => {
  const loadWallpaperWithFallback = async () => {
    const primary = await preloadImageAsset(wallpaperSrc, {
      timeoutMs: assetTimeoutMs,
    });
    if (primary.status === "loaded" || primary.status === "cached") {
      return { resolvedWallpaperSrc: wallpaperSrc, wallpaperFailed: false };
    }

    if (fallbackWallpaperSrc && fallbackWallpaperSrc !== wallpaperSrc) {
      const fallback = await preloadImageAsset(fallbackWallpaperSrc, {
        timeoutMs: Math.min(assetTimeoutMs, 3000),
      });
      if (fallback.status === "loaded" || fallback.status === "cached") {
        return {
          resolvedWallpaperSrc: fallbackWallpaperSrc,
          wallpaperFailed: false,
        };
      }
    }

    return { resolvedWallpaperSrc: null, wallpaperFailed: true };
  };

  const work = Promise.all([
    loadWallpaperWithFallback(),
    portraitSrc
      ? preloadImageAsset(portraitSrc, { timeoutMs: assetTimeoutMs })
      : Promise.resolve({ src: null, status: "empty" }),
    Promise.all(
      dockIconUrls.map((url) =>
        preloadImageAsset(url, { timeoutMs: assetTimeoutMs })
      )
    ),
    waitForInitialFonts({ timeoutMs: 1500 }),
    waitForDesktopMount(),
  ]).then(([wallpaperRes, portraitRes, iconResults]) => ({
    ...wallpaperRes,
    portraitStatus: portraitRes.status,
    dockIconsFailed: iconResults
      .filter((item) => item.status !== "loaded" && item.status !== "cached")
      .map((item) => item.src),
    timedOut: false,
  }));

  return settleWithTimeout(work, maxWaitMs, {
    resolvedWallpaperSrc: wallpaperSrc,
    wallpaperFailed: false,
    portraitStatus: "timeout",
    dockIconsFailed: [],
    timedOut: true,
  });
};
