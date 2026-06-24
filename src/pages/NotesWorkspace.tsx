import React, { useState, useRef, useEffect } from 'react';
import { Plus, Search, Trash2, Edit3, Paintbrush, Sparkles, Heart, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

export const NotesWorkspace: React.FC = () => {
  const {
    notes,
    activeNoteId,
    setActiveNoteId,
    addNote,
    updateNote,
    deleteNote,
    addXp,
    addCoins
  } = useApp();

  const [activeTab, setActiveTab] = useState<'write' | 'canvas'>('write');
  const [search, setSearch] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Canvas Drawing States
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#818cf8');
  const [brushSize, setBrushSize] = useState(3);
  const lastX = useRef(0);
  const lastY = useRef(0);

  const activeNote = notes.find(n => n.id === activeNoteId) || null;

  // Auto-save simulation
  useEffect(() => {
    if (activeNote) {
      setIsSaving(true);
      const timer = setTimeout(() => {
        setIsSaving(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [activeNote?.content, activeNote?.title]);

  // Filter notes
  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const createNote = () => {
    addNote("Untitled Note", "General");
  };

  // AI options
  const handleAiAction = (actionType: 'explain' | 'summarize' | 'rewrite') => {
    if (!activeNote) return;
    setIsSaving(true);

    setTimeout(() => {
      let appendedContent = "";
      if (actionType === 'explain') {
        appendedContent = `\n\n### AI Simple Explanation\nQuantum tunneling describes how microscopic objects behave like ripples on water. When encountering a barrier (like a wall), the particle wave doesn't stop instantly. A tiny portion of the ripple leaks through, allowing the object to occasionally appear on the other side.`;
      } else if (actionType === 'summarize') {
        appendedContent = `\n\n### AI Summary\n- Wave mechanics allow particles to penetrate potential barriers $E < V_0$.\n- Wave amplitudes decay exponentially inside barriers.\n- Classical physics prevents transmission; quantum mechanics calculates transmission probabilities.`;
      } else if (actionType === 'rewrite') {
        appendedContent = `\n\n*Note rewritten for academic readability by Lumina AI.*`;
      }

      updateNote(activeNote.id, {
        content: activeNote.content + appendedContent
      });
      setIsSaving(false);
      addXp(80);
      addCoins(15);
    }, 1200);
  };

  // Canvas Handlers
  useEffect(() => {
    if (activeTab === 'canvas' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = brushSize;
      }
    }
  }, [activeTab]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    lastX.current = e.clientX - rect.left;
    lastY.current = e.clientY - rect.top;
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    ctx.beginPath();
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.moveTo(lastX.current, lastY.current);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();

    lastX.current = currentX;
    lastY.current = currentY;
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current && activeNote) {
      const dataUrl = canvasRef.current.toDataURL();
      updateNote(activeNote.id, { sketchData: dataUrl });
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (activeNote) {
      updateNote(activeNote.id, { sketchData: undefined });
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
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left p-6 h-[85vh] overflow-hidden"
    >
      {/* Drawer Panel - Col-Span-4 */}
      <motion.div variants={pageVariants} className="lg:col-span-4 flex flex-col h-full border-r border-slate-900/60 pr-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Notes Catalog</span>
          <Button variant="glass" size="sm" onClick={createNote} leftIcon={<Plus size={14} />} className="text-[10px] py-1.5 px-3 border-slate-850 hover:bg-slate-900/40">
            New Note
          </Button>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes catalog..."
            className="w-full bg-slate-900/35 border border-slate-900/80 focus:border-indigo-500/30 rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-slate-200 placeholder-slate-550 focus:outline-none transition-all duration-300"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {filteredNotes.map(n => (
            <div
              key={n.id}
              onClick={() => setActiveNoteId(n.id)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-300 flex justify-between items-start ${
                activeNoteId === n.id
                  ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 font-semibold shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                  : 'bg-slate-900/10 border-slate-900/60 text-slate-400 hover:bg-slate-900/45 hover:border-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="space-y-1.5 truncate w-full">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-black px-1.5 py-0.5 bg-slate-950 border border-slate-900 text-slate-500 rounded uppercase">
                    {n.category}
                  </span>
                  {n.isFavorite && <Heart size={10} className="text-red-500 fill-current animate-pulse" />}
                </div>
                <h4 className="text-xs truncate font-medium">{n.title}</h4>
                <span className="text-[9px] text-slate-500 font-semibold">{n.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Editor Space - Col-Span-8 */}
      <motion.div variants={pageVariants} className="lg:col-span-8 flex flex-col h-full space-y-4">
        {activeNote ? (
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* Header controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/60 pb-3.5">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                  className="bg-transparent border-none text-sm font-bold text-slate-100 focus:outline-none focus:ring-0 max-w-xs"
                />
                
                <span className="text-[9px] font-bold text-slate-500 flex items-center gap-1.5 uppercase">
                  <RefreshCw size={10} className={isSaving ? 'animate-spin text-indigo-400' : ''} />
                  {isSaving ? 'Saving...' : 'Draft Saved'}
                </span>
              </div>

              {/* Toolbar Toggles */}
              <div className="flex gap-2">
                <Button
                  variant={activeTab === 'write' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => setActiveTab('write')}
                  leftIcon={<Edit3 size={13} />}
                  className="text-[10px]"
                >
                  Write
                </Button>
                <Button
                  variant={activeTab === 'canvas' ? 'primary' : 'glass'}
                  size="sm"
                  onClick={() => setActiveTab('canvas')}
                  leftIcon={<Paintbrush size={13} />}
                  className="text-[10px]"
                >
                  Sketchpad
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  onClick={() => updateNote(activeNote.id, { isFavorite: !activeNote.isFavorite })}
                  leftIcon={<Heart size={13} className={activeNote.isFavorite ? 'text-red-500 fill-current' : 'text-slate-500'} />}
                  className="border-slate-850 hover:bg-slate-900/40"
                />
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteNote(activeNote.id)}
                  leftIcon={<Trash2 size={13} />}
                />
              </div>
            </div>

            {/* Editing Box */}
            <div className="flex-1 my-4 overflow-hidden relative">
              {activeTab === 'write' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                  <textarea
                    value={activeNote.content}
                    onChange={(e) => updateNote(activeNote.id, { content: e.target.value })}
                    placeholder="Write using Markdown syntax..."
                    className="w-full h-full p-4 bg-slate-950/40 border border-slate-900/80 rounded-2xl text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500/20 resize-none leading-relaxed text-slate-300 placeholder-slate-655"
                  />
                  <div className="w-full h-full p-4 bg-slate-900/10 border border-slate-900/80 rounded-2xl overflow-y-auto text-xs leading-relaxed text-slate-300 scroll-smooth">
                    <span className="text-[8px] uppercase font-bold tracking-widest text-slate-550 border-b border-slate-900 block mb-3 pb-1.5">Live Preview</span>
                    
                    {/* Rendered Preview Mock */}
                    <div className="space-y-3.5 pr-2 text-left font-medium">
                      {activeNote.content.split('\n').map((line, lIdx) => {
                        if (line.startsWith('# ')) return <h2 key={lIdx} className="text-sm font-bold text-indigo-400 mt-2 uppercase tracking-wide">{line.replace('# ', '')}</h2>;
                        if (line.startsWith('## ')) return <h3 key={lIdx} className="text-xs font-bold text-white mt-3 uppercase tracking-wide">{line.replace('## ', '')}</h3>;
                        if (line.startsWith('- ')) return <li key={lIdx} className="list-disc ml-3 text-[11px] text-slate-400">{line.replace('- ', '')}</li>;
                        if (line.includes('$$')) return <div key={lIdx} className="my-2.5 p-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-xl font-mono text-center overflow-x-auto text-[10px]">{line.replace(/\$\$/g, '')}</div>;
                        return <p key={lIdx} className="text-[11px] text-slate-400 leading-relaxed">{line}</p>;
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full w-full relative border border-slate-900/80 rounded-2xl overflow-hidden bg-slate-950/40">
                  {/* Canvas Controls */}
                  <div className="absolute top-3 left-3 z-10 flex gap-3.5 items-center p-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-850 shadow-lg">
                    <div className="flex gap-1.5">
                      {['#818cf8', '#c084fc', '#34d399', '#f87171', '#fbbf24', '#f3f4f6'].map(c => (
                        <button
                          key={c}
                          onClick={() => setBrushColor(c)}
                          className="w-4 h-4 rounded-full border border-white/5 transition-transform cursor-pointer hover:scale-110 active:scale-95"
                          style={{ backgroundColor: c, transform: brushColor === c ? 'scale(1.2)' : 'none' }}
                        />
                      ))}
                    </div>
                    <span className="w-px h-4 bg-slate-800" />
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={brushSize}
                      onChange={(e) => setBrushSize(Number(e.target.value))}
                      className="w-16 accent-indigo-500 cursor-pointer"
                    />
                    <Button variant="ghost" size="sm" className="text-[9px] font-bold py-1 px-2.5 text-slate-400 hover:text-slate-200" onClick={clearCanvas}>
                      Clear
                    </Button>
                  </div>

                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={400}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    className="w-full h-full cursor-crosshair block bg-[#030712]/40"
                  />
                </div>
              )}
            </div>

            {/* AI Action Overlay */}
            {activeTab === 'write' && (
              <div className="flex items-center gap-3 p-3 bg-indigo-500/[0.02] rounded-2xl border border-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.02)]">
                <span className="text-[9px] font-bold uppercase text-indigo-400 tracking-wider flex items-center gap-1.5">
                  <Sparkles size={13} className="text-indigo-400" />
                  Lumina Editor Tools:
                </span>
                <div className="flex gap-2">
                  <Button variant="glass" size="sm" className="text-[9px] py-1.5 px-3 border-slate-850 hover:bg-slate-900/40" onClick={() => handleAiAction('explain')}>
                    Explain Simply
                  </Button>
                  <Button variant="glass" size="sm" className="text-[9px] py-1.5 px-3 border-slate-850 hover:bg-slate-900/40" onClick={() => handleAiAction('summarize')}>
                    Format Summary
                  </Button>
                  <Button variant="glass" size="sm" className="text-[9px] py-1.5 px-3 border-slate-850 hover:bg-slate-900/40" onClick={() => handleAiAction('rewrite')}>
                    Polished Rewrite
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 border border-dashed rounded-2xl border-slate-900/60 p-6 text-center">
            <Edit3 size={28} className="mb-2.5 text-slate-600 animate-pulse" />
            <span className="text-xs font-bold text-slate-400">Select or create a study note to begin writing</span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
