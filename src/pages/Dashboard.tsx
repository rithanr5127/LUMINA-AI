import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Clock,
  Calendar,
  AlertTriangle,
  UploadCloud,
  FileText,
  Plus,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  Search,
  Command
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FocusTimer } from '../components/ui/FocusTimer';
import { StudyFile } from '../types';

export const Dashboard: React.FC = () => {
  const {
    userProgress,
    notes,
    addNote,
    setCurrentScreen,
    setActiveNoteId,
    files,
    addFile,
    addXp,
    addCoins
  } = useApp();

  const [todoList, setTodoList] = useState([
    { id: 1, text: "Review Wavefunction barrier calculations", completed: true },
    { id: 2, text: "Diagonalize a 3x3 matrix practice", completed: false },
    { id: 3, text: "Upload Neural Network architectures document", completed: false },
    { id: 4, text: "Earn 100 XP to level up", completed: false }
  ]);

  const [dragActive, setDragActive] = useState(false);

  const toggleTodo = (id: number) => {
    setTodoList(prev =>
      prev.map(todo => {
        if (todo.id === id) {
          const nextVal = !todo.completed;
          if (nextVal) {
            addXp(40);
            addCoins(10);
          }
          return { ...todo, completed: nextVal };
        }
        return todo;
      })
    );
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      const newFile: StudyFile = {
        id: `f-${Date.now()}`,
        name: droppedFile.name,
        size: `${(droppedFile.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: "Just now",
        summary: "Generating AI summarization. This document outlines core computational structures and reference datasets.",
        extractedConcepts: ["Reference Standard", "Algorithm", "Dataset"]
      };
      addFile(newFile);
    }
  };

  const createQuickNote = () => {
    const title = prompt("Enter Note Title:");
    if (title) {
      addNote(title, 'General');
      setCurrentScreen('notes');
    }
  };

  const viewNote = (noteId: string) => {
    setActiveNoteId(noteId);
    setCurrentScreen('notes');
  };

  // Dispatch keydown event for Ctrl + K to launch Command Palette
  const openCommandPalette = () => {
    const event = new KeyboardEvent('keydown', {
      key: 'k',
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    });
    window.dispatchEvent(event);
  };

  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const val = [0, 0, 1, 2, 4, 3, 0, 2, 3, 1, 4, 0, 1, 2, 3, 4, 4, 2, 1, 3, 4, 2, 3, 4, 3, 4, 2, 4][i];
    return { day: i + 1, value: val };
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 18 } }
  };

  return (
    <div className="space-y-6 text-left p-6 overflow-y-auto max-h-screen pb-16">
      
      {/* Top Banner (Welcome Message & Command Search shortcut) */}
      <div className="bg-[#0b101f]/45 border border-slate-900 backdrop-blur-xl p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -left-16 -top-16 w-48 h-48 rounded-full bg-indigo-500/[0.04] blur-2xl pointer-events-none" />
        <div className="space-y-1 relative z-10 flex-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 text-[10px] font-bold uppercase tracking-wide">
            <Sparkles size={11} className="text-indigo-400 animate-pulse" />
            <span>AI Coprocessor Ready</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight mt-1.5">
            Welcome back, {userProgress.name.split(' ')[0]}!
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Lumina has synthesized study recommendations based on your revision countdown.
          </p>
        </div>

        {/* Floating Quick Action Search Bar */}
        <div className="flex items-center gap-4.5 z-10 w-full md:w-auto">
          <div
            onClick={openCommandPalette}
            className="flex items-center gap-3.5 px-4.5 py-2.5 bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl cursor-pointer select-none text-xs text-slate-500 font-bold transition-all w-full md:w-48 justify-between"
          >
            <div className="flex items-center gap-2">
              <Search size={14} className="text-slate-600" />
              <span>Search workspace...</span>
            </div>
            <span className="text-[8px] font-black uppercase text-slate-500 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded flex items-center gap-0.5 shrink-0">
              <Command size={8} />
              <span>K</span>
            </span>
          </div>
        </div>

        <div className="flex gap-3 shrink-0 relative z-10">
          <div className="bg-slate-950/40 border border-slate-900 px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[70px]">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Level</span>
            <span className="text-base font-black text-indigo-400">{userProgress.level}</span>
          </div>
          <div className="bg-slate-950/40 border border-slate-900 px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[70px]">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Coins</span>
            <span className="text-base font-black text-amber-400">{userProgress.coins}</span>
          </div>
          <div className="bg-slate-950/40 border border-slate-900 px-4 py-2.5 rounded-xl flex flex-col items-center min-w-[70px]">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Countdown</span>
            <span className="text-base font-black text-red-400">{userProgress.examCountdownDays}d</span>
          </div>
        </div>
      </div>

      {/* Main Grid Content with Staggered Entries */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        
        {/* LEFT COLUMN: Study focus & Planner */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Today's Study Plan */}
          <motion.div variants={itemVariants}>
            <Card glow>
              <CardHeader>
                <CardTitle>
                  <CheckCircle2 className="text-indigo-400" size={16} />
                  <span>Today's Study Priorities</span>
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={createQuickNote} leftIcon={<Plus size={14} />}>
                  Add task
                </Button>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {todoList.map(todo => (
                  <div
                    key={todo.id}
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex items-center gap-3.5 p-3.5 rounded-xl border cursor-pointer select-none transition-all duration-300 ${
                      todo.completed
                        ? 'bg-slate-955 border-slate-900/40 opacity-55 line-through'
                        : 'bg-slate-900/10 border-slate-900/60 hover:bg-slate-900/30'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => {}}
                      className="h-4 w-4 rounded border-slate-800 bg-slate-955 text-indigo-500 focus:ring-indigo-500/20 cursor-pointer"
                    />
                    <span className="text-xs font-semibold text-slate-350">{todo.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Recommendation Panel */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Weak Topic Card */}
            <Card className="border-amber-500/10 bg-amber-500/[0.02]">
              <CardHeader>
                <CardTitle className="text-amber-500">
                  <AlertTriangle size={16} />
                  <span>Topic Recall Weakness</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Your recall score in **Quantum Tunneling** is at **42%**. We detect boundary equations mismatch.
                </p>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" onClick={() => setCurrentScreen('chat')}>
                    Explain with AI
                  </Button>
                  <Button variant="glass" size="sm" onClick={() => setCurrentScreen('practice')}>
                    Practice MCQ
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Smart suggestions */}
            <Card className="border-indigo-500/15 bg-indigo-500/[0.02]">
              <CardHeader>
                <CardTitle className="text-indigo-400">
                  <BrainCircuit size={16} />
                  <span>Spaced Repetition Suggestion</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  "Your recall probability of Diagonal Matrices has dropped to **64%**. Review suggested revision cards now."
                </p>
                <Button variant="primary" size="sm" onClick={() => setCurrentScreen('revision')}>
                  Start Review
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Notes */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>
                  <FileText className="text-indigo-400" size={16} />
                  <span>Notes Desk Index</span>
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setCurrentScreen('notes')} rightIcon={<ArrowRight size={14} />}>
                  All notes
                </Button>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notes.map(note => (
                  <div
                    key={note.id}
                    onClick={() => viewNote(note.id)}
                    className="glass-card p-4.5 rounded-xl border border-slate-900 hover:border-slate-800 cursor-pointer flex flex-col justify-between h-28"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border border-indigo-500/10 uppercase ${
                          note.category === 'Physics' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-purple-500/10 text-purple-400'
                        }`}>
                          {note.category}
                        </span>
                        <span className="text-[9px] font-semibold text-slate-550">{note.lastUpdated}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 truncate">{note.title}</h4>
                    </div>
                    <p className="text-[10px] text-slate-500 font-semibold truncate font-medium">Write and polish with Lumina AI...</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Consistency Heatmap */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>
                  <Calendar className="text-indigo-400" size={16} />
                  <span>Consistency Grid</span>
                </CardTitle>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                  <TrendingUp size={12} className="text-emerald-400" />
                  <span>Recall Mastery: {userProgress.consistencyScore}%</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 justify-start">
                  {heatmapDays.map(item => (
                    <div
                      key={item.day}
                      title={`Day ${item.day}: ${item.value} study units completed`}
                      className={`w-6.5 h-6.5 rounded-md transition-all cursor-pointer border ${
                        item.value === 0 ? 'bg-slate-955 border-slate-900/60' :
                        item.value === 1 ? 'bg-indigo-950/40 border-indigo-900/30 text-indigo-400' :
                        item.value === 2 ? 'bg-indigo-900/30 border-indigo-800/40' :
                        item.value === 3 ? 'bg-indigo-650/40 border-indigo-500/30' : 'bg-indigo-650 border-indigo-400/35'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-555 font-bold mt-4 border-t border-slate-900/40 pt-3">
                  <span>Less active</span>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-slate-955 border border-slate-900/60" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-indigo-950/40 border border-indigo-900/30" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-indigo-900/30 border border-indigo-800/40" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-indigo-650/40 border border-indigo-500/30" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-indigo-650 border border-indigo-400/35" />
                  </div>
                  <span>Focused</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Focus widgets & upload */}
        <div className="space-y-6">
          
          {/* Focus Timer Widget */}
          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-2xl" />
              <CardHeader className="pb-1.5 border-b border-slate-900/60 mb-2">
                <CardTitle>
                  <Clock className="text-indigo-400" size={16} />
                  <span>Focus Session</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FocusTimer />
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick PDF File Upload */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>
                  <UploadCloud className="text-indigo-400" size={16} />
                  <span>Textbooks Parser</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border border-dashed rounded-xl p-6.5 text-center transition-all cursor-pointer ${
                    dragActive
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : 'border-slate-800 bg-[#070b15]/30 hover:bg-[#070b15]/60'
                  }`}
                >
                  <UploadCloud size={28} className="mx-auto text-slate-650 mb-2.5" />
                  <span className="block text-xs font-bold text-slate-350">Drag & drop textbook here</span>
                  <span className="block text-[10px] text-slate-500 mt-1">PDF vectors up to 20MB</span>
                  
                  <input
                    type="file"
                    id="dashboard-file-upload-glow-2"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        addFile({
                          id: `f-${Date.now()}`,
                          name: file.name,
                          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                          uploadDate: "Just now",
                          summary: "AI summarizer generated details for the uploaded workspace asset.",
                          extractedConcepts: ["Data Schema", "Configuration", "Index"]
                        });
                      }
                    }}
                  />
                  <Button
                    variant="glass"
                    size="sm"
                    className="mt-4 text-[10px]"
                    onClick={() => document.getElementById('dashboard-file-upload-glow-2')?.click()}
                  >
                    Select PDF
                  </Button>
                </div>

                {/* Uploaded files summary */}
                {files.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-slate-900 pt-3.5">
                    <span className="text-[9px] font-bold text-slate-555 uppercase tracking-widest block mb-1.5">Workspace Files ({files.length})</span>
                    {files.slice(0, 2).map(file => (
                      <div
                        key={file.id}
                        onClick={() => setCurrentScreen('pdf')}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-955/40 border border-slate-900 hover:border-slate-800 cursor-pointer animate-float"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileText size={13} className="text-slate-500" />
                          <span className="text-[10px] font-bold text-slate-300 truncate">{file.name}</span>
                        </div>
                        <span className="text-[8px] text-slate-555 font-bold shrink-0">{file.size}</span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Gamified Leaderboard Card */}
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle>
                  <Flame className="text-amber-500" size={16} />
                  <span>Leaderboard - Top Scholars</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {[
                  { rank: 1, name: "Sophia Lin", xp: "4,820 XP", active: false },
                  { rank: 2, name: "Alex Mercer (You)", xp: `${userProgress.xp + 2840} XP`, active: true },
                  { rank: 3, name: "Marcus Aurelius", xp: "3,120 XP", active: false }
                ].map(schol => (
                  <div
                    key={schol.rank}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      schol.active
                        ? 'bg-indigo-655/15 border-indigo-500/25 text-indigo-300 font-bold shadow-sm'
                        : 'bg-slate-900/10 border-slate-900 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold">
                      <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-black text-[9px] border ${
                        schol.rank === 1 ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
                        schol.rank === 2 ? 'bg-indigo-600/20 border-indigo-500/20 text-indigo-400' : 'bg-slate-955 border-slate-900 text-slate-500'
                      }`}>
                        {schol.rank}
                      </span>
                      <span className="truncate">{schol.name}</span>
                    </div>
                    <span className="text-[10px] font-black">{schol.xp}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

        </div>

      </motion.div>

    </div>
  );
};
