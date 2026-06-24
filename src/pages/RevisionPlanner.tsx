import React, { useState } from 'react';
import { HelpCircle, Sparkles, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const RevisionPlanner: React.FC = () => {
  const { flashcards, setFlashcards, addXp, addCoins } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const activeCard = flashcards[currentIndex] || null;

  const handleDifficultyRating = (rating: 'easy' | 'medium' | 'hard') => {
    if (!activeCard) return;

    setFlashcards(prev =>
      prev.map((fc, idx) => {
        if (idx === currentIndex) {
          let newBox = fc.box;
          if (rating === 'easy') newBox = Math.min(fc.box + 1, 5);
          else if (rating === 'hard') newBox = Math.max(fc.box - 1, 1);
          return {
            ...fc,
            box: newBox,
            nextReview: rating === 'easy' ? "In 5 days" : rating === 'medium' ? "Tomorrow" : "In 4 hours"
          };
        }
        return fc;
      })
    );

    addXp(60);
    addCoins(10);
    setIsFlipped(false);
    
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
      toast.innerText = "Deck reviewed! +60 XP earned.";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);
    }
  };

  const pageVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left p-6 max-h-screen overflow-y-auto pb-16"
    >
      {/* Revision Arena - Col-Span-8 */}
      <motion.div variants={pageVariants} className="lg:col-span-8 space-y-6">
        {/* Flashcard Frame */}
        <div className="flex flex-col items-center justify-center py-4">
          {activeCard ? (
            <div className="w-full max-w-lg">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block text-center mb-3">
                Card {currentIndex + 1} of {flashcards.length}
              </span>

              {/* 3D-Style Flipping card */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full h-80 relative cursor-pointer select-none [perspective:1000px]"
              >
                <div
                  className="w-full h-full relative transition-transform duration-500 [transform-style:preserve-3d]"
                  style={{ transform: isFlipped ? 'rotateY(180deg)' : 'none' }}
                >
                  {/* Front Panel */}
                  <div className="absolute inset-0 bg-slate-900/35 border border-slate-900/80 rounded-3xl p-8 backdrop-blur-md flex flex-col justify-between [backface-visibility:hidden] shadow-lg">
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black px-2.5 py-0.5 bg-indigo-500/10 border border-indigo-500/15 text-indigo-400 rounded-lg uppercase tracking-wide">
                        {activeCard.subject}
                      </span>
                      <span className="text-[9px] font-semibold text-slate-500">Spaced Repetition</span>
                    </div>
                    <div className="my-auto text-center">
                      <h3 className="text-sm font-bold text-slate-100 leading-relaxed px-4">
                        {activeCard.question}
                      </h3>
                    </div>
                    <span className="text-[8px] text-slate-500 text-center font-bold uppercase tracking-widest block">
                      Click card to reveal answer
                    </span>
                  </div>

                  {/* Back Panel */}
                  <div 
                    className="absolute inset-0 bg-slate-950/90 border border-indigo-500/25 rounded-3xl p-8 text-white flex flex-col justify-between [backface-visibility:hidden] shadow-lg shadow-indigo-500/[0.02]"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent pointer-events-none" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black px-2.5 py-0.5 bg-indigo-600 border border-indigo-500/20 text-white rounded-lg uppercase tracking-wide">
                        Answer Key
                      </span>
                      <span className="text-[9px] text-indigo-400 font-bold">Box {activeCard.box} / 5</span>
                    </div>
                    <div className="my-auto text-center">
                      <p className="text-xs leading-relaxed px-4 font-semibold text-slate-300">
                        {activeCard.answer}
                      </p>
                    </div>
                    <span className="text-[8px] text-indigo-400/70 text-center font-bold uppercase tracking-wider">
                      Rate recall difficulty to reschedule
                    </span>
                  </div>
                </div>
              </div>

              {/* Reschedule actions */}
              <AnimatePresence>
                {isFlipped && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex gap-3 justify-center mt-6"
                  >
                    <Button variant="danger" size="sm" onClick={() => handleDifficultyRating('hard')}>
                      Forgot
                    </Button>
                    <Button variant="glass" size="sm" className="border-slate-850 hover:bg-slate-900/40 text-slate-300" onClick={() => handleDifficultyRating('medium')}>
                      Recalled
                    </Button>
                    <Button variant="accent" size="sm" onClick={() => handleDifficultyRating('easy')}>
                      Mastered
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="h-64 w-full flex items-center justify-center text-slate-500 border border-dashed rounded-2xl border-slate-900/60 p-6 text-center text-xs font-bold">
              No active flashcards. Go to PDF Library and upload a textbook to generate revision items.
            </div>
          )}
        </div>

        {/* Spaced Repetition Box statistics */}
        <div className="grid grid-cols-5 gap-3.5">
          {[1, 2, 3, 4, 5].map(boxNum => {
            const count = flashcards.filter(fc => fc.box === boxNum).length;
            return (
              <div
                key={boxNum}
                className="bg-slate-900/20 border border-slate-900/80 p-3.5 rounded-xl text-center shadow-inner hover:border-slate-800 transition-all duration-300"
              >
                <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider">Box {boxNum}</span>
                <span className="text-base font-black text-slate-200 mt-1 block">{count}</span>
                <span className="block text-[8px] text-slate-500 font-semibold mt-1">
                  {boxNum === 1 ? 'Hourly' : boxNum === 3 ? '3 Days' : '2 Weeks'}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Spaced repetition forgetting curve info - Col-Span-4 */}
      <motion.div variants={pageVariants} className="lg:col-span-4 space-y-6">
        {/* Forgetting Curve Chart Card */}
        <Card glow className="bg-slate-950/40 border-slate-900/60">
          <CardHeader>
            <CardTitle>
              <HelpCircle className="text-indigo-400" size={15} />
              <span>Retention Decay Curve</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Custom SVG Curve */}
            <div className="h-32 border border-slate-900/80 rounded-xl overflow-hidden bg-slate-950/60 relative">
              <svg className="w-full h-full p-2" viewBox="0 0 100 50" preserveAspectRatio="none">
                <path
                  d="M 5,5 Q 30,30 95,45"
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="1.5"
                />
                <path
                  d="M 40,25 L 40,5 Q 65,15 95,30"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="1"
                  strokeDasharray="2"
                />
                <line x1="5" y1="5" x2="95" y2="5" className="stroke-slate-900/80 stroke-[0.3]" />
                <line x1="5" y1="25" x2="95" y2="25" className="stroke-slate-900/80 stroke-[0.3]" />
                <line x1="5" y1="45" x2="95" y2="45" className="stroke-slate-900/80 stroke-[0.3]" />
              </svg>
              <div className="absolute top-2.5 left-2.5 text-[8px] text-slate-500 font-bold">100% Recall</div>
              <div className="absolute bottom-2.5 left-2.5 text-[8px] text-slate-500 font-bold">Decay Limit</div>
              <div className="absolute bottom-2.5 right-2.5 text-[8px] text-slate-500 font-bold">Days →</div>
            </div>
            
            <p className="text-[10.5px] text-slate-400 font-medium leading-relaxed text-left">
              The purple line shows natural memory decay. The dashed green lines show how prompt reviews (moving cards to high Boxes) restore retention metrics.
            </p>
          </CardContent>
        </Card>

        {/* Priority Matrix */}
        <Card className="bg-slate-950/40 border-slate-900/60">
          <CardHeader>
            <CardTitle>
              <BookOpen className="text-indigo-400" size={15} />
              <span>Priority Deck</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Wave Mechanics review", box: "Box 3", type: "high" },
              { label: "Neural Network review", box: "Box 5", type: "low" },
              { label: "Eigenvalue theorems", box: "Box 2", type: "high" }
            ].map((pri, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/20 text-[10.5px] font-semibold border border-slate-900/60"
              >
                <span className="text-slate-350">{pri.label}</span>
                <span className={`text-[8.5px] font-black uppercase px-2 py-0.5 rounded-md ${
                  pri.type === 'high' ? 'bg-red-500/10 text-red-400' : 'bg-slate-900 text-slate-500'
                }`}>
                  {pri.type === 'high' ? 'High alert' : 'Stable'}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};
