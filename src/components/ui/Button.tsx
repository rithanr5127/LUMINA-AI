import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'glass' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}) => {
  const baseStyle = "relative overflow-hidden inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:opacity-50 disabled:pointer-events-none select-none active:scale-[0.97]";
  
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-xs tracking-wider gap-2",
    lg: "px-6 py-3.5 text-sm tracking-wider gap-2.5"
  };

  const variantStyles = {
    primary: "bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 border border-indigo-400/25",
    secondary: "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-lg shadow-purple-600/20 hover:shadow-purple-500/30 border border-purple-400/25",
    accent: "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white shadow-lg shadow-emerald-600/15 hover:shadow-emerald-500/25 border border-emerald-400/20",
    glass: "bg-white/[0.03] hover:bg-white/[0.08] text-slate-200 border border-white/[0.05] hover:border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.37)] backdrop-blur-md",
    danger: "bg-gradient-to-r from-red-650 to-red-500 hover:from-red-550 hover:to-red-400 text-white border border-red-500/25 shadow-lg shadow-red-650/15",
    ghost: "bg-transparent text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
  };

  // Magnetic hover pull coordinates and glow states
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Pull the button coordinates 22% towards the cursor
    setMagneticPos({ x: x * 0.22, y: y * 0.22 });
    setGlowPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setMagneticPos({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const glowColors = {
    primary: "rgba(129, 140, 248, 0.35)", // Indigo
    secondary: "rgba(192, 132, 252, 0.35)", // Purple
    accent: "rgba(52, 211, 153, 0.35)", // Emerald
    glass: "rgba(34, 213, 238, 0.22)", // Cyan
    danger: "rgba(248, 113, 113, 0.3)", // Red
    ghost: "rgba(129, 140, 248, 0.22)" // Indigo ghost
  };

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      animate={{ 
        x: magneticPos.x, 
        y: magneticPos.y - (isHovered ? 3.5 : 0) 
      }}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 220, damping: 14 }}
      className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={isLoading}
      data-cursor="button"
      {...(props as any)}
    >
      {/* Dynamic mouse-following radial glow */}
      <motion.span
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(120px circle at var(--glow-x, 0px) var(--glow-y, 0px), ${glowColors[variant]}, transparent 80%)`,
          '--glow-x': `${glowPos.x}px`,
          '--glow-y': `${glowPos.y}px`
        } as any}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Reflective top gloss highlight strip */}
      {(variant === 'primary' || variant === 'secondary') && (
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none z-10" />
      )}
      
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current relative z-10" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!isLoading && leftIcon && <span className="text-current flex items-center shrink-0 relative z-10">{leftIcon}</span>}
      <span className="truncate relative z-10">{children}</span>
      {!isLoading && rightIcon && <span className="text-current flex items-center shrink-0 relative z-10">{rightIcon}</span>}
    </motion.button>
  );
};
