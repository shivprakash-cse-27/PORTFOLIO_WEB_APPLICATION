export const DEFAULT_WALLPAPER_ID = "aurora-glass";

export const WALLPAPERS = [
  {
    id: "aurora-glass",
    label: "Aurora Glass",
    tag: "Default",
    description: "Sculptural navy & electric blue glass ribbons",
    available: true,
    fullSrc: "/wallpapers/aurora-glass.webp",
    thumbSrc: "/wallpapers/aurora-glass-thumb.webp",
    focalPosition: "right center",
  },
  {
    id: "alpine-dusk",
    label: "Alpine Dusk",
    tag: "Nature",
    description: "Blue-hour alpine peaks reflected on still water",
    available: true,
    fullSrc: "/wallpapers/alpine-dusk.webp",
    thumbSrc: "/wallpapers/alpine-dusk-thumb.webp",
    focalPosition: "center center",
  },
  {
    id: "pearl-flow",
    label: "Pearl Flow",
    tag: "Light",
    description: "Soft folded pearl-white sculptural curves in daylight",
    available: false,
    fullSrc: null,
    thumbSrc: null,
    focalPosition: "center center",
    missingNote: "Image generation quota exhausted before export.",
  },
  {
    id: "sunset-horizon",
    label: "Sunset Horizon",
    tag: "Warm",
    description: "Layered terracotta, dusty rose & warm amber ridges",
    available: false,
    fullSrc: null,
    thumbSrc: null,
    focalPosition: "center center",
    missingNote: "Image generation quota exhausted before export.",
  },
  {
    id: "emerald-depth",
    label: "Emerald Depth",
    tag: "Studio",
    description: "Deep forest-green & teal translucent glass waves",
    available: true,
    fullSrc: "/wallpapers/emerald-depth.webp",
    thumbSrc: "/wallpapers/emerald-depth-thumb.webp",
    focalPosition: "right center",
  },
  {
    id: "midnight-orbit",
    label: "Midnight Orbit",
    tag: "Minimal",
    description: "Dark indigo atmosphere with a luminous planetary arc",
    available: false,
    fullSrc: null,
    thumbSrc: null,
    focalPosition: "right center",
    missingNote: "Image generation quota exhausted before export.",
  },
];

export const WALLPAPER_BY_ID = Object.fromEntries(
  WALLPAPERS.map((wp) => [wp.id, wp])
);
