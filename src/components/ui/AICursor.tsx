import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MorphTarget {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

export const AICursor: React.FC = () => {
  // Cursor type controls the visual representation
  const [cursorType, setCursorType] = useState<'default' | 'button' | 'link' | 'text' | 'card'>('default');
  const [isActive, setIsActive] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [morphTarget, setMorphTarget] = useState<MorphTarget | null>(null);
  
  // Accessibility check: touch devices & reduced motion
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lowPerformanceFallback, setLowPerformanceFallback] = useState(false);

  // References
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  
  // Mouse coordinates (immediate target)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the inner orb (very fast, slight lag)
  const springFast = { stiffness: 800, damping: 35, mass: 0.2 };
  const dotX = useSpring(mouseX, springFast);
  const dotY = useSpring(mouseY, springFast);

  // Smooth springs for the outer ring (slower, beautiful spring physics)
  const springSlow = { stiffness: 220, damping: 24, mass: 0.6 };
  const ringX = useSpring(useMotionValue(0), springSlow);
  const ringY = useSpring(useMotionValue(0), springSlow);
  const ringWidth = useSpring(useMotionValue(28), springSlow);
  const ringHeight = useSpring(useMotionValue(28), springSlow);
  const ringRadius = useSpring(useMotionValue(999), springSlow);

  // Physics tracker for mouse speed & trails
  const lastMousePos = useRef({ x: 0, y: 0, time: 0 });
  const mouseSpeed = useRef(0);
  const particles = useRef<Particle[]>([]);
  const ripples = useRef<Ripple[]>([]);

  // Performance monitoring variables
  const fpsHistory = useRef<number[]>([]);
  const frameCount = useRef(0);
  const lastFpsCheck = useRef(0);

  useEffect(() => {
    // 1. Accessibility & device capability checks
    const checkCapabilities = () => {
      const touch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsTouchDevice(touch);
      setPrefersReducedMotion(motionQuery);
    };

    checkCapabilities();
    window.addEventListener('resize', checkCapabilities);

    // Initial positioning
    const handleInitialMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX - 14);
      ringY.set(e.clientY - 14);
      setIsActive(true);
      window.removeEventListener('mousemove', handleInitialMove);
    };
    window.addEventListener('mousemove', handleInitialMove);

    return () => {
      window.removeEventListener('resize', checkCapabilities);
      window.removeEventListener('mousemove', handleInitialMove);
    };
  }, [mouseX, mouseY, ringX, ringY]);

  // Main interaction listeners (mouse movement, clicks, hovers via event delegation)
  useEffect(() => {
    if (isTouchDevice || lowPerformanceFallback) return;

    // Toggle document class to hide default cursor
    document.documentElement.classList.add('custom-cursor-active');

    // Handle cursor movement tracking
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseX.set(x);
      mouseY.set(y);
      setIsActive(true);

      // Speed calculation for light streaks and trails
      const now = performance.now();
      const dt = now - lastMousePos.current.time;
      if (dt > 0) {
        const dx = x - lastMousePos.current.x;
        const dy = y - lastMousePos.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        mouseSpeed.current = distance / dt; // pixels per ms
        
        // Spawn trailing particles when moving
        if (distance > 2 && !prefersReducedMotion) {
          const spawnCount = Math.min(Math.floor(distance / 5) + 1, 4);
          for (let i = 0; i < spawnCount; i++) {
            // Interpolate coordinates for smooth spawn spacing
            const ratio = i / spawnCount;
            const px = lastMousePos.current.x + dx * ratio;
            const py = lastMousePos.current.y + dy * ratio;
            
            // Random particle parameters
            const isHighSpeed = mouseSpeed.current > 1.2;
            const color = isHighSpeed
              ? (Math.random() > 0.5 ? 'rgba(34, 213, 238, ' : 'rgba(192, 132, 252, ') // cyan / purple
              : 'rgba(129, 140, 248, '; // indigo
            
            particles.current.push({
              x: px,
              y: py,
              vx: (Math.random() - 0.5) * 0.6 - (dx * 0.05), // slightly move counter to drag direction
              vy: (Math.random() - 0.5) * 0.6 - (dy * 0.05),
              size: Math.random() * (isHighSpeed ? 3.5 : 2) + 1,
              color,
              alpha: Math.random() * 0.4 + 0.3,
              decay: Math.random() * 0.015 + 0.015
            });
          }
        }
      }
      
      lastMousePos.current = { x, y, time: now };
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      const x = e.clientX;
      const y = e.clientY;

      if (!prefersReducedMotion) {
        // Spawn click particle burst
        const particleCount = Math.floor(Math.random() * 12) + 18;
        for (let i = 0; i < particleCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 3 + 1.5;
          particles.current.push({
            x,
            y,
            vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 0.5,
            vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 0.5,
            size: Math.random() * 3 + 2.5,
            color: Math.random() > 0.5 ? 'rgba(34, 213, 238, ' : 'rgba(192, 132, 252, ', // cyan / purple
            alpha: 1.0,
            decay: Math.random() * 0.02 + 0.015
          });
        }

        // Add expanding ripple rings
        ripples.current.push({
          x,
          y,
          radius: 2,
          maxRadius: 48,
          alpha: 0.85,
          color: 'rgba(129, 140, 248, ' // indigo base glow
        });
        
        ripples.current.push({
          x,
          y,
          radius: 0,
          maxRadius: 36,
          alpha: 0.65,
          color: 'rgba(34, 213, 238, ' // cyan secondary
        });
      }
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeaveWindow = () => {
      setIsActive(false);
    };

    const handleMouseEnterWindow = () => {
      setIsActive(true);
    };

    // Global Event Delegation for Interactive Hovers
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find closest interactive element
      const interactiveEl = target.closest('button, a, input, textarea, select, [contenteditable], [data-cursor], .glass-card');
      
      if (!interactiveEl) {
        setCursorType('default');
        setMorphTarget(null);
        return;
      }

      // Check explicit data cursor first
      const explicitCursor = interactiveEl.getAttribute('data-cursor');
      const tagName = interactiveEl.tagName.toLowerCase();
      const isCard = interactiveEl.classList.contains('glass-card') || explicitCursor === 'card';

      if (explicitCursor === 'button' || tagName === 'button' || interactiveEl.closest('button') || interactiveEl.getAttribute('role') === 'button') {
        setCursorType('button');
        const rect = interactiveEl.getBoundingClientRect();
        const style = window.getComputedStyle(interactiveEl);
        setMorphTarget({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: style.borderRadius || '12px'
        });
      } else if (explicitCursor === 'link' || tagName === 'a' || interactiveEl.closest('a') || interactiveEl.getAttribute('role') === 'link') {
        setCursorType('link');
        const rect = interactiveEl.getBoundingClientRect();
        setMorphTarget({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: '4px'
        });
      } else if (explicitCursor === 'text' || ['input', 'textarea'].includes(tagName) || interactiveEl.getAttribute('contenteditable') === 'true') {
        setCursorType('text');
        setMorphTarget(null);
      } else if (isCard) {
        setCursorType('card');
        setMorphTarget(null);
      } else {
        setCursorType('default');
        setMorphTarget(null);
      }
    };

    // Listeners binding
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [isTouchDevice, prefersReducedMotion, lowPerformanceFallback]);

  // Framer Motion spring updates for morphing calculations
  useEffect(() => {
    if (isTouchDevice || lowPerformanceFallback) return;

    if (morphTarget && (cursorType === 'button' || cursorType === 'link')) {
      const padding = cursorType === 'button' ? 5 : 4;
      ringX.set(morphTarget.x - padding);
      ringY.set(morphTarget.y - padding);
      ringWidth.set(morphTarget.width + padding * 2);
      ringHeight.set(morphTarget.height + padding * 2);
      
      const parsedRadius = parseInt(morphTarget.borderRadius, 10);
      ringRadius.set(isNaN(parsedRadius) ? 12 : parsedRadius + padding);
    } else {
      // Default / text / card cursor dimensions
      const size = cursorType === 'card' ? 54 : cursorType === 'text' ? 18 : 28;
      
      const updateDefaultPos = () => {
        ringX.set(mouseX.get() - size / 2);
        ringY.set(mouseY.get() - size / 2);
        ringWidth.set(size);
        ringHeight.set(size);
        ringRadius.set(cursorType === 'text' ? 2 : 999);
      };
      
      updateDefaultPos();
      const unsubscribeX = mouseX.on('change', updateDefaultPos);
      const unsubscribeY = mouseY.on('change', updateDefaultPos);
      return () => {
        unsubscribeX();
        unsubscribeY();
      };
    }
  }, [morphTarget, cursorType, mouseX, mouseY, ringX, ringY, ringWidth, ringHeight, ringRadius, isTouchDevice, lowPerformanceFallback]);

  // Particle Canvas animation loop and FPS counter
  useEffect(() => {
    if (isTouchDevice || lowPerformanceFallback || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    lastFpsCheck.current = performance.now();

    const render = (time: number) => {
      // FPS measurement
      frameCount.current++;
      const elapsed = time - lastFpsCheck.current;
      if (elapsed >= 1000) {
        const fps = (frameCount.current * 1000) / elapsed;
        fpsHistory.current.push(fps);
        if (fpsHistory.current.length > 5) fpsHistory.current.shift();
        
        // Performance safety fallback: If average FPS is below 40 across 4 checks, fallback
        if (fpsHistory.current.length >= 4) {
          const avgFps = fpsHistory.current.reduce((a, b) => a + b, 0) / fpsHistory.current.length;
          if (avgFps < 40) {
            console.warn('Lumina AI Custom Cursor fell back to native pointer due to performance drop:', avgFps.toFixed(1), 'FPS');
            setLowPerformanceFallback(true);
            document.documentElement.classList.remove('custom-cursor-active');
            return;
          }
        }
        
        frameCount.current = 0;
        lastFpsCheck.current = time;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw trails and fast speed light streaks
      if (particles.current.length > 0) {
        particles.current.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;
          
          // Apply friction drag
          p.vx *= 0.96;
          p.vy *= 0.96;

          if (p.alpha <= 0) {
            particles.current.splice(idx, 1);
            return;
          }

          // Subtle attraction of nearby particles to raw mouse position
          const dx = mouseX.get() - p.x;
          const dy = mouseY.get() - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 5) {
            const force = (120 - dist) * 0.0003;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }

          // Render particle glow circle
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
          grad.addColorStop(0, p.color + p.alpha + ')');
          grad.addColorStop(1, p.color + '0)');

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        });
      }

      // Draw mouse clicks ripples
      if (ripples.current.length > 0) {
        ripples.current.forEach((r, idx) => {
          r.radius += (r.maxRadius - r.radius) * 0.12;
          r.alpha -= 0.038;

          if (r.alpha <= 0 || r.radius >= r.maxRadius - 0.5) {
            ripples.current.splice(idx, 1);
            return;
          }

          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = r.color + r.alpha + ')';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          // Light burst glow
          const glowGrad = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.radius);
          glowGrad.addColorStop(0, r.color + (r.alpha * 0.15) + ')');
          glowGrad.addColorStop(1, r.color + '0)');
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.fillStyle = glowGrad;
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
    };
  }, [isTouchDevice, lowPerformanceFallback, prefersReducedMotion, mouseX]);

  // Clean exit if touch device or low performance triggered
  if (isTouchDevice || lowPerformanceFallback) {
    return null;
  }

  // Ring styling and layout mapping
  const ringVariants = {
    default: {
      borderColor: 'rgba(129, 140, 248, 0.45)', // Indigo glow
      boxShadow: '0 0 15px rgba(129, 140, 248, 0.2), inset 0 0 8px rgba(129, 140, 248, 0.1)',
      backgroundColor: 'rgba(17, 24, 39, 0.15)',
      backdropFilter: 'blur(3px)',
    },
    button: {
      borderColor: 'rgba(34, 213, 238, 0.75)', // Cyan highlight border
      boxShadow: '0 0 25px rgba(34, 213, 238, 0.35), inset 0 0 10px rgba(34, 213, 238, 0.05)',
      backgroundColor: 'rgba(34, 213, 238, 0.02)',
      backdropFilter: 'blur(0px)',
    },
    link: {
      borderColor: 'rgba(192, 132, 252, 0.65)', // Purple border
      boxShadow: '0 0 20px rgba(192, 132, 252, 0.25)',
      backgroundColor: 'rgba(192, 132, 252, 0.04)',
      backdropFilter: 'blur(0px)',
    },
    text: {
      borderColor: 'rgba(34, 213, 238, 0.9)', // Thin blue indicator
      boxShadow: '0 0 8px rgba(34, 213, 238, 0.4)',
      backgroundColor: 'rgba(34, 213, 238, 0.9)',
      backdropFilter: 'blur(0px)',
    },
    card: {
      borderColor: 'rgba(129, 140, 248, 0.15)', // Broad fuzzy ring
      boxShadow: '0 0 35px rgba(129, 140, 248, 0.12)',
      backgroundColor: 'rgba(255, 255, 255, 0.0)',
      backdropFilter: 'blur(0px)',
    }
  };

  const currentVariant = ringVariants[cursorType];

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none select-none z-[9999] transition-opacity duration-300 ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* High-Performance Canvas for Particle Trails and Click Effects */}
      {!prefersReducedMotion && <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />}

      {/* Trailing Ring */}
      <motion.div
        className="fixed pointer-events-none z-20 border flex items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
          width: ringWidth,
          height: ringHeight,
          borderRadius: ringRadius,
          borderColor: currentVariant.borderColor,
          boxShadow: currentVariant.boxShadow,
          backgroundColor: currentVariant.backgroundColor,
          backdropFilter: currentVariant.backdropFilter,
        }}
        animate={{
          scale: isClicking ? 0.91 : cursorType === 'button' ? 1.0 : 1.05,
          rotate: cursorType === 'link' ? [0, 360] : 0
        }}
        transition={
          cursorType === 'link'
            ? { rotate: { repeat: Infinity, duration: 4, ease: "linear" }, scale: { duration: 0.15 } }
            : { scale: { duration: 0.15 } }
        }
      >
        {/* Dash lines rotation visual for link state */}
        {cursorType === 'link' && (
          <div className="absolute inset-0 rounded-full border border-dashed border-purple-400/20 scale-[1.12] animate-[spin_10s_linear_infinite]" />
        )}
      </motion.div>

      {/* Primary Inner Orb (Center Dot) */}
      <motion.div
        ref={cursorDotRef}
        className="fixed w-2 h-2 rounded-full pointer-events-none z-30"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'linear-gradient(135deg, #22d3ee, #818cf8, #c084fc)', // Gradient neon
          boxShadow: '0 0 10px rgba(34, 213, 238, 0.7), 0 0 20px rgba(129, 140, 248, 0.5)',
        }}
        animate={{
          scale: isClicking ? 0.6 : cursorType === 'button' ? 0.25 : cursorType === 'text' ? 0.0 : cursorType === 'card' ? 1.4 : 1.0,
          opacity: cursorType === 'text' || cursorType === 'button' ? 0 : 1
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {/* Soft pulse animation while idle */}
        {cursorType === 'default' && (
          <span className="absolute -inset-2 rounded-full bg-indigo-500/20 animate-ping opacity-60 pointer-events-none" />
        )}
      </motion.div>
    </div>
  );
};
