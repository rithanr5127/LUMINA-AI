import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Award, Calendar, Zap, CheckCircle2, ChevronRight, Play, Star, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [hoverFeature, setHoverFeature] = useState<number | null>(null);

  const features = [
    {
      icon: <Brain className="text-indigo-400" size={22} />,
      title: "AI Subject Co-pilot",
      description: "Upload academic PDFs and solve problems with a real-time AI tutor that generates notes, formulas, and mock test papers based on context."
    },
    {
      icon: <Calendar className="text-purple-400" size={22} />,
      title: "Memory Half-life Recall",
      description: "Forgetting curve algorithm monitors retention values and schedules flashcards at optimal decay moments to ensure 100% test recall."
    },
    {
      icon: <Award className="text-emerald-400" size={22} />,
      title: "Streaks & Gamification",
      description: "Gain level-up experience points (XP), complete daily checklist priorities, maintain streak flames, and redeem sticker rewards in the profile store."
    },
    {
      icon: <Zap className="text-cyan-400" size={22} />,
      title: "Obsidian Concept Graphs",
      description: "Visualize subjects as connected network nodes. Watch modules expand dynamically as you finish syllabus checkpoints and solve exercises."
    }
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 selection:bg-indigo-500/30 relative overflow-x-hidden">
      {/* Floating glowing rings decoration at the background level */}
      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] pointer-events-none select-none z-0 opacity-40">
        <div className="absolute inset-0 rounded-full border border-indigo-500/10 animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-10 rounded-full border border-purple-500/5 animate-[spin_40s_linear_infinite_reverse]" />
        <div className="absolute inset-24 rounded-full border border-cyan-500/10 animate-[spin_20s_linear_infinite]" />
      </div>

      {/* Header / Navbar - Transparent glass floating capsule */}
      <header className="sticky top-4 mx-auto max-w-5xl z-50 bg-[#050816]/40 border border-white/[0.05] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] px-6 py-3.5 rounded-2xl flex items-center justify-between backdrop-blur-md select-none transition-all duration-300">
        <div className="flex items-center gap-2 cursor-pointer hover:scale-[1.02] transition-transform duration-300" data-cursor="link">
          <div className="w-8.5 h-8.5 rounded-xl bg-indigo-650 flex items-center justify-center shadow-lg shadow-indigo-650/20">
            <Sparkles className="text-white animate-pulse" size={15} />
          </div>
          <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Lumina AI</span>
        </div>
        <nav className="hidden md:flex gap-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <a href="#features" className="hover-gradient-underline hover:scale-105 active:scale-95 transition-all duration-300 inline-block">Features</a>
          <a href="#pricing" className="hover-gradient-underline hover:scale-105 active:scale-95 transition-all duration-300 inline-block">Pricing</a>
        </nav>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('auth')} className="text-slate-300 hover:text-white">
            Log In
          </Button>
          <Button variant="primary" size="sm" onClick={() => setCurrentScreen('auth')}>
            Start Free
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-left max-w-xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 text-[10px] font-bold uppercase tracking-wide shadow-sm">
            <Sparkles size={11} className="text-indigo-400" />
            <span>The Future of Learning is Generative</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95] text-white relative">
            Meet your ultimate{" "}
            <span className="relative inline-block bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent text-glow-indigo">
              AI Study Partner.
              <span className="absolute -inset-1 rounded-lg bg-indigo-500/20 blur-xl opacity-35 -z-10" />
            </span>
          </h1>

          <p className="text-sm md:text-base text-slate-400 leading-relaxed font-medium text-glow-hover cursor-text" data-cursor="text">
            Lumina synthesizes generative tutoring, interactive mind mapping, forgetting curves retention decay, and gamified streaks into a stunning, dark-first workspace.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Button
              variant="primary"
              size="lg"
              onClick={() => setCurrentScreen('auth')}
              rightIcon={<ChevronRight size={16} />}
              className="shadow-xl"
            >
              Get Started for Free
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => setCurrentScreen('auth')}
              leftIcon={<Play size={14} />}
            >
              Watch Video Demo
            </Button>
          </div>
        </motion.div>

        {/* Live Dashboard Preview Window using upgraded 3D-tilt Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-1 w-full max-w-xl relative"
        >
          <Card hoverEffect={true} glow={true} className="p-5.5 bg-slate-950/40 border-white/[0.04] backdrop-blur-[32px] rounded-3xl shadow-2xl relative overflow-hidden group select-none">
            {/* Visual Header Mockup */}
            <div className="flex items-center justify-between mb-4.5 border-b border-slate-900/60 pb-3.5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <div className="text-[9px] tracking-widest uppercase font-bold text-slate-500 bg-[#030712] border border-slate-900 px-3.5 py-1 rounded-md">
                LUMINA AI WORKSPACE
              </div>
              <div className="w-5.5 h-5.5 rounded-md bg-indigo-500/10" />
            </div>

            {/* Mock Chat Stream Simulation */}
            <div className="space-y-4 text-left">
              <div className="flex gap-2.5">
                <div className="w-8.5 h-8.5 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-md">L</div>
                <div className="bg-slate-900/40 rounded-2xl rounded-tl-none p-3.5 text-xs max-w-sm border border-slate-800/80 leading-relaxed text-slate-350 backdrop-blur-md">
                  <span className="font-bold text-indigo-400 block mb-1">Lumina Tutor</span>
                  {"Let's review the Schrödinger wavefunction $\\psi(x)$ for quantum tunneling. Ready to run a test quiz?"}
                </div>
              </div>

              <div className="flex gap-2.5 justify-end">
                <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none p-3.5 text-xs max-w-xs border border-indigo-500/25 shadow-md leading-relaxed">
                  "Give me a mock quiz on potential barrier transmission."
                </div>
                <div className="w-8.5 h-8.5 rounded-xl bg-slate-800 text-slate-300 font-bold flex items-center justify-center text-xs shrink-0">U</div>
              </div>

              {/* Mock Quiz Card */}
              <div className="ml-11 bg-slate-900/60 p-4 rounded-xl border border-indigo-500/15 max-w-xs shadow-inner">
                <p className="text-[11px] font-bold text-slate-200 mb-2.5">
                  What is the rate of transmission coefficient decay relative to barrier width $a$?
                </p>
                <div className="space-y-2">
                  <div className="w-full text-left p-2.5 rounded-lg bg-indigo-500/10 text-indigo-300 text-[10px] font-semibold border border-indigo-500/20 flex items-center justify-between">
                    <span>Decays exponentially: {"$T \\sim e^{-2\\kappa a}$"}</span>
                    <CheckCircle2 size={12} className="text-indigo-400" />
                  </div>
                  <div className="w-full text-left p-2.5 rounded-lg bg-transparent text-slate-500 text-[10px] border border-transparent">
                    <span>Decays linearly</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-900/60 z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-black text-white tracking-tight sm:text-4xl">
            Designed for deep understanding.
          </h2>
          <p className="text-sm text-slate-400 font-medium">
            Engineered with cognitive science principles to map subjects, tracks recalling decay curves, and ensure deep student focus.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card
                glow={hoverFeature === idx}
                onClick={() => {}}
                className="text-left h-full"
                onMouseEnter={() => setHoverFeature(idx)}
                onMouseLeave={() => setHoverFeature(null)}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-950/60 border border-slate-900 flex items-center justify-center mb-4 shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-200 mb-2">{feat.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-semibold">{feat.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Pricing Grid */}
      <section id="pricing" className="py-20 px-6 max-w-5xl mx-auto border-t border-slate-900/60 text-center z-10 relative">
        <div className="max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-black text-white tracking-tight">Pricing built for students.</h2>
          <p className="text-sm text-slate-400 font-medium">Start for free with core features, upgrade to Pro when you need limitless context memory.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto text-left">
          {/* Free Card */}
          <Card hoverEffect={true} className="bg-slate-950/30 border-white/[0.04] p-8 rounded-3xl flex flex-col justify-between shadow-lg h-full">
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-200">Free Tier</h3>
                <p className="text-[11px] text-slate-550 mt-0.5 font-bold">Explore Lumina's core features.</p>
              </div>
              <div className="text-4xl font-extrabold text-white tracking-tight">$0</div>
              <ul className="space-y-3.5 text-xs text-slate-400 font-semibold">
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> 100 AI queries per day</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Standard vector search across 3 PDFs</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Flashcards & Streak calendars</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Visual mind mapping</li>
              </ul>
            </div>
            <Button variant="glass" className="w-full mt-8" onClick={() => setCurrentScreen('auth')}>
              Get Started
            </Button>
          </Card>

          {/* Premium Card */}
          <Card hoverEffect={true} glow={true} className="bg-slate-950/50 border-indigo-500/35 border-2 p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-lg h-full shadow-[0_0_20px_rgba(99,102,241,0.05)]">
            <div className="absolute top-4 right-4 bg-indigo-600 text-white font-bold text-[8.5px] tracking-widest px-2.5 py-0.5 rounded-lg border border-indigo-500/20 select-none">
              PRO STUDENT
            </div>
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-200">Pro Scholar</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-semibold">Unlimited contextual uploads and diagnostics.</p>
              </div>
              <div className="text-4xl font-extrabold text-white tracking-tight">$8 <span className="text-xs font-normal text-slate-500">/ month</span></div>
              <ul className="space-y-3.5 text-xs text-slate-400 font-semibold">
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Unlimited AI Tutor chat streams</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Unlimited Textbook PDF library uploads</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Socratic voice & canvas query modes</li>
                <li className="flex items-center gap-2.5"><CheckCircle2 size={13} className="text-emerald-450" /> Advanced diagnostic exam readiness curves</li>
              </ul>
            </div>
            <Button variant="primary" className="w-full mt-8" onClick={() => setCurrentScreen('auth')}>
              Upgrade to Pro
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900/60 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 z-10 relative">
        <div className="flex items-center gap-2 cursor-pointer hover:scale-[1.02] transition-transform duration-300" data-cursor="link">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Sparkles className="text-white" size={13} />
          </div>
          <span className="font-bold text-sm tracking-tight text-white">Lumina AI</span>
        </div>
        <p className="text-[11px] text-slate-500 font-bold">&copy; 2026 Lumina Inc. Dark-first design by Advanced Agentic coding.</p>
      </footer>
    </div>
  );
};
