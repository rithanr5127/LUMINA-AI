import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronRight, CheckCircle2, AlertTriangle, Lightbulb, Clock, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const PracticeCenter: React.FC = () => {
  const { quizzes, setQuizzes, addXp, addCoins } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Practice Timer
  const [timerCount, setTimerCount] = useState(60);
  const [timerActive, setTimerActive] = useState(true);

  const activeQuestion = quizzes[currentIndex] || null;

  useEffect(() => {
    let timer: any;
    if (timerActive && timerCount > 0 && !isAnswered) {
      timer = setInterval(() => {
        setTimerCount(c => c - 1);
      }, 1000);
    } else if (timerCount === 0 && !isAnswered) {
      setIsAnswered(true);
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
      toast.innerText = "Time is up for this question!";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);
    }
    return () => clearInterval(timer);
  }, [timerCount, timerActive, isAnswered]);

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !activeQuestion) return;

    const isCorrect = selectedOption === activeQuestion.correctAnswer;
    
    setQuizzes(prev =>
      prev.map((q, idx) =>
        idx === currentIndex ? { ...q, userAnswer: selectedOption, isCorrect } : q
      )
    );

    setIsAnswered(true);
    setTimerActive(false);

    if (isCorrect) {
      addXp(150);
      addCoins(25);
    } else {
      addXp(30);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setTimerCount(60);
    setTimerActive(true);

    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
      toast.innerText = "Practice block completed! Excellent consistency.";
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
      {/* Active Question Panel - Col-Span-8 */}
      <motion.div variants={pageVariants} className="lg:col-span-8 space-y-6">
        {activeQuestion ? (
          <div className="space-y-6">
            {/* Header toolbar */}
            <div className="flex justify-between items-center bg-slate-950/40 p-4.5 rounded-2xl border border-slate-900/80 shadow-md">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Question {currentIndex + 1} of {quizzes.length}</span>
                <span className={`text-[8.5px] font-bold px-2 py-0.5 rounded-lg border uppercase ${
                  activeQuestion.difficulty === 'easy' ? 'bg-emerald-500/10 border-emerald-500/15 text-emerald-400' :
                  activeQuestion.difficulty === 'medium' ? 'bg-amber-500/10 border-amber-500/15 text-amber-400' : 'bg-red-500/10 border-red-500/15 text-red-400'
                }`}>
                  {activeQuestion.difficulty}
                </span>
              </div>

              {/* Timer */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-full text-[10px] font-bold text-slate-350 shadow-sm">
                <Clock size={12} className="text-indigo-400 animate-pulse" />
                <span>{timerCount}s remaining</span>
              </div>
            </div>

            {/* Question Text */}
            <Card hoverEffect={false} className="bg-slate-900/10 border-slate-900/80 shadow-inner">
              <CardContent className="p-0">
                <h3 className="text-[9px] font-bold text-indigo-400 leading-relaxed uppercase tracking-widest mb-1.5">Theoretical Problem</h3>
                <p className="text-sm font-semibold text-slate-100 leading-relaxed">
                  {activeQuestion.question}
                </p>
              </CardContent>
            </Card>

            {/* Answers Selection */}
            <div className="space-y-2.5">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectAns = activeQuestion.correctAnswer === idx;
                
                let cardStyle = "bg-slate-900/10 border-slate-900/60 hover:bg-slate-900/40 text-slate-350 hover:border-slate-800";
                if (isAnswered) {
                  if (isCorrectAns) cardStyle = "bg-emerald-500/10 border-emerald-500/25 text-emerald-400 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.05)]";
                  else if (isSelected) cardStyle = "bg-red-500/10 border-red-500/25 text-red-400 font-semibold shadow-[0_0_15px_rgba(239,68,68,0.05)]";
                  else cardStyle = "opacity-40 border-transparent bg-slate-950/20";
                } else if (isSelected) {
                  cardStyle = "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 font-semibold shadow-[0_0_15px_rgba(99,102,241,0.05)]";
                }

                return (
                  <div
                    key={idx}
                    onClick={() => !isAnswered && setSelectedOption(idx)}
                    className={`p-4 rounded-2xl border cursor-pointer select-none transition-all duration-300 flex items-center gap-3.5 text-xs font-semibold ${cardStyle}`}
                  >
                    <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-bold text-[9px] border transition-colors ${
                      isSelected ? 'bg-indigo-650 border-indigo-500 text-white' : 'bg-slate-950 border-slate-900 text-slate-500'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>

            {/* Grade Actions */}
            <AnimatePresence mode="wait">
              {!isAnswered ? (
                <motion.div 
                  key="unanswered"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-3"
                >
                  <Button
                    variant="primary"
                    className="px-6 py-3"
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                  >
                    Submit Answer
                  </Button>
                  <Button
                    variant="glass"
                    onClick={() => setShowHint(true)}
                    leftIcon={<Lightbulb size={13} className="text-amber-500 animate-pulse" />}
                    className="text-[10px] border-slate-850 hover:bg-slate-900/40"
                  >
                    Request Clue
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  key="answered"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {selectedOption === activeQuestion.correctAnswer ? (
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-start gap-3 shadow-md">
                      <CheckCircle2 className="text-emerald-450 shrink-0 mt-0.5 animate-pulse" size={17} />
                      <div className="space-y-1 text-left">
                        <span className="text-xs font-bold text-emerald-450">Correct! +150 XP & +25 Coins earned</span>
                        <p className="text-[10.5px] text-slate-400 leading-relaxed font-medium">{activeQuestion.explanation}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-2xl flex items-start gap-3 shadow-md">
                      <AlertTriangle className="text-red-400 shrink-0 mt-0.5" size={17} />
                      <div className="space-y-1 text-left">
                        <span className="text-xs font-bold text-red-400">Incorrect. Correct answer was {String.fromCharCode(65 + activeQuestion.correctAnswer)}</span>
                        <p className="text-[10.5px] text-slate-400 leading-relaxed font-medium">{activeQuestion.explanation}</p>
                      </div>
                    </div>
                  )}
                  
                  <Button variant="primary" rightIcon={<ChevronRight size={14} />} onClick={handleNextQuestion}>
                    Continue to next question
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-500 border border-dashed rounded-2xl border-slate-900/60 p-6 text-center text-xs font-bold animate-pulse">
            You have answered all practice quizzes. Upload papers to extract new study vectors.
          </div>
        )}
      </motion.div>

      {/* Socratic Helper Column - Col-Span-4 */}
      <motion.div variants={pageVariants} className="lg:col-span-4 space-y-6">
        {/* Dynamic Hints overlay */}
        <Card glow className="bg-slate-950/40 border-slate-900/60">
          <CardHeader>
            <CardTitle>
              <Lightbulb className="text-amber-500" size={15} />
              <span>Socratic Guide Clue</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="h-32 flex flex-col justify-start relative">
            <AnimatePresence mode="wait">
              {showHint ? (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[11px] text-slate-400 leading-relaxed font-medium text-left w-full"
                >
                  {activeQuestion?.correctAnswer === 2
                    ? "Think about what happens inside the barrier. Does the wave amplitude drop instantly, or does it decay exponentially depending on barrier thickness?"
                    : activeQuestion?.correctAnswer === 1
                    ? "Remember, a symmetric matrix equals its transpose ($A = A^T$), meaning reflecting entries across the diagonal yield matching numbers."
                    : "The neural network weights would be reduced to a single linear equation without non-linear factors."}
                </motion.p>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-4 w-full"
                >
                  <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">Request a hint to view Socratic clues. Clues help you solve MCQs without revealing solutions.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Practice Performance */}
        <Card className="bg-slate-950/40 border-slate-900/60">
          <CardHeader>
            <CardTitle>
              <Award className="text-indigo-400" size={15} />
              <span>Diagnostic Accuracy</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-left">
            <div>
              <div className="flex justify-between text-[10px] font-bold mb-1.5">
                <span className="text-slate-400">Quiz Accuracy</span>
                <span className="text-slate-200">84%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 border border-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: '84%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-bold mb-1.5">
                <span className="text-slate-400">Predicted Exam Score</span>
                <span className="text-slate-200">88 / 100</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 border border-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.3)]" style={{ width: '88%' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};
