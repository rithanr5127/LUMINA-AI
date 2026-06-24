import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Network,
  Zap,
  Flame,
  Award,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenType } from '../types';

export const Sidebar: React.FC = () => {
  const { currentScreen, setCurrentScreen, setIsAuthenticated, userProgress } = useApp();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard' as ScreenType, label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { id: 'chat' as ScreenType, label: 'AI Tutor', icon: <MessageSquare size={16} />, badge: 'AI' },
    { id: 'notes' as ScreenType, label: 'Notes Desk', icon: <FileText size={16} /> },
    { id: 'pdf' as ScreenType, label: 'PDF Library', icon: <BookOpen size={16} /> },
    { id: 'graph' as ScreenType, label: 'Mind Map Graph', icon: <Network size={16} /> },
    { id: 'revision' as ScreenType, label: 'Revision Deck', icon: <Zap size={16} /> },
    { id: 'practice' as ScreenType, label: 'Practice Hub', icon: <Award size={16} /> },
    { id: 'analytics' as ScreenType, label: 'Analytics', icon: <BarChart3 size={16} /> },
    { id: 'achievements' as ScreenType, label: 'Achievements', icon: <Award size={16} /> },
    { id: 'settings' as ScreenType, label: 'Settings', icon: <Settings size={16} /> },
  ];

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('landing');
  };

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 76 : 240 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="h-screen sticky top-0 shrink-0 bg-slate-950/25 border-r border-white/[0.04] backdrop-blur-[32px] p-4 flex flex-col justify-between select-none z-30 relative shadow-[inset_-1px_0_0_rgba(255,255,255,0.02)]"
    >
      {/* Decorative vertical glow strip on right border */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-800 to-transparent pointer-events-none" />

      <div>
        {/* Logo and Collapse Toggle */}
        <div className="flex items-center justify-between mb-8 relative">
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-650/20">
                  <Sparkles className="text-white" size={15} />
                </div>
                <span className="font-extrabold text-sm tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  Lumina AI
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {isCollapsed && (
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-650/20 mx-auto">
              <Sparkles className="text-white" size={15} />
            </div>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-5.5 h-5.5 rounded-md hover:bg-slate-800 flex items-center justify-center text-slate-500 absolute -right-6.5 top-1 bg-[#070b15] border border-slate-900 shadow-md cursor-pointer hover:text-slate-350"
          >
            {isCollapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
          </button>
        </div>

        {/* User Summary Widget */}
        <div className={`mb-6 p-2 rounded-xl bg-slate-950/40 border border-slate-900/60 flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <img
            src={userProgress.avatar}
            alt="User Avatar"
            onClick={() => setCurrentScreen('profile')}
            className="w-9 h-9 rounded-full border border-indigo-500/30 shrink-0 cursor-pointer object-cover hover:scale-105 transition-transform"
          />
          {!isCollapsed && (
            <div className="text-left overflow-hidden flex-1">
              <div
                onClick={() => setCurrentScreen('profile')}
                className="text-xs font-bold text-slate-200 truncate cursor-pointer hover:underline"
              >
                {userProgress.name}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[8px] font-black px-1.5 py-0.5 bg-indigo-600/10 text-indigo-400 border border-indigo-500/10 rounded uppercase">
                  LVL {userProgress.level}
                </span>
                <span className="flex items-center text-[8px] font-bold text-amber-400 gap-0.5">
                  <Flame size={10} className="fill-current text-amber-500" />
                  {userProgress.streak}d streak
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`w-full flex items-center p-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 relative group cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/25 shadow-md shadow-indigo-600/[0.05]'
                    : 'text-slate-450 border border-transparent hover:bg-slate-900/40 hover:text-slate-200'
                } ${isCollapsed ? 'justify-center' : 'gap-3.5'}`}
              >
                {/* Visual left active line */}
                {isActive && (
                  <span className="absolute left-0 w-0.75 h-4 bg-indigo-400 rounded-r" />
                )}
                
                <span className={`${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-400 transition-colors'}`}>{item.icon}</span>
                {!isCollapsed && <span className="truncate">{item.label}</span>}
                {!isCollapsed && item.badge && (
                  <span className="ml-auto text-[8px] font-black px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 rounded">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Logout Item */}
      <div>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center p-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-red-400 hover:bg-red-950/10 border border-transparent cursor-pointer transition-all ${
            isCollapsed ? 'justify-center' : 'gap-3.5'
          }`}
        >
          <LogOut size={16} />
          {!isCollapsed && <span>Log Out</span>}
        </button>
      </div>
    </motion.aside>
  );
};
