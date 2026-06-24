import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flame } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from './Button';

export const FocusTimer: React.FC = () => {
  const { addXp, addCoins, userProgress, setUserProgress } = useApp();
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const timerRef = useRef<any | null>(null);

  const totalSeconds = mode === 'work' ? 25 * 60 : 5 * 60;
  const elapsedSeconds = totalSeconds - (minutes * 60 + seconds);
  const progressPercent = (elapsedSeconds / totalSeconds) * 100;
  
  // Circle coordinates
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          // Timer finished!
          clearInterval(timerRef.current!);
          setIsActive(false);
          
          if (mode === 'work') {
            addXp(200);
            addCoins(50);
            // Increment study minutes
            setUserProgress(prev => ({
              ...prev,
              studyTimeToday: prev.studyTimeToday + 25
            }));
            
            alert("Great job! You've finished your 25-minute Focus Session. Gain +200 XP and +50 Coins!");
            setMode('break');
            setMinutes(5);
            setSeconds(0);
          } else {
            alert("Break is over! Time to get back to studying.");
            setMode('work');
            setMinutes(25);
            setSeconds(0);
          }
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, minutes, seconds, mode]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setMode('work');
    setMinutes(25);
    setSeconds(0);
  };

  const skipTimer = () => {
    setIsActive(false);
    setMinutes(0);
    setSeconds(2);
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <div className="relative flex items-center justify-center w-44 h-44">
        {/* Circular Progress Bar */}
        <svg className="w-full h-full transform -rotate-90">
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
          <circle
            cx="88"
            cy="88"
            r={radius}
            className="stroke-slate-900 fill-none"
            strokeWidth="5"
          />
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke="url(#timerGradient)"
            className="transition-all duration-350 ease-linear fill-none"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-extrabold text-slate-100 tracking-tighter text-glow-indigo">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">
            {mode === 'work' ? 'Deep Work' : 'Refuel Break'}
          </span>
        </div>
      </div>

      <div className="flex gap-2.5 mt-5">
        <Button
          variant={isActive ? 'glass' : 'primary'}
          size="sm"
          onClick={toggleTimer}
          leftIcon={isActive ? <Pause size={13} /> : <Play size={13} />}
        >
          {isActive ? 'Pause' : 'Focus'}
        </Button>
        <Button
          variant="glass"
          size="sm"
          onClick={resetTimer}
          leftIcon={<RotateCcw size={13} />}
        />
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:text-slate-400 text-[10px] px-2 py-1"
          onClick={skipTimer}
        >
          Skip
        </Button>
      </div>

      <div className="mt-4.5 flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-[10px] font-bold">
        <Flame size={12} className="fill-current animate-pulse text-amber-500" />
        <span>Focus Time: {userProgress.studyTimeToday}m / {userProgress.studyGoalMinutes}m</span>
      </div>
    </div>
  );
};
