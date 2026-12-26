import { useEffect, useRef, useState } from "react";

/* eslint-disable react/prop-types */
const DynamicWallpaperBackdrop = ({
  src,
  focalPosition = "center center",
  reducedMotion = false,
  hidden = false,
  onFatalError,
}) => {
  const [baseLayer, setBaseLayer] = useState({ src, focalPosition });
  const [incomingLayer, setIncomingLayer] = useState(null);
  const [incomingVisible, setIncomingVisible] = useState(false);

  const activeReqRef = useRef(0);
  const commitTimerRef = useRef(null);
  const baseSrcRef = useRef(src);

  useEffect(() => {
    baseSrcRef.current = baseLayer.src;
  }, [baseLayer.src]);

  useEffect(() => {
    return () => {
      if (commitTimerRef.current) window.clearTimeout(commitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!src) return;
    if (src === baseSrcRef.current) {
      setBaseLayer((prev) =>
        prev.focalPosition === focalPosition ? prev : { ...prev, focalPosition }
      );
      return;
    }

    const reqId = ++activeReqRef.current;
    const img = new Image();

    const startCrossfade = () => {
      if (activeReqRef.current !== reqId) return;
      if (commitTimerRef.current) window.clearTimeout(commitTimerRef.current);

      const durationMs = reducedMotion ? 140 : 950;
      setIncomingLayer({ src, focalPosition });
      setIncomingVisible(false);

      window.requestAnimationFrame(() => {
        if (activeReqRef.current !== reqId) return;
        setIncomingVisible(true);
      });

      commitTimerRef.current = window.setTimeout(() => {
        if (activeReqRef.current !== reqId) return;
        setBaseLayer({ src, focalPosition });
        baseSrcRef.current = src;
        setIncomingLayer(null);
        setIncomingVisible(false);
        commitTimerRef.current = null;
      }, durationMs + 40);
    };

    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {}).finally(startCrossfade);
      } else {
        startCrossfade();
      }
    };

    img.onerror = () => {
      if (activeReqRef.current !== reqId) return;
      onFatalError?.();
    };

    img.src = src;
  }, [src, focalPosition, reducedMotion, onFatalError]);

  if (hidden || !baseLayer?.src) {
    return null;
  }

  const transitionDuration = reducedMotion ? "140ms" : "950ms";
  const transitionEasing = "cubic-bezier(0.45, 0, 0.55, 1)";

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base Layer (remains crisp & visible until incoming layer finishes fading in) */}
      <img
        src={baseLayer.src}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          objectPosition: baseLayer.focalPosition,
          opacity: 1,
          transform:
            incomingLayer && incomingVisible && !reducedMotion
              ? "scale(1.015)"
              : "scale(1)",
          transition: `transform ${transitionDuration} ${transitionEasing}`,
        }}
      />

      {/* Incoming Crossfade + Subtle Scale Layer */}
      {incomingLayer && (
        <img
          src={incomingLayer.src}
          alt=""
          className="absolute inset-0 w-full h-full object-cover will-change-[opacity,transform]"
          style={{
            objectPosition: incomingLayer.focalPosition,
            opacity: incomingVisible ? 1 : 0,
            transform: reducedMotion
              ? "scale(1)"
              : incomingVisible
              ? "scale(1)"
              : "scale(1.03)",
            transition: `opacity ${transitionDuration} ${transitionEasing}, transform ${transitionDuration} ${transitionEasing}`,
          }}
        />
      )}
    </div>
  );
};

export default DynamicWallpaperBackdrop;
