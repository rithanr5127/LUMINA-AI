import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Star {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  speed: number;
  phase: number;
}

export const BackgroundShowcase: React.FC = () => {
  const starsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Mouse coordinates using Framer Motion springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 100, damping: 25, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Parallax transforms for different aurora blobs based on mouse offset from center
  const width = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const height = typeof window !== 'undefined' ? window.innerHeight : 1080;

  const aurora1X = useTransform(smoothMouseX, (x) => (x - width / 2) * 0.045);
  const aurora1Y = useTransform(smoothMouseY, (y) => (y - height / 2) * 0.045);

  const aurora2X = useTransform(smoothMouseX, (x) => (x - width / 2) * -0.035);
  const aurora2Y = useTransform(smoothMouseY, (y) => (y - height / 2) * -0.035);

  const aurora3X = useTransform(smoothMouseX, (x) => (x - width / 2) * 0.025);
  const aurora3Y = useTransform(smoothMouseY, (y) => (y - height / 2) * 0.055);

  // Canvas Starfield with Magnetic Attraction and Twinkling
  useEffect(() => {
    const canvas = starsCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let starsList: Star[] = [];

    const initCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Generate 55 star particles
      starsList = Array.from({ length: 55 }).map(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          size: Math.random() * 1.8 + 0.6,
          speed: Math.random() * 0.03 + 0.008,
          phase: Math.random() * Math.PI * 2
        };
      });
    };

    initCanvas();
    window.addEventListener('resize', initCanvas);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = smoothMouseX.get();
      const my = smoothMouseY.get();

      starsList.forEach((star) => {
        // Twinkling effect via sinusoidal phase shift
        star.phase += star.speed;
        const brightness = Math.sin(star.phase) * 0.38 + 0.62;

        // Distance check from cursor
        const dx = mx - star.baseX;
        const dy = my - star.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let targetX = star.baseX;
        let targetY = star.baseY;

        // Apply a gentle magnetic attraction to the stars if mouse is nearby
        const attractionRadius = 220;
        if (dist < attractionRadius && dist > 2) {
          const factor = (attractionRadius - dist) / attractionRadius; // 1 at center, 0 at edge
          // Pull star 30px towards the cursor
          targetX = star.baseX + (dx / dist) * factor * 28;
          targetY = star.baseY + (dy / dist) * factor * 28;
        }

        // Interpolate current position to target for smooth spring easing
        star.x += (targetX - star.x) * 0.07;
        star.y += (targetY - star.y) * 0.07;

        // Draw star dot
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.72})`;
        ctx.fill();

        // Subtle glow around larger stars
        if (star.size > 1.4) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.12})`;
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', initCanvas);
      cancelAnimationFrame(animId);
    };
  }, [smoothMouseX, smoothMouseY]);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0 bg-[#050816]">
      {/* Layer 1: Mesh Gradient Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-[#050816] to-[#010208] z-0" />
      
      {/* Floating Aurora Blobs (Shifted by mouse movements) */}
      <motion.div
        style={{ x: aurora1X, y: aurora1Y }}
        className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
      >
        <motion.div
          animate={{
            x: [0, 50, -25, 0],
            y: [0, -40, 30, 0],
            scale: [1, 1.12, 0.92, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full h-full bg-indigo-600/10 blur-[130px] rounded-full"
        />
      </motion.div>

      <motion.div
        style={{ x: aurora2X, y: aurora2Y }}
        className="absolute -bottom-40 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
      >
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 50, -30, 0],
            scale: [1, 0.92, 1.08, 1]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full h-full bg-purple-650/9 blur-[140px] rounded-full"
        />
      </motion.div>

      <motion.div
        style={{ x: aurora3X, y: aurora3Y }}
        className="absolute top-1/3 left-10 w-[400px] h-[400px] rounded-full pointer-events-none z-0"
      >
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 30, 50, 0],
            scale: [1, 1.08, 0.94, 1]
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-full h-full bg-cyan-500/5 blur-[100px] rounded-full"
        />
      </motion.div>

      {/* Layer 2: Magnetic Star Field Canvas */}
      <canvas ref={starsCanvasRef} className="absolute inset-0 z-1 pointer-events-none" />

      {/* Layer 3: Grid overlay with light breathing */}
      <motion.div 
        animate={{ opacity: [0.22, 0.32, 0.22] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 grid-bg z-2 opacity-[0.28]" 
      />

      {/* Layer 4: Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise z-3 opacity-[0.015]" />

      {/* Layer 5: Interactive Cursor Spotlight with Edge Fading */}
      <motion.div
        className="absolute inset-0 z-4 pointer-events-none"
        ref={(el) => {
          if (!el) return;
          const update = () => {
            const sx = smoothMouseX.get();
            const sy = smoothMouseY.get();
            
            // Calculate edge fade ratio to prevent harsh cutoffs
            const w = window.innerWidth;
            const h = window.innerHeight;
            const edgeX = Math.min(sx, w - sx);
            const edgeY = Math.min(sy, h - sy);
            const edgeFade = Math.min(1, edgeX / 120) * Math.min(1, edgeY / 120);
            
            const opacity = 0.07 * edgeFade;
            const cyanOpacity = 0.03 * edgeFade;

            el.style.background = `radial-gradient(650px circle at ${sx}px ${sy}px, rgba(129, 140, 248, ${opacity}) 0%, rgba(34, 213, 238, ${cyanOpacity}) 35%, transparent 80%)`;
            requestAnimationFrame(update);
          };
          requestAnimationFrame(update);
        }}
      />
    </div>
  );
};
