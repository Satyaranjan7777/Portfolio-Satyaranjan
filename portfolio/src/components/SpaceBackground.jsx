import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';

// ─── Theme-Aware Cyber HUD Overlays ──────────────────────────────────────────
const CosmosOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80%" cy="30%" r="220" fill="none" stroke="var(--theme-primary)" strokeWidth="1" strokeDasharray="4,8" />
      <circle cx="80%" cy="30%" r="225" fill="none" stroke="var(--theme-primary)" strokeWidth="0.5" />
      <line x1="80%" y1="10%" x2="80%" y2="50%" stroke="var(--theme-primary)" strokeWidth="0.5" />
      <line x1="60%" y1="30%" x2="100%" y2="30%" stroke="var(--theme-primary)" strokeWidth="0.5" />
    </svg>
  </div>
);

const TopographyOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-10 select-none" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M-100,150 Q250,50 600,120 T1300,100 T1600,150" fill="none" stroke="var(--theme-primary)" strokeWidth="0.85" className="animate-topo-1" />
      <path d="M-100,250 Q250,150 650,220 T1350,200 T1600,250" fill="none" stroke="var(--theme-primary)" strokeWidth="0.85" className="animate-topo-2" />
    </svg>
  </div>
);

const CyberpunkOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.06] select-none" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hud-grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="var(--theme-primary)" />
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="var(--theme-primary)" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hud-grid)" />
    </svg>
  </div>
);

const SolarOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.04] select-none" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <g className="animate-[spin_240s_linear_infinite]" style={{ transformOrigin: '80% 30%' }}>
        <circle cx="80%" cy="30%" r="300" fill="none" stroke="var(--theme-primary)" strokeWidth="0.5" strokeDasharray="3,12" />
        <circle cx="80%" cy="30%" r="450" fill="none" stroke="var(--theme-secondary)" strokeWidth="0.5" strokeDasharray="6,18" />
      </g>
    </svg>
  </div>
);

const SunsetOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.05] select-none" aria-hidden="true">
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M-100,500 Q300,350 700,480 T1500,450" fill="none" stroke="var(--theme-primary)" strokeWidth="1" className="animate-wave-1" />
    </svg>
  </div>
);

// ─── Floating Node Class (Forms the Interactive Cyber Fabric) ────────────────
class GridNode {
  constructor(w, h, reducedMotion) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 1.5 + 1.2; // Nodes sized 1.2px to 2.7px
    this.baseAlpha = Math.random() * 0.25 + 0.15; // Kept faint/minimal
    this.alpha = this.baseAlpha;
    
    // Slow organic drift speeds
    this.vx = (Math.random() - 0.5) * 0.15;
    this.vy = (Math.random() - 0.5) * 0.15;
    
    // Spring tracking variables for mouse pull/warp
    this.targetX = this.x;
    this.targetY = this.y;
    this.curX = this.x;
    this.curY = this.y;
    this.springFactor = Math.random() * 0.05 + 0.03; // Easing variance

    this.reducedMotion = reducedMotion;
  }

  update(w, h, mouseX, mouseY, isDesktop) {
    // 1. Organic slow drift
    if (!this.reducedMotion) {
      this.x += this.vx;
      this.y += this.vy;

      // Wrap around bounds
      if (this.x < 0) this.x = w;
      if (this.x > w) this.x = 0;
      if (this.y < 0) this.y = h;
      if (this.y > h) this.y = 0;
    }

    this.targetX = this.x;
    this.targetY = this.y;

    // 2. Interactive Magnetic Fabric warp (Desktop only)
    if (isDesktop && mouseX !== null && mouseY !== null && !this.reducedMotion) {
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const pullRadius = 180;

      if (dist < pullRadius) {
        // Warp nodes GENTLY toward cursor (interactive mesh behavior)
        const force = (1 - dist / pullRadius) * 22; // 22px max pull
        const angle = Math.atan2(dy, dx);
        this.targetX = this.x + Math.cos(angle) * force;
        this.targetY = this.y + Math.sin(angle) * force;
        
        // Brighten up slightly when active
        this.alpha = Math.min(0.7, this.baseAlpha + (1 - dist / pullRadius) * 0.45);
      } else {
        this.alpha = this.baseAlpha;
      }
    } else {
      this.alpha = this.baseAlpha;
    }

    // 3. Smooth spring lerping to targets
    this.curX += (this.targetX - this.curX) * this.springFactor;
    this.curY += (this.targetY - this.curY) * this.springFactor;
  }

  draw(ctx) {
    ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
    ctx.beginPath();
    ctx.arc(this.curX, this.curY, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add micro-glow ring to larger active nodes
    if (this.alpha > 0.45) {
      ctx.fillStyle = `rgba(56, 189, 248, ${this.alpha * 0.22})`; // Theme blue tone glow
      ctx.beginPath();
      ctx.arc(this.curX, this.curY, this.size * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ─── Main Component ──────────────────────────────────────────────────────────
const SpaceBackground = () => {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  // Mouse coordinate values (Framer Motion springs avoid React state thrashing)
  const mouseX = useMotionValue(window.innerWidth / 2);
  const mouseY = useMotionValue(window.innerHeight / 2);
  const springConfig = { stiffness: 90, damping: 18, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkHover = () => {
      setIsDesktop(window.innerWidth >= 768 && window.matchMedia('(hover: hover)').matches);
    };
    checkHover();
    window.addEventListener('resize', checkHover);

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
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

  // Canvas Fabric Render Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId = null;
    let nodes = [];

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    
    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      initFabric();
    };
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    const initFabric = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;

      // Significantly increased nodes count for a highly rich, starry coordinate fabric
      const isMobile = w < 768;
      const nodeCount = isMobile ? 120 : 300;

      nodes = Array.from({ length: nodeCount }, () => new GridNode(w, h, reducedMotion));
    };

    initFabric();

    let resizeTimeout = null;
    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        initFabric();
      }, 250);
    };
    window.addEventListener('resize', handleResize);

    // Main drawing loop
    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // Read spring coordinates directly from Framer Motion stores (GPU optimal)
      const curMouseX = smoothX.get();
      const curMouseY = smoothY.get();

      // Update all floating coordinate nodes
      nodes.forEach((node) => {
        node.update(w, h, curMouseX, curMouseY, isDesktop);
      });

      // Draw faint interconnecting constellation mesh lines (proportionalized distance)
      ctx.lineWidth = 0.55;
      const maxConnectDistance = w < 768 ? 45 : 70;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].curX - nodes[j].curX;
          const dy = nodes[i].curY - nodes[j].curY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectDistance) {
            // Fade lines out gradually based on distance (distance-based fade)
            const alphaRatio = 1 - dist / maxConnectDistance;
            
            // Average opacity of the two connecting nodes
            const averageAlpha = (nodes[i].alpha + nodes[j].alpha) / 2;
            
            ctx.strokeStyle = `rgba(255, 255, 255, ${averageAlpha * 0.15 * alphaRatio})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].curX, nodes[i].curY);
            ctx.lineTo(nodes[j].curX, nodes[j].curY);
            ctx.stroke();
          }
        }
      }

      // Draw nodes themselves on top of mesh lines
      nodes.forEach((node) => {
        node.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (resizeTimeout) clearTimeout(resizeTimeout);
    };
  }, [smoothX, smoothY, isDesktop]);

  const renderThemePattern = () => {
    switch (theme) {
      case 'emerald':   return <TopographyOverlay />;
      case 'cyberpunk': return <CyberpunkOverlay  />;
      case 'amber':     return <SolarOverlay      />;
      case 'rose':      return <SunsetOverlay     />;
      default:          return <CosmosOverlay     />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-theme-bg"
      aria-hidden="true"
      style={{ contain: 'strict' }}
    >
      {/* ── Layer 1: Space Deep Gradient Base (Navy transitioning to dark purple/black) ── */}
      <div
        className="absolute inset-0 theme-transition"
        style={{
          background: `
            radial-gradient(
              circle at 50% 30%,
              color-mix(in srgb, var(--theme-bg) 88%, var(--theme-primary) 12%) 0%,
              color-mix(in srgb, var(--theme-bg) 96%, var(--theme-secondary) 4%) 60%,
              var(--theme-bg) 100%
            )
          `,
        }}
      />

      {/* ── Layer 2: Interactive Cyber Mesh Fabric Canvas ── */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* ── Layer 3: Nebula Clouds (3 Asymmetrical softly-blurred gradient patches) ── */}
      {/* Cloud A (Top-Left) */}
      <div className="absolute top-[-5%] left-[-5%] w-[60vw] h-[60vw] pointer-events-none opacity-20">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-1"
          style={{
            background: 'radial-gradient(circle, var(--theme-primary) 0%, transparent 70%)',
            filter: 'blur(75px)', // Modest blur to avoid layout performance penalties
            willChange: 'transform',
          }}
        />
      </div>

      {/* Cloud B (Bottom-Right) */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[55vw] h-[55vw] pointer-events-none opacity-18">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-2"
          style={{
            background: 'radial-gradient(circle, var(--theme-secondary) 0%, transparent 70%)',
            filter: 'blur(75px)',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Cloud C (Mid-Left) */}
      <div className="absolute top-[35%] left-[-10%] w-[45vw] h-[45vw] pointer-events-none opacity-12">
        <div
          className="w-full h-full rounded-full theme-transition animate-float-3"
          style={{
            background: 'radial-gradient(circle, var(--theme-tertiary) 0%, transparent 70%)',
            filter: 'blur(65px)',
            willChange: 'transform',
          }}
        />
      </div>

      {/* ── Layer 4: Theme Specific Overlays (Coordinates and HUD elements) ── */}
      {renderThemePattern()}

      {/* ── Layer 5: Subtle Vignette Overlay ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 85% 80% at 50% 40%, transparent 25%, rgba(0,0,0,0.65) 100%)',
        }}
      />
    </div>
  );
};

export default SpaceBackground;
