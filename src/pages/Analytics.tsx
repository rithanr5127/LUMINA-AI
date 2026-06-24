import React from 'react';
import { BarChart3, TrendingUp, Clock, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { motion } from 'framer-motion';

export const Analytics: React.FC = () => {
  const { userProgress } = useApp();

  const weeklyStudyMins = [45, 60, 30, 90, 75, 42, 55];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeks = ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'];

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
      className="space-y-6 text-left p-6 max-h-screen overflow-y-auto pb-16"
    >
      
      {/* Top Banner stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card glow hoverEffect className="p-4 flex items-center justify-between bg-slate-950/40 border-slate-900/60 shadow-lg">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Study Time Today</span>
            <span className="text-xl font-black text-white">{userProgress.studyTimeToday} mins</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 flex items-center justify-center shadow-sm">
            <Clock size={16} />
          </div>
        </Card>

        <Card glow hoverEffect className="p-4 flex items-center justify-between bg-slate-950/40 border-slate-900/60 shadow-lg">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Consistency Index</span>
            <span className="text-xl font-black text-white">{userProgress.consistencyScore}%</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/15 flex items-center justify-center shadow-sm">
            <TrendingUp size={16} />
          </div>
        </Card>

        <Card glow hoverEffect className="p-4 flex items-center justify-between bg-slate-950/40 border-slate-900/60 shadow-lg">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Recall Velocity</span>
            <span className="text-xl font-black text-white">{userProgress.learningVelocity} topics/wk</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center justify-center shadow-sm">
            <Zap size={16} />
          </div>
        </Card>

        <Card glow hoverEffect className={`p-4 flex items-center justify-between border transition-all duration-300 ${
          userProgress.burnoutRisk === 'high' ? 'border-red-500/20 bg-red-500/5 shadow-[0_0_15px_rgba(239,68,68,0.05)]' : 'border-amber-500/15 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
        }`}>
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-550 uppercase tracking-widest block">Burnout Risk Tracker</span>
            <span className={`text-xl font-black ${
              userProgress.burnoutRisk === 'high' ? 'text-red-400 animate-pulse' : 'text-amber-400'
            }`}>{userProgress.burnoutRisk}</span>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
            userProgress.burnoutRisk === 'high' ? 'bg-red-500/15 border-red-500/20 text-red-400 animate-pulse' : 'bg-amber-500/15 border-amber-500/20 text-amber-400'
          }`}>
            {userProgress.burnoutRisk === 'high' ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}
          </div>
        </Card>
      </motion.div>

      {/* Charts section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Focus Bar Chart */}
        <Card className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <BarChart3 className="text-indigo-400" size={15} />
              <span>Weekly Focus (Minutes)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Custom SVG Bar Chart */}
            <div className="h-48 border border-slate-900/80 rounded-xl p-4.5 flex items-end justify-between bg-slate-950/60 shadow-inner relative">
              {weeklyStudyMins.map((mins, idx) => {
                const barHeight = `${(mins / 90) * 100}%`;
                return (
                  <div key={idx} className="flex flex-col items-center gap-2 w-1/8 h-full justify-end relative group">
                    <div className="text-[8.5px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -top-1.5">{mins}m</div>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: barHeight }}
                      transition={{ type: "spring", stiffness: 100, delay: idx * 0.05 }}
                      className="w-full bg-gradient-to-t from-indigo-650 to-indigo-500 rounded-t-lg transition-all duration-300 cursor-pointer border border-indigo-500/15 hover:border-indigo-400 shadow-md shadow-indigo-600/10 hover:shadow-indigo-500/20"
                    />
                    <span className="text-[9px] font-bold text-slate-550 mt-1 select-none">{days[idx]}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Learning Curve Line Chart */}
        <Card className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <TrendingUp className="text-indigo-400" size={15} />
              <span>Recall Mastery Index Curve</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Custom SVG Line Chart */}
            <div className="h-48 border border-slate-900/80 rounded-xl p-4 bg-slate-950/60 shadow-inner relative">
              <svg className="w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
                <line x1="5" y1="10" x2="95" y2="10" className="stroke-slate-900/40 stroke-[0.3]" />
                <line x1="5" y1="25" x2="95" y2="25" className="stroke-slate-900/40 stroke-[0.3]" />
                <line x1="5" y1="40" x2="95" y2="40" className="stroke-slate-900/40 stroke-[0.3]" />

                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  d="M 15,30 L 40,24 L 65,18 L 90,14"
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                
                <circle cx="15" cy="30" r="2.5" className="fill-purple-400 stroke-slate-950 stroke-1 shadow-sm" />
                <circle cx="40" cy="24" r="2.5" className="fill-purple-400 stroke-slate-950 stroke-1 shadow-sm" />
                <circle cx="65" cy="18" r="2.5" className="fill-purple-400 stroke-slate-950 stroke-1 shadow-sm" />
                <circle cx="90" cy="14" r="2.5" className="fill-purple-400 stroke-slate-950 stroke-1 shadow-sm" />
              </svg>
              
              <div className="absolute top-2.5 left-2.5 text-[8.5px] text-slate-550 font-bold">100% Mastery</div>
              <div className="absolute bottom-2.5 left-2.5 text-[8.5px] text-slate-550 font-bold">Weeks →</div>
              <div className="absolute bottom-2.5 right-4 text-[9px] text-purple-450 font-bold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/15">
                Current: {userProgress.readinessPercentage}%
              </div>
            </div>
            
            <div className="flex justify-between px-6 text-[9.5px] font-bold text-slate-550 mt-2.5 select-none">
              {weeks.map(w => <span key={w}>{w}</span>)}
            </div>
          </CardContent>
        </Card>
      </motion.div>

    </motion.div>
  );
};
