import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, BrainCircuit, FileSearch, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StudyFile } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const PDFLearning: React.FC = () => {
  const { files, addFile, addXp, addCoins, setQuizzes, setFlashcards } = useApp();
  const [selectedFile, setSelectedFile] = useState<StudyFile | null>(files[0] || null);
  const [dragActive, setDragActive] = useState(false);

  const [activeAction, setActiveAction] = useState<'summary' | 'concepts' | 'quiz' | 'flashcards'>('summary');
  const [isProcessing, setIsProcessing] = useState(false);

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
      const file = e.dataTransfer.files[0];
      const newFile: StudyFile = {
        id: `f-${Date.now()}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: "Just now",
        summary: "This document contains notes and formulas analyzing matrix equations, vector space bases, kernels, and vector norms.",
        extractedConcepts: ["Matrix Equation", "Basis Vectors", "Vector Norm", "Kernel Subspace"]
      };
      addFile(newFile);
      setSelectedFile(newFile);
    }
  };

  const runAiExtraction = (actionType: 'summary' | 'concepts' | 'quiz' | 'flashcards') => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setActiveAction(actionType);

    setTimeout(() => {
      setIsProcessing(false);
      addXp(120);
      addCoins(20);

      if (actionType === 'quiz') {
        setQuizzes(prev => [
          {
            id: `q-gen-${Date.now()}`,
            question: `Which concept best explains the transmission bounds of ${selectedFile.name}?`,
            options: ["Zero boundary transmission", "Decaying wave probability density", "Classical particle bouncing", "Infinite potential height"],
            correctAnswer: 1,
            explanation: "Decaying wave states define transmission probabilities across narrow potential barrier regions.",
            difficulty: "medium"
          },
          ...prev
        ]);
        
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
        toast.innerText = "Quiz compiled! Check 'Practice Hub' to solve.";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
      } else if (actionType === 'flashcards') {
        setFlashcards(prev => [
          {
            id: `fc-gen-${Date.now()}`,
            question: `Core concept from ${selectedFile.name}: What is the standard boundary coefficient?`,
            answer: "It describes the wave amplitude ratio between transmitted and incident wave functions.",
            subject: "Physics",
            difficulty: "medium",
            box: 1,
            nextReview: "Tomorrow"
          },
          ...prev
        ]);

        const toast = document.createElement('div');
        toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
        toast.innerText = "Flashcards compiled! Check your 'Revision Deck'.";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
      }
    }, 1500);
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
      
      {/* File Drawer - Col-Span-4 */}
      <motion.div variants={pageVariants} className="lg:col-span-4 space-y-6">
        {/* Upload Container */}
        <Card className="bg-slate-950/40 border-slate-900/60 shadow-lg">
          <CardHeader>
            <CardTitle>
              <UploadCloud className="text-indigo-400" size={15} />
              <span>PDF Archives</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border border-dashed rounded-xl p-6 text-center transition-all duration-300 cursor-pointer ${
                dragActive 
                  ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                  : 'border-slate-800 bg-slate-900/10 hover:border-slate-700/80'
              }`}
            >
              <UploadCloud size={28} className="mx-auto text-slate-500 mb-2.5 animate-pulse" />
              <span className="block text-[11px] font-bold text-slate-300">Drop textbooks PDF here</span>
              <span className="block text-[9px] text-slate-500 mt-1">or drag and drop directly</span>
              <input
                type="file"
                id="pdf-view-upload-glow"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const file = e.target.files[0];
                    const newFile: StudyFile = {
                      id: `f-${Date.now()}`,
                      name: file.name,
                      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
                      uploadDate: "Just now",
                      summary: "AI summarizer generated details for the uploaded file workspace.",
                      extractedConcepts: ["Abstract Syntax", "Lexical Token", "Data Structure"]
                    };
                    addFile(newFile);
                    setSelectedFile(newFile);
                  }
                }}
              />
              <Button
                variant="glass"
                size="sm"
                className="mt-4 text-[9px] py-1.5 px-3.5 border-slate-850 hover:bg-slate-900/60"
                onClick={() => document.getElementById('pdf-view-upload-glow')?.click()}
              >
                Browse Files
              </Button>
            </div>

            {/* List of files */}
            <div className="mt-6 space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Index Files</span>
              <div className="space-y-1.5">
                {files.map(file => (
                  <div
                    key={file.id}
                    onClick={() => setSelectedFile(file)}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-300 ${
                      selectedFile?.id === file.id
                        ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 font-semibold shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                        : 'bg-slate-900/20 border-slate-900/60 text-slate-400 hover:bg-slate-900/50 hover:border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <FileText size={14} className={selectedFile?.id === file.id ? 'text-indigo-400' : 'text-slate-500'} />
                      <span className="text-xs truncate font-medium">{file.name}</span>
                    </div>
                    <span className="text-[9px] text-slate-500 font-bold shrink-0">{file.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Interactive PDF Reader Workspace - Col-Span-8 */}
      <motion.div variants={pageVariants} className="lg:col-span-8 space-y-6">
        {selectedFile ? (
          <div className="space-y-6">
            {/* Visual Book Reader Wrapper */}
            <div className="bg-[#0b101f]/20 border border-slate-900/80 backdrop-blur-xl p-5.5 rounded-2xl relative shadow-xl">
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-slate-900/60 pb-3 mb-4.5">
                <div className="flex items-center gap-2.5">
                  <FileSearch className="text-indigo-400" size={15} />
                  <span className="text-xs font-bold text-slate-200 truncate max-w-sm">{selectedFile.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Document Previewer</span>
                </div>
              </div>

              {/* Fake PDF Page View */}
              <div className="bg-slate-950/40 p-6 rounded-xl border border-slate-900/60 h-72 flex flex-col justify-between overflow-y-auto leading-relaxed relative shadow-inner">
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-sm border border-slate-800 text-slate-400 rounded-lg text-[8px] font-bold tracking-wider">
                  Page 1 of 12
                </div>
                <div className="space-y-3.5 text-left pr-12">
                  <h3 className="text-xs font-bold text-white border-b border-slate-900 pb-2 uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles size={11} className="text-indigo-400" />
                    Section 1.1: Core Formalisms
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    This document summarizes physical bounds and state probabilities. Under normal configurations, the barrier transmission rate $T$ is mathematically linked to energy conservation metrics. If energy inputs fall below core potentials, classical frameworks fail to represent real distributions.
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    {"Let \\( \\psi(x) \\) specify wavefunction coordinates in real bounds. Transmission rates reduce according to potential width formulas, which can be plotted along decaying curves."}
                  </p>
                </div>
                <div className="text-center text-[9px] text-slate-500 font-bold uppercase tracking-wider pt-6 border-t border-slate-900/40 mt-4">
                  --- Choose AI tool utilities below to index ---
                </div>
              </div>
            </div>

            {/* AI Utilities Panel */}
            <Card glow className="bg-slate-950/40 border-slate-900/60">
              <CardHeader className="flex flex-wrap gap-2 pb-2">
                <Button
                  variant={activeAction === 'summary' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => runAiExtraction('summary')}
                  className="text-[10px]"
                >
                  AI Abstract Summary
                </Button>
                <Button
                  variant={activeAction === 'concepts' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => runAiExtraction('concepts')}
                  className="text-[10px]"
                >
                  Extract Concepts
                </Button>
                <Button
                  variant={activeAction === 'quiz' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => runAiExtraction('quiz')}
                  className="text-[10px]"
                >
                  Generate Quiz
                </Button>
                <Button
                  variant={activeAction === 'flashcards' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => runAiExtraction('flashcards')}
                  className="text-[10px]"
                >
                  Generate Flashcards
                </Button>
              </CardHeader>
              
              <CardContent className="border-t border-slate-900/80 pt-4.5 h-48 flex flex-col justify-start relative bg-slate-900/10 rounded-b-2xl">
                <AnimatePresence mode="wait">
                  {isProcessing ? (
                    <motion.div 
                      key="processing"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="my-auto flex flex-col items-center justify-center gap-3 w-full"
                    >
                      <div className="w-6 h-6 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest animate-pulse">Lumina parser indexing nodes...</span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key={activeAction}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-3.5 text-left w-full"
                    >
                      {activeAction === 'summary' && (
                        <div className="space-y-2">
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                            <BrainCircuit size={13} className="text-indigo-400" />
                            Abstract Synthesized Summary
                          </span>
                          <p className="text-xs text-slate-300 leading-relaxed font-medium">
                            {selectedFile.summary || "Summary compiled successfully."}
                          </p>
                        </div>
                      )}

                      {activeAction === 'concepts' && (
                        <div className="space-y-3">
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Extracted Theoretical Concepts</span>
                          <div className="flex flex-wrap gap-2.5">
                            {(selectedFile.extractedConcepts || ["Quantum State", "Transmission Coefficient"]).map((concept, idx) => (
                              <motion.span
                                key={idx}
                                whileHover={{ scale: 1.03 }}
                                className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/15 text-[10px] font-bold text-indigo-400 select-all shadow-sm hover:bg-indigo-500/15 transition-all cursor-pointer"
                              >
                                {concept}
                              </motion.span>
                            ))}
                          </div>
                        </div>
                      )}

                      {(activeAction === 'quiz' || activeAction === 'flashcards') && (
                        <div className="my-auto flex flex-col items-center justify-center text-center gap-2.5 p-4">
                          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-md">
                            <CheckCircle2 size={18} />
                          </div>
                          <span className="text-xs font-bold text-slate-200">
                            {activeAction === 'quiz' ? 'AI Quiz generated successfully!' : 'AI Flashcards generated successfully!'}
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            Go to the sidebar and open target practice hubs.
                          </span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="h-96 flex items-center justify-center border border-dashed rounded-2xl border-slate-900 text-slate-550 text-xs font-bold">
            Please upload or select a PDF textbook to initialize the study deck.
          </div>
        )}
      </motion.div>

    </motion.div>
  );
};
