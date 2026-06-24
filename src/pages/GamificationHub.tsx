import React, { useState } from 'react';
import { Award, CircleDollarSign, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const GamificationHub: React.FC = () => {
  const { userProgress, setUserProgress, achievements } = useApp();

  const [shopItems, setShopItems] = useState([
    { id: 's1', name: "Quantum Pioneer Sticker", cost: 150, category: "Avatar border", purchased: false, icon: "⚛️" },
    { id: 's2', name: "Neural Oracle Sticker", cost: 200, category: "Avatar border", purchased: false, icon: "🧠" },
    { id: 's3', name: "Socrates Sage Frame", cost: 300, category: "Profile card", purchased: false, icon: "🏛️" }
  ]);

  const handlePurchase = (itemId: string, cost: number) => {
    if (userProgress.coins < cost) {
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-red-500/25 text-red-400 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
      toast.innerText = "Insufficient coins! Keep studying to earn more.";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);
      return;
    }

    setUserProgress(prev => ({
      ...prev,
      coins: prev.coins - cost
    }));

    setShopItems(prev =>
      prev.map(item => item.id === itemId ? { ...item, purchased: true } : item)
    );

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-emerald-500/25 text-emerald-450 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
    toast.innerText = "Purchase successful! Customization unlocked.";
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
      
      {/* Achievements Catalog - Col-Span-8 */}
      <motion.div variants={itemVariants} className="lg:col-span-8 space-y-6">
        <div className="bg-[#0b101f]/35 border border-slate-900/80 backdrop-blur-xl p-6 rounded-2xl flex items-center justify-between shadow-lg relative overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />
          <div className="space-y-1 text-left relative z-10">
            <div className="flex items-center gap-1.5 mb-1 bg-indigo-500/10 border border-indigo-500/10 px-2.5 py-0.5 rounded-full w-fit">
              <Sparkles size={11} className="text-indigo-400 animate-pulse" />
              <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">Gamified Level</span>
            </div>
            <h3 className="text-base font-black text-white">Scholar Level {userProgress.level}</h3>
            <span className="text-[10px] text-slate-450 font-medium block mt-1">
              {userProgress.xpNextLevel - userProgress.xp} XP needed to advance to Level {userProgress.level + 1}
            </span>
          </div>

          <div className="w-2/5 max-w-[180px] space-y-2 relative z-10">
            <div className="flex justify-between text-[9px] font-bold text-slate-500 select-none">
              <span>{userProgress.xp} XP</span>
              <span>{userProgress.xpNextLevel} XP</span>
            </div>
            <div className="w-full h-2 bg-slate-950 border border-slate-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${(userProgress.xp / userProgress.xpNextLevel) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* List of achievements */}
        <div className="space-y-4">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Achievements Deck</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map(ach => (
              <Card
                key={ach.id}
                hoverEffect={ach.unlocked}
                className={`flex gap-4 border transition-all duration-300 ${
                  ach.unlocked
                    ? 'border-indigo-500/20 bg-indigo-500/[0.02] shadow-[0_0_15px_rgba(99,102,241,0.03)]'
                    : 'border-slate-900/60 opacity-60 bg-slate-950/20'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                  ach.unlocked ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25 shadow-sm' : 'bg-slate-950 border-slate-900/80 text-slate-600'
                }`}>
                  <Award size={18} />
                </div>
                <div className="space-y-1 flex-1 text-left">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-slate-200 leading-none">{ach.title}</h4>
                    {ach.unlocked && (
                      <span className="text-[8px] font-black px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded uppercase">
                        Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-[10.5px] text-slate-450 leading-relaxed font-semibold">{ach.description}</p>
                  
                  {!ach.unlocked && (
                    <div className="w-full space-y-1.5 mt-2.5">
                      <div className="w-full h-1 bg-slate-950 border border-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${ach.progress}%` }} />
                      </div>
                      <span className="text-[8px] text-slate-500 font-bold block">{ach.progress}% completed</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Profile Store - Col-Span-4 */}
      <motion.div variants={itemVariants} className="lg:col-span-4 space-y-6">
        
        {/* Coin inventory */}
        <Card glow className="p-4 flex items-center justify-between border-amber-500/15 bg-amber-500/[0.02] shadow-[0_0_20px_rgba(245,158,11,0.03)]">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Coins balance</span>
            <span className="text-xl font-black text-white">{userProgress.coins}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-sm">
            <CircleDollarSign size={18} className="text-amber-500 animate-pulse" />
          </div>
        </Card>

        {/* Profile Avatar stickers shop */}
        <Card className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <ShoppingBag className="text-indigo-400" size={15} />
              <span>Stickers Shop</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {shopItems.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3.5 bg-slate-900/10 rounded-xl border border-slate-900/80 text-xs font-semibold hover:border-slate-800 transition-all duration-300"
              >
                <div className="flex gap-2.5 items-center truncate">
                  <span className="text-lg shrink-0 select-none">{item.icon}</span>
                  <div className="truncate text-left space-y-0.5">
                    <span className="font-bold text-slate-200 block truncate">{item.name}</span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase">{item.category}</span>
                  </div>
                </div>

                {item.purchased ? (
                  <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-450 flex items-center justify-center border border-emerald-500/25">
                    <Check size={13} />
                  </div>
                ) : (
                  <Button
                    variant="glass"
                    size="sm"
                    className="flex gap-1.5 items-center py-1.5 px-3 text-[10px] border-slate-850 hover:bg-slate-900/40"
                    onClick={() => handlePurchase(item.id, item.cost)}
                  >
                    <span>{item.cost}</span>
                    <CircleDollarSign size={11} className="text-amber-500 animate-pulse" />
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

    </motion.div>
  );
};
