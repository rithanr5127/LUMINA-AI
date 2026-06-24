import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = false,
  hoverEffect = true,
  onClick,
  ...props
}) => {
  // Base styling featuring thick backdrop blur, rounded-3xl (24px) corners, and double highlight edges
  const baseStyle = "relative overflow-hidden rounded-[24px] border p-6 backdrop-blur-[32px] transition-all duration-300";
  const layoutStyle = "bg-[#070c1b]/35 border-white/[0.04] shadow-[0_16px_48px_-16px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.03)] hover:border-cyan-500/25 hover:shadow-[0_20px_50px_rgba(34,213,238,0.05),0_16px_48px_-16px_rgba(0,0,0,0.7)]";
  const clickableStyle = onClick ? "cursor-pointer" : "";

  // Dynamic 3D tilt tracking using Framer Motion springs
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Set normalized mouse pos
    x.set(mouseX / width);
    y.set(mouseY / height);

    // Write cursor glow coordinates for css gradient mask
    e.currentTarget.style.setProperty('--mouse-x', `${mouseX}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={hoverEffect ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      whileHover={onClick ? { scale: 1.005 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      className={`group glass-card ${baseStyle} ${layoutStyle} ${clickableStyle} ${className}`}
      data-cursor="card"
      {...(props as any)}
    >
      {/* Visual top highlight reflection line */}
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent pointer-events-none z-10" />
      
      {/* Dynamic glow tracking layer */}
      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(350px_circle_at_var(--mouse-x,0px)_var(--mouse-y,0px),rgba(34,213,238,0.08)_0%,rgba(99,102,241,0.03)_50%,transparent_80%)] z-0" />

      {/* Decorative background glow node */}
      {glow && (
        <div className="absolute -right-24 -top-24 w-48 h-48 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none z-0" />
      )}
      
      {/* Content wrapper with z-index to stay above background glows */}
      <div className="relative z-10 w-full h-full" style={hoverEffect ? { transform: "translateZ(10px)" } : undefined}>
        {children}
      </div>
    </motion.div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`mb-4.5 flex items-center justify-between gap-3 ${className}`}>{children}</div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h3 className={`text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 flex items-center gap-2 ${className}`}>{children}</h3>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`text-xs text-slate-350 dark:text-slate-350 leading-relaxed ${className}`}>{children}</div>
);
