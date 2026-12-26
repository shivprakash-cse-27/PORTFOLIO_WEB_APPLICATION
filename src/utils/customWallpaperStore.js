const DB_NAME = "sp-portfolio-wallpapers-db";
const DB_VERSION = 1;
const STORE_NAME = "customWallpapers";
const VALID_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_CUSTOM_BYTES = 15 * 1024 * 1024;

const openWallpaperDb = () => {
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
};

const hashBytesFast = async (buffer) => {
  if (typeof crypto !== "undefined" && crypto.subtle?.digest) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", buffer);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // fall through
    }
  }
  const view = new Uint8Array(buffer);
  let hash = 2166136261;
  for (let i = 0; i < view.length; i += Math.max(1, Math.floor(view.length / 4096))) {
    hash ^= view[i];
    hash = Math.imul(hash, 16777619);
  }
  return `fnv-${(hash >>> 0).toString(16)}-${view.length}`;
};

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read image data"));
    reader.readAsDataURL(blob);
  });

const generateThumbnailDataUrl = (imageEl, maxWidth = 480) => {
  const nw = imageEl.naturalWidth || 1920;
  const nh = imageEl.naturalHeight || 1080;
  const targetW = Math.min(maxWidth, nw);
  const targetH = Math.max(1, Math.round((targetW * nh) / nw));

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(imageEl, 0, 0, targetW, targetH);

  try {
    const webpUrl = canvas.toDataURL("image/webp", 0.82);
    if (webpUrl.startsWith("data:image/webp")) return webpUrl;
  } catch {
    // fallback below
  }
  return canvas.toDataURL("image/jpeg", 0.84);
};

export const prepareCustomWallpaperUpload = async (file, existingCustom = []) => {
  if (!file) throw new Error("No image file selected.");

  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const extSupported = ["jpg", "jpeg", "png", "webp", "avif"].includes(ext);
  if (!VALID_MIME_TYPES.has(file.type) && !extSupported) {
    throw new Error(
      "Unsupported format. Please select a JPG, JPEG, PNG, WebP, or AVIF image."
    );
  }

  if (file.size > MAX_CUSTOM_BYTES) {
    throw new Error("Image exceeds 15 MB limit. Choose a smaller wallpaper file.");
  }

  const buffer = await file.arrayBuffer();
  const contentHash = await hashBytesFast(buffer);
  const duplicate = existingCustom.find((item) => item.contentHash === contentHash);
  if (duplicate) {
    throw new Error(
      `"${duplicate.name}" is already saved in your custom wallpaper library.`
    );
  }

  const dataUrl = await blobToDataUrl(file);
  const img = new Image();
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error("Could not decode image file."));
    img.src = dataUrl;
  });

  const thumbUrl = generateThumbnailDataUrl(img, 480) || dataUrl;
  const cleanName = file.name
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 48);

  return {
    id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName || "Custom Wallpaper",
    label: cleanName || "Custom Wallpaper",
    tag: "Custom",
    description: `${img.naturalWidth} × ${img.naturalHeight} custom wallpaper`,
    isDefault: false,
    isCustom: true,
    available: true,
    source: "custom",
    includeInRotation: true,
    focalPosition: "center center",
    width: img.naturalWidth,
    height: img.naturalHeight,
    fileSize: file.size,
    contentHash,
    fullSrc: dataUrl,
    thumbSrc: thumbUrl,
    createdAt: Date.now(),
  };
};

export const listCustomWallpapers = async () => {
  const db = await openWallpaperDb();
  if (!db) return [];

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
};

export const saveCustomWallpaperRecord = async (record) => {
  const db = await openWallpaperDb();
  if (!db) {
    throw new Error("IndexedDB storage is unavailable in this browser session.");
  }

  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve(record);
      req.onerror = () =>
        reject(new Error("Failed to save custom wallpaper to IndexedDB."));
    } catch (err) {
      reject(err);
    }
  });
};

export const updateCustomWallpaperRecord = async (id, partial) => {
  const db = await openWallpaperDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(id);
      getReq.onsuccess = () => {
        const existing = getReq.result;
        if (!existing) {
          resolve(null);
          return;
        }
        const updated = { ...existing, ...partial };
        const putReq = store.put(updated);
        putReq.onsuccess = () => resolve(updated);
        putReq.onerror = () => resolve(null);
      };
      getReq.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
};

export const deleteCustomWallpaperRecord = async (id) => {
  const db = await openWallpaperDb();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
};
