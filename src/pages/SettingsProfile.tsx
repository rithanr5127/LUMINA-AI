import React from 'react';
import { Settings, User, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

export const SettingsProfile: React.FC = () => {
  const {
    theme,
    setTheme,
    userProgress,
    setUserProgress,
    aiPersonality,
    setAiPersonality,
    highContrast,
    setHighContrast,
    fontSize,
    setFontSize
  } = useApp();

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-emerald-500/25 text-emerald-450 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
    toast.innerText = "Profile settings saved successfully!";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 18 } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left p-6 max-h-screen overflow-y-auto pb-16"
    >
      
      {/* Profile Column - Col-Span-5 */}
      <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6">
        {/* Profile Card */}
        <Card glow className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <User className="text-indigo-400" size={15} />
              <span>Personal Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileSave} className="space-y-5">
              <div className="flex flex-col items-center mb-6 select-none">
                <img
                  src={userProgress.avatar}
                  alt="Avatar"
                  className="w-18 h-18 rounded-full border border-indigo-500/25 shadow-lg object-cover ring-4 ring-indigo-550/5"
                />
                <span className="text-[10px] text-indigo-400 font-bold mt-3.5 uppercase tracking-widest cursor-pointer hover:text-indigo-300 transition-colors">
                  Change Photo
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Full Name</label>
                <input
                  type="text"
                  value={userProgress.name}
                  onChange={(e) => setUserProgress(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-slate-900/35 border border-slate-900/80 focus:border-indigo-500/30 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-550 focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Daily Study Goal (Minutes)</label>
                <input
                  type="number"
                  value={userProgress.studyGoalMinutes}
                  onChange={(e) => setUserProgress(prev => ({ ...prev, studyGoalMinutes: Number(e.target.value) }))}
                  className="w-full bg-slate-900/35 border border-slate-900/80 focus:border-indigo-500/30 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-550 focus:outline-none transition-all duration-300"
                />
              </div>

              <Button type="submit" variant="primary" className="w-full mt-2.5 py-3">
                Save Profile Details
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Options Column - Col-Span-7 */}
      <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
        {/* App Configuration Settings */}
        <Card className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <Sliders className="text-indigo-400" size={15} />
              <span>Theme & Interface Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-left">
            
            {/* Theme Toggle */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">System Theme</span>
              <div className="grid grid-cols-3 gap-2 select-none">
                {(['light', 'dark', 'auto'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`py-2.5 rounded-xl text-[10px] font-bold border transition-all duration-300 cursor-pointer ${
                      theme === t
                        ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                        : 'border-slate-900/60 text-slate-500 hover:bg-slate-900/40 hover:text-slate-350'
                    }`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size Toggle */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Text Sizing</span>
              <div className="grid grid-cols-4 gap-2 select-none">
                {(['sm', 'base', 'lg', 'xl'] as const).map(fs => (
                  <button
                    key={fs}
                    onClick={() => setFontSize(fs)}
                    className={`py-2 rounded-xl text-[10px] font-bold border transition-all duration-300 cursor-pointer ${
                      fontSize === fs
                        ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                        : 'border-slate-900/60 text-slate-500 hover:bg-slate-900/40 hover:text-slate-350'
                    }`}
                  >
                    {fs.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Accessibility Contrast Checkbox */}
            <div className="flex items-center justify-between border-t border-slate-900/60 pt-4.5">
              <div className="space-y-0.5 text-left">
                <span className="text-xs font-bold text-slate-200">High Contrast Mode</span>
                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">Boost foreground colors for better screen readability.</p>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="h-4.5 w-4.5 rounded border-slate-800 bg-slate-950 text-indigo-500 focus:ring-indigo-500/20 cursor-pointer"
              />
            </div>

          </CardContent>
        </Card>

        {/* AI Assistant Configuration */}
        <Card glow className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <Settings className="text-indigo-400" size={15} />
              <span>AI Personality Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-left">
            
            {/* Tutor Personality Selector */}
            <div className="space-y-2.5">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">AI Personality Mode</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 select-none">
                {(['Socratic', 'Enthusiastic', 'Scientific', 'Pragmatic'] as const).map(p => (
                  <button
                    key={p}
                    onClick={() => setAiPersonality(p)}
                    className={`py-2 rounded-xl text-[9px] font-bold border transition-all duration-300 cursor-pointer ${
                      aiPersonality === p
                        ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                        : 'border-slate-900/60 text-slate-550 hover:bg-slate-900/40 hover:text-slate-350'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Socratic description */}
            <div className="p-3.5 bg-indigo-500/5 rounded-xl border border-indigo-500/10 text-[10px] text-indigo-400 font-semibold leading-relaxed shadow-inner">
              {aiPersonality === 'Socratic' ? "Socratic Mode helps you think: it guides you with questions rather than giving immediate answers." :
               aiPersonality === 'Enthusiastic' ? "Enthusiastic Mode offers celebratory feedback and maximum encouragement." :
               aiPersonality === 'Scientific' ? "Scientific Mode focuses on rigorous proofs, LaTeX formulas, and deep logic mappings." :
               "Pragmatic Mode yields code blocks, quick definitions, and optimized summaries."}
            </div>

          </CardContent>
        </Card>
      </motion.div>

    </motion.div>
  );
};
