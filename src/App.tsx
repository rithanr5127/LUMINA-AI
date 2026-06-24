import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Network,
  Zap,
  Award,
  BarChart3,
  Settings,
  BookOpen,
  Search,
  Command
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { AIChat } from './pages/AIChat';
import { PDFLearning } from './pages/PDFLearning';
import { NotesWorkspace } from './pages/NotesWorkspace';
import { KnowledgeGraph } from './pages/KnowledgeGraph';
import { RevisionPlanner } from './pages/RevisionPlanner';
import { PracticeCenter } from './pages/PracticeCenter';
import { Analytics } from './pages/Analytics';
import { GamificationHub } from './pages/GamificationHub';
import { SettingsProfile } from './pages/SettingsProfile';
import { ScreenType } from './types';
import { BackgroundShowcase } from './components/BackgroundShowcase';
import { AICursor } from './components/ui/AICursor';

const AppContent: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useApp();
  const [showPalette, setShowPalette] = useState(false);
  const [paletteSearch, setPaletteSearch] = useState('');

  // Listen for Ctrl + K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(prev => !prev);
      }
      if (e.key === 'Escape') {
        setShowPalette(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commandItems = [
    { label: "Go to Dashboard", screen: "dashboard" as ScreenType, icon: <LayoutDashboard size={14} /> },
    { label: "Ask AI Tutor Assistant", screen: "chat" as ScreenType, icon: <MessageSquare size={14} /> },
    { label: "Open Notes Desk Workspace", screen: "notes" as ScreenType, icon: <FileText size={14} /> },
    { label: "Open PDF Textbooks Library", screen: "pdf" as ScreenType, icon: <BookOpen size={14} /> },
    { label: "Explore Obsidian Mind Map", screen: "graph" as ScreenType, icon: <Network size={14} /> },
    { label: "Review Flashcards Deck", screen: "revision" as ScreenType, icon: <Zap size={14} /> },
    { label: "Start Practice Test MCQ", screen: "practice" as ScreenType, icon: <Award size={14} /> },
    { label: "View Analytics Statistics", screen: "analytics" as ScreenType, icon: <BarChart3 size={14} /> },
    { label: "View Achievements Hub", screen: "achievements" as ScreenType, icon: <Award size={14} /> },
    { label: "System settings", screen: "settings" as ScreenType, icon: <Settings size={14} /> }
  ];

  const filteredCommands = commandItems.filter(item =>
    item.label.toLowerCase().includes(paletteSearch.toLowerCase())
  );

  const executeCommand = (screen: ScreenType) => {
    setCurrentScreen(screen);
    setShowPalette(false);
    setPaletteSearch('');
  };

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-[#050816] text-slate-100 font-sans transition-colors duration-300 relative select-none">
      {/* Immersive glassmorphism and animated depth background layers */}
      <BackgroundShowcase />

      {/* Premium AI custom cursor experience */}
      <AICursor />

      <div className="relative z-10 w-full min-h-screen">
        {currentScreen === 'landing' ? (
          <LandingPage />
        ) : currentScreen === 'auth' ? (
          <AuthPage />
        ) : (
          <div className="flex h-screen w-screen overflow-hidden">
            {/* Collapsible Arc-like Sidebar */}
            <Sidebar />

            {/* Primary Page Canvas */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen}
                  initial={{ opacity: 0, y: 10, scale: 0.995 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.995 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 h-full w-full overflow-hidden"
                >
                  {renderScreen()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        )}
      </div>

      {/* Global Command Palette Overlay Modal */}
      <AnimatePresence>
        {showPalette && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop filter blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPalette(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
            />
            
            {/* Command dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg bg-[#070b15]/90 border border-slate-900 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col justify-start max-h-[420px] backdrop-blur-xl"
            >
              {/* Search box input header */}
              <div className="flex items-center gap-3 px-4.5 py-3.5 border-b border-slate-900">
                <Search className="text-slate-500 shrink-0" size={16} />
                <input
                  type="text"
                  value={paletteSearch}
                  onChange={(e) => setPaletteSearch(e.target.value)}
                  placeholder="Type a command or screen to navigate..."
                  className="w-full bg-transparent border-none text-slate-200 text-xs focus:outline-none placeholder-slate-600 font-semibold"
                />
                <span className="text-[8px] font-black uppercase text-slate-500 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded flex items-center gap-1">
                  <Command size={9} />
                  <span>K</span>
                </span>
              </div>

              {/* Commands scroll grid */}
              <div className="overflow-y-auto p-2 space-y-1">
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd) => (
                    <button
                      key={cmd.screen}
                      onClick={() => executeCommand(cmd.screen)}
                      className="w-full flex items-center gap-3.5 p-3 text-xs font-semibold text-slate-400 hover:text-slate-100 hover:bg-slate-900/50 rounded-xl transition-colors cursor-pointer text-left"
                    >
                      <span className="text-slate-555">{cmd.icon}</span>
                      <span>{cmd.label}</span>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-6 text-xs text-slate-650 font-bold">
                    No matching commands found.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

  function renderScreen() {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <AIChat />;
      case 'pdf':
        return <PDFLearning />;
      case 'notes':
        return <NotesWorkspace />;
      case 'graph':
        return <KnowledgeGraph />;
      case 'revision':
        return <RevisionPlanner />;
      case 'practice':
        return <PracticeCenter />;
      case 'analytics':
        return <Analytics />;
      case 'achievements':
        return <GamificationHub />;
      case 'settings':
      case 'profile':
        return <SettingsProfile />;
      default:
        return <Dashboard />;
    }
  }
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
