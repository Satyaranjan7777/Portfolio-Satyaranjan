import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';

// ─── Inline Textures (No external assets, GPU accelerated, 100% flat draw load) ───

// Static transparent black-and-white tiling noise grain PNG (100% CPU/GPU friendly)
const NOISE_URL = 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAYdfctAAAABVBMVEUAAAD///+D776uAAAAAXRSTlMAQObYZgAAAD1JREFUeNo1yMERACAMQ8FbcP9t20N85B4EskBItEup9uWnKEk+4qUf+Y/3XmR5k8XJ8ieL/yzyL/k7B94w1wE90K1XAAAAAElFTkSuQmCC")';

// ─── Static SVG Overlays for Themes ──────────────────────────────────────────
const CosmosBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--theme-primary)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--theme-primary)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="15%" cy="20%" r="1" fill="white" className="animate-pulse" style={{ animationDuration: '3s' }} />
      <circle cx="85%" cy="15%" r="1.5" fill="white" className="animate-pulse" style={{ animationDuration: '4s' }} />
      <circle cx="45%" cy="45%" r="1" fill="white" className="animate-pulse" style={{ animationDuration: '2.5s' }} />
      <circle cx="70%" cy="80%" r="2" fill="var(--theme-secondary)" className="animate-pulse" style={{ animationDuration: '5s' }} />
      <circle cx="48%" cy="18%" r="6" fill="url(#star-glow)" className="animate-pulse" style={{ animationDuration: '6s' }} />
    </svg>
  </div>
);

const TopographyBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-15" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M-100,100 C200,150 400,50 600,120 C800,190 1200,150 C1600,120" fill="none" stroke="var(--theme-primary)" strokeWidth="1.25" className="animate-topo-1" />
      <path d="M-100,200 C250,220 350,150 650,250 C1050,180 1600,200" fill="none" stroke="var(--theme-primary)" strokeWidth="1.25" className="animate-topo-2" />
      <path d="M-100,450 C300,380 500,480 800,400 C1200,460 1600,450" fill="none" stroke="var(--theme-secondary)" strokeWidth="1.25" className="animate-topo-1" />
    </svg>
  </div>
);

const CyberpunkBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-15" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="cyber-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="var(--theme-primary)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cyber-grid)" />
    </svg>
  </div>
);

const SolarBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-12" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <g className="animate-[spin_160s_linear_infinite]" style={{ transformOrigin: '0% 0%' }}>
        <circle cx="0" cy="0" r="300" fill="none" stroke="var(--theme-primary)" strokeWidth="0.75" />
        <circle cx="0" cy="0" r="550" fill="none" stroke="var(--theme-secondary)" strokeWidth="0.75" strokeDasharray="6,6" />
      </g>
    </svg>
  </div>
);

const SunsetBackground = () => (
  <div className="absolute inset-0 pointer-events-none opacity-15" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M-100,450 Q250,260 550,400 T1200,350 T1600,450" fill="none" stroke="var(--theme-primary)" strokeWidth="2" className="animate-wave-1" />
      <path d="M-100,520 Q280,330 580,470 T1250,420 T1600,520" fill="none" stroke="var(--theme-secondary)" strokeWidth="1.5" className="animate-wave-2" />
    </svg>
  </div>
);

// ─── Main Component ──────────────────────────────────────────────────────────
const AnimatedBackground = () => {
  const { theme } = useTheme();

  // Mouse Tracking Glow (desktop only, spring eased, bypasses React render loop)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkHover = () => {
      // Desktop detection: screen width >= 768px and hover capability
      setIsDesktop(window.innerWidth >= 768 && window.matchMedia('(hover: hover)').matches);
    };
    checkHover();
    window.addEventListener('resize', checkHover);

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        mouseX.set(e.clientX - 175); // Half of width (350px)
        mouseY.set(e.clientY - 175);
        rafId = null;
      });
    };

    if (window.matchMedia('(hover: hover)').matches) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener('resize', checkHover);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mouseX, mouseY]);

  const renderThemePattern = () => {
    switch (theme) {
      case 'emerald':   return <TopographyBackground />;
      case 'cyberpunk': return <CyberpunkBackground  />;
      case 'amber':     return <SolarBackground      />;
      case 'rose':      return <SunsetBackground     />;
      default:          return <CosmosBackground     />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-theme-bg"
      aria-hidden="true"
      style={{ contain: 'strict' }}
    >
      {/* ── Layer 1: Deep Solid Base ── */}
      <div className="absolute inset-0 bg-theme-bg theme-transition" />

      {/* ── Layer 2: Gradient Mesh (3 Asymmetrical Ambient Blobs, behind dot grid) ── */}
      {/* Blob A (Top-Left) */}
      <div className="absolute top-[-5%] left-[-5%] w-[60vw] h-[60vw] pointer-events-none opacity-20">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-1"
          style={{
            background: 'radial-gradient(circle, var(--theme-primary) 0%, transparent 70%)',
            filter: 'blur(70px)', // Reduced from 120px to prevent browser composition lag
            willChange: 'transform',
          }}
        />
      </div>

      {/* Blob B (Bottom-Right) */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[55vw] h-[55vw] pointer-events-none opacity-18">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-2"
          style={{
            background: 'radial-gradient(circle, var(--theme-secondary) 0%, transparent 70%)',
            filter: 'blur(70px)', // Reduced from 120px to prevent browser composition lag
            willChange: 'transform',
          }}
        />
      </div>

      {/* Blob C (Mid-Left) */}
      <div className="absolute top-[30%] left-[-10%] w-[45vw] h-[45vw] pointer-events-none opacity-12">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-3"
          style={{
            background: 'radial-gradient(circle, var(--theme-tertiary) 0%, transparent 70%)',
            filter: 'blur(60px)', // Reduced from 100px to prevent browser composition lag
            willChange: 'transform',
          }}
        />
      </div>

      {/* ── Layer 3: Dot-Grid Background (Opacity ~0.08, Spacing 26px, sitting on top of blobs) ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(circle at 50% 25%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 25%, black 20%, transparent 80%)',
        }}
      />

      {/* ── Layer 4: Faint Film-Grain/Noise Overlay (Static base64 PNG, Mix-blend overlay) ── */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: NOISE_URL,
          mixBlendMode: 'overlay',
        }}
      />

      {/* ── Layer 5: Dynamic Mouse-Tracked Glow (Desktop only, spring-smoothed, throttled) ── */}
      {isDesktop && (
        <motion.div
          style={{
            position: 'absolute',
            width: 350,
            height: 350,
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--theme-accent-glow) 0%, transparent 70%)',
            opacity: 0.16,
            left: smoothX,
            top: smoothY,
            willChange: 'left, top',
          }}
        />
      )}

      {/* ── Layer 6: Theme Specific Geometry ── */}
      {renderThemePattern()}

      {/* ── Layer 7: Subtle Vignette Overlay ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 85% 80% at 50% 40%, transparent 25%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
