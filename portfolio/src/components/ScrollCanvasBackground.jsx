import React, { useEffect, useRef } from 'react';

// Import all frame images from src/assets/frames using Vite's import.meta.glob
const frameModules = import.meta.glob('../assets/frames/ezgif-frame-*.jpg', {
  eager: true,
  import: 'default',
});

// Ensure frames are strictly sorted in numerical order (ezgif-frame-001 -> 300)
const framePaths = Object.keys(frameModules)
  .sort((a, b) => {
    const numA = parseInt(a.match(/ezgif-frame-(\d+)\.jpg$/)?.[1] || '0', 10);
    const numB = parseInt(b.match(/ezgif-frame-(\d+)\.jpg$/)?.[1] || '0', 10);
    return numA - numB;
  })
  .map((key) => frameModules[key]);

const ScrollCanvasBackground = () => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const imagesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnIdxRef = useRef(-1);
  const animationFrameIdRef = useRef(null);
  const dimensionsRef = useRef({ width: 0, height: 0, dpr: 1 });

  // Update cached canvas dimensions on resize (prevents layout thrashing via getBoundingClientRect in 60fps RAF loop)
  const updateDimensions = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    dimensionsRef.current = { width, height, dpr };

    const targetWidth = Math.round(width * dpr);
    const targetHeight = Math.round(height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      lastDrawnIdxRef.current = -1; // Force redraw on resize
    }
  };

  // Preload frames in parallel without 300 React state re-renders
  useEffect(() => {
    const images = [];

    framePaths.forEach((src, idx) => {
      const img = new Image();
      img.src = src;
      if (idx === 0) {
        img.onload = () => {
          drawFrame(0);
        };
      }
      images[idx] = img;
    });

    imagesRef.current = images;
  }, []);

  // Draw active frame onto canvas with cover scaling
  const drawFrame = (frameIndex, forceRedraw = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!ctxRef.current) {
      ctxRef.current = canvas.getContext('2d', { alpha: false });
    }
    const ctx = ctxRef.current;
    if (!ctx || framePaths.length === 0) return;

    let idx = Math.min(
      Math.max(0, Math.round(frameIndex)),
      framePaths.length - 1
    );

    // Skip redundant draw if frame index & size haven't changed
    if (!forceRedraw && idx === lastDrawnIdxRef.current) {
      return;
    }

    let img = imagesRef.current[idx];

    // Fallback: If target frame image is still loading, find nearest available loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      let found = false;
      for (let offset = 1; offset < framePaths.length; offset++) {
        const prevIdx = idx - offset;
        if (prevIdx >= 0 && imagesRef.current[prevIdx]?.complete && imagesRef.current[prevIdx]?.naturalWidth > 0) {
          idx = prevIdx;
          img = imagesRef.current[prevIdx];
          found = true;
          break;
        }
        const nextIdx = idx + offset;
        if (nextIdx < framePaths.length && imagesRef.current[nextIdx]?.complete && imagesRef.current[nextIdx]?.naturalWidth > 0) {
          idx = nextIdx;
          img = imagesRef.current[nextIdx];
          found = true;
          break;
        }
      }
      if (!found || !img) return;
    }

    const { width, height, dpr } = dimensionsRef.current;
    const canvasW = Math.round(width * dpr);
    const canvasH = Math.round(height * dpr);

    if (canvasW === 0 || canvasH === 0) return;

    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = canvasW / canvasH;

    let drawWidth, drawHeight, drawX, drawY;

    if (canvasAspect > imgAspect) {
      drawWidth = canvasW;
      drawHeight = canvasW / imgAspect;
      drawX = 0;
      drawY = (canvasH - drawHeight) / 2;
    } else {
      drawHeight = canvasH;
      drawWidth = canvasH * imgAspect;
      drawX = (canvasW - drawWidth) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    lastDrawnIdxRef.current = idx;
  };

  // Scroll listener & smooth animation loop
  useEffect(() => {
    updateDimensions();

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;

      if (maxScroll <= 0) return;

      const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      targetFrameRef.current = progress * (framePaths.length - 1);
    };

    const handleResize = () => {
      updateDimensions();
      handleScroll();
      drawFrame(currentFrameRef.current, true);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    handleScroll();

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;

      if (Math.abs(diff) > 0.005) {
        currentFrameRef.current += diff * 0.22;
        drawFrame(currentFrameRef.current);
      } else if (currentFrameRef.current !== targetFrameRef.current) {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(currentFrameRef.current);
      }

      animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    animationFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden transform-gpu">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* High-contrast translucent overlay (no GPU backdrop blur filter pass over 60fps canvas) */}
      <div className="absolute inset-0 bg-black/45 pointer-events-none" />
    </div>
  );
};

export default React.memo(ScrollCanvasBackground);
