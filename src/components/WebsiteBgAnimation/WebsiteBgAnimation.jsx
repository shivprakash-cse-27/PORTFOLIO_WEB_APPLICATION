import React, { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 300;

// Helper to format frame file numbers like 001, 002... 300
const getFramePath = (index) => {
  const paddedIndex = String(index).padStart(3, "0");
  return `/ezgif-15d05e2c40bf8e36-png-split/ezgif-frame-${paddedIndex}.png`;
};

const WebsiteBgAnimation = ({ opacity = 0.9, overlayColor = "rgba(0, 0, 0, 0.25)" }) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const loadedCountRef = useRef(0);
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const animFrameIdRef = useRef(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    imagesRef.current = new Array(TOTAL_FRAMES + 1);
    loadedCountRef.current = 0;

    // Preload images
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);

      img.onload = () => {
        if (!isMounted) return;
        loadedCountRef.current += 1;
        const progress = Math.round((loadedCountRef.current / TOTAL_FRAMES) * 100);
        setLoadingProgress(progress);

        if (i === 1) {
          // Render first frame immediately once available
          renderFrame(1);
        }

        if (loadedCountRef.current === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        loadedCountRef.current += 1;
      };

      imagesRef.current[i] = img;
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Canvas drawing function with "cover" fit behavior
  const renderFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const roundIndex = Math.min(
      TOTAL_FRAMES,
      Math.max(1, Math.round(frameIndex))
    );
    const img = imagesRef.current[roundIndex];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Set canvas resolution to match window viewport
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Cover aspect ratio calculations
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = width / height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      drawWidth = width;
      drawHeight = width / imgAspect;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgAspect;
      drawHeight = height;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Smooth animation loop using linear interpolation (lerp)
  useEffect(() => {
    const updateTargetFrame = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollFraction = Math.min(1, Math.max(0, scrollY / maxScroll));
      
      // Calculate target frame (1 to 300)
      targetFrameRef.current = 1 + scrollFraction * (TOTAL_FRAMES - 1);
    };

    const animate = () => {
      // Lerp coefficient (0.12 ensures buttery smooth transition)
      const diff = targetFrameRef.current - currentFrameRef.current;
      
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.12;
        renderFrame(currentFrameRef.current);
      } else if (currentFrameRef.current !== targetFrameRef.current) {
        currentFrameRef.current = targetFrameRef.current;
        renderFrame(currentFrameRef.current);
      }

      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", updateTargetFrame, { passive: true });
    window.addEventListener("resize", () => renderFrame(currentFrameRef.current));

    // Initial frame update
    updateTargetFrame();
    animate();

    return () => {
      window.removeEventListener("scroll", updateTargetFrame);
      window.removeEventListener("resize", () => renderFrame(currentFrameRef.current));
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Background Canvas */}
      <div 
        className="fixed inset-0 pointer-events-none transition-opacity duration-700"
        style={{ zIndex: -1, opacity }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
        {/* Darkening / Tint Overlay for readability */}
        {overlayColor && (
          <div 
            className="absolute inset-0"
            style={{ backgroundColor: overlayColor }}
          />
        )}
      </div>

      {/* Optional smooth preloader indicator while frames load in background */}
      {!isLoaded && (
        <div 
          className="fixed bottom-4 right-4 bg-black/80 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-mono border border-white/10 z-50 pointer-events-none transition-opacity duration-500"
          style={{ opacity: loadingProgress < 100 ? 1 : 0 }}
        >
          Loading background... {loadingProgress}%
        </div>
      )}
    </>
  );
};

export default WebsiteBgAnimation;
