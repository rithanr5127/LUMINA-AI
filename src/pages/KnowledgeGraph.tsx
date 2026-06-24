import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Compass, Lock, BookOpen, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { KnowledgeNode } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const KnowledgeGraph: React.FC = () => {
  const { knowledgeNodes, setCurrentScreen, sendMessage } = useApp();
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('p2');

  // SVG transform viewport states
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  const activeNode = knowledgeNodes.find(n => n.id === selectedNodeId) || null;

  const categoryColors = {
    'Physics': 'stroke-indigo-400 fill-indigo-500/10 text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
    'Math': 'stroke-purple-400 fill-purple-500/10 text-purple-400 bg-purple-500/10 border-purple-500/25',
    'Computer Science': 'stroke-cyan-400 fill-cyan-500/10 text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
    'General': 'stroke-slate-400 fill-slate-500/10 text-slate-400 bg-slate-500/10 border-slate-700/25'
  };

  const statusColors = {
    'mastered': 'stroke-emerald-400 fill-emerald-500/10 border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
    'learning': 'stroke-amber-400 fill-amber-500/10 border-amber-500/20 bg-amber-500/10 text-amber-400',
    'locked': 'stroke-slate-800 fill-slate-950/80 border-slate-900 bg-slate-950 text-slate-500'
  };

  const handleZoom = (type: 'in' | 'out' | 'reset') => {
    if (type === 'in') setZoom(prev => Math.min(prev + 0.15, 2.5));
    else if (type === 'out') setZoom(prev => Math.max(prev - 0.15, 0.5));
    else {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  };

  const startPanHandler = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsPanning(true);
    setStartPan({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const panHandler = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isPanning) return;
    setPan({
      x: e.clientX - startPan.x,
      y: e.clientY - startPan.y
    });
  };

  const endPanHandler = () => {
    setIsPanning(false);
  };

  const handleNodeClick = (node: KnowledgeNode) => {
    if (node.status === 'locked') {
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
      toast.innerText = "This topic is locked. Master prerequisites first!";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2500);
      return;
    }
    setSelectedNodeId(node.id);
  };

  const triggerStudyNode = () => {
    if (!activeNode) return;
    sendMessage(`Explain the core principles of ${activeNode.label} and how it applies to my syllabus.`);
    setCurrentScreen('chat');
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
      {/* Graph Area - Col-Span-8 */}
      <motion.div variants={pageVariants} className="lg:col-span-8 h-full flex flex-col justify-between border border-slate-900/60 rounded-2xl overflow-hidden bg-slate-950/40 backdrop-blur-md relative select-none shadow-lg">
        {/* Background Dot Grid for visual graph feel */}
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

        {/* Navigation / controls info */}
        <div className="absolute top-4 left-4 z-10 flex gap-1 p-1 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-850 shadow-lg">
          <Button variant="ghost" className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 rounded-lg cursor-pointer" onClick={() => handleZoom('in')} title="Zoom In"><ZoomIn size={14} /></Button>
          <Button variant="ghost" className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 rounded-lg cursor-pointer" onClick={() => handleZoom('out')} title="Zoom Out"><ZoomOut size={14} /></Button>
          <Button variant="ghost" className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 rounded-lg cursor-pointer" onClick={() => handleZoom('reset')} title="Reset View"><Maximize2 size={14} /></Button>
        </div>

        <div className="absolute top-4 right-4 z-10 text-[9px] uppercase font-bold tracking-widest text-slate-400 bg-slate-900/90 backdrop-blur-md border border-slate-850 py-1.5 px-3.5 rounded-xl flex items-center gap-1.5">
          <Compass size={11} className="text-indigo-400 animate-spin" />
          <span>Drag to pan • Click node</span>
        </div>

        {/* Core Interactive SVG Graph */}
        <svg
          onMouseDown={startPanHandler}
          onMouseMove={panHandler}
          onMouseUp={endPanHandler}
          onMouseLeave={endPanHandler}
          className="w-full h-full cursor-grab active:cursor-grabbing bg-transparent"
        >
          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`} className="transition-transform duration-100 ease-out">
            {/* Draw connection lines first */}
            {knowledgeNodes.map(node => {
              return node.connections.map(targetId => {
                const target = knowledgeNodes.find(n => n.id === targetId);
                if (!target) return null;
                
                const isLineActive = (node.status !== 'locked' && target.status !== 'locked');

                return (
                  <line
                    key={`${node.id}-${targetId}`}
                    x1={node.x}
                    y1={node.y}
                    x2={target.x}
                    y2={target.y}
                    className={`stroke-2 transition-all duration-300 ${
                      isLineActive ? 'stroke-indigo-500/40' : 'stroke-slate-900'
                    }`}
                    style={isLineActive ? { strokeDasharray: "4 4" } : undefined}
                  />
                );
              });
            })}

            {/* Draw nodes */}
            {knowledgeNodes.map(node => {
              const isSelected = selectedNodeId === node.id;
              const isLearning = node.status === 'learning';
              const isLocked = node.status === 'locked';

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer group"
                  onClick={() => handleNodeClick(node)}
                >
                  {/* Glowing bubble for selected node */}
                  {isSelected && (
                    <circle
                      r="28"
                      className="fill-none stroke-indigo-500/20 stroke-[2px] animate-pulse"
                    />
                  )}

                  {/* Node Circle */}
                  <circle
                    r={node.type === 'core' ? 22 : node.type === 'sub' ? 17 : 13}
                    className={`transition-all duration-300 stroke-2 ${
                      isLocked ? 'stroke-slate-800 fill-slate-950/90' :
                      isLearning ? 'stroke-amber-400/80 fill-amber-500/10 animate-pulse' :
                      categoryColors[node.category].split(' ')[0] + ' ' + categoryColors[node.category].split(' ')[1]
                    } group-hover:stroke-indigo-400 group-hover:fill-indigo-500/5`}
                  />

                  {/* Lock Indicator */}
                  {isLocked && (
                    <g transform="translate(-4.5, -4.5)">
                      <Lock size={9} className="text-slate-600 fill-none" />
                    </g>
                  )}

                  {/* Node Label Text */}
                  <text
                    y={node.type === 'core' ? 36 : 30}
                    textAnchor="middle"
                    className={`text-[9px] font-bold tracking-tight transition-all duration-300 select-none ${
                      isSelected ? 'fill-indigo-400 scale-105 font-extrabold' :
                      isLocked ? 'fill-slate-655' : 'fill-slate-400 group-hover:fill-indigo-400'
                    }`}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Legend */}
        <div className="p-4.5 border-t border-slate-900/60 bg-slate-900/10 backdrop-blur-md flex gap-4 text-[9px] font-bold text-slate-500 relative z-10">
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500/10 border border-indigo-500/20" /> Mastered</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500/15 border border-amber-500/25" /> Focus</div>
          <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-900" /> Locked</div>
        </div>
      </motion.div>

      {/* Details Box - Col-Span-4 */}
      <motion.div variants={pageVariants} className="lg:col-span-4 h-full flex flex-col justify-start">
        {activeNode ? (
          <Card glow className="h-full flex flex-col justify-between bg-slate-950/40 border-slate-900/60 shadow-lg">
            <div className="space-y-6">
              <CardHeader className="border-b border-slate-900/60 pb-3.5">
                <CardTitle>
                  <BookOpen className="text-indigo-400" size={15} />
                  <span>Topic Syllabus Node</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 text-left">
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide uppercase leading-tight">{activeNode.label}</h3>
                  <div className="flex gap-2 mt-2.5">
                    <span className={`text-[8.5px] font-bold px-2.5 py-0.5 rounded-lg border uppercase ${categoryColors[activeNode.category].split(' ').slice(2).join(' ')}`}>
                      {activeNode.category}
                    </span>
                    <span className={`text-[8.5px] font-bold px-2.5 py-0.5 rounded-lg border uppercase ${statusColors[activeNode.status].split(' ').slice(3).join(' ')}`}>
                      {activeNode.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-400 font-medium">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Theoretical Abstract</span>
                  <p className="leading-relaxed text-slate-400">
                    {activeNode.label === 'Quantum Tunneling'
                      ? "A foundational physics topic analyzing how small particle wavefunctions leak through finite square boundaries. Prerequisites include Wave Mechanics."
                      : activeNode.label === 'Eigenvalues & Vectors'
                      ? "Fundamental matrix mapping operations. Required to diagonalize transformations and resolve Principal Component structures."
                      : "Generative topics mapping concepts related to neural structures, optimization coordinates, and cognitive metrics."}
                  </p>
                </div>
              </CardContent>
            </div>

            <Button
              variant="primary"
              className="w-full mt-6 flex items-center justify-center gap-2 py-3"
              onClick={triggerStudyNode}
              leftIcon={<Sparkles size={14} />}
            >
              Review with AI Tutor
            </Button>
          </Card>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-550 border border-dashed rounded-2xl border-slate-900 p-6 text-center text-xs font-bold">
            Select an active node inside the map to expand connections
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
