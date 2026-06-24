import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Mic, Volume2, Copy, Trash2, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../components/ui/Card';

export const AIChat: React.FC = () => {
  const {
    chatMessages,
    sendMessage,
    isStreaming,
    aiPersonality,
    setAiPersonality,
    setChatMessages
  } = useApp();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isStreaming]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const selectSuggestion = (text: string) => {
    sendMessage(text);
  };

  const handleCopy = (txt: string) => {
    navigator.clipboard.writeText(txt);
    // Simple modern confirmation
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-slate-200 text-xs px-4 py-2.5 rounded-xl shadow-xl z-50 animate-fade-in pointer-events-none';
    toast.innerText = 'Copied to clipboard';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  };

  const clearHistory = () => {
    setChatMessages([
      {
        id: 'm1',
        role: 'assistant',
        content: "History cleared. How can I help you study now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Custom parser to format bullet points, code blocks, and math
  const renderMessageContent = (content: string, codeSnippet?: { language: string; code: string }, mathExpr?: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed font-medium">
        {lines.map((line, i) => {
          if (line.startsWith('## ')) {
            return <h4 key={i} className="text-xs font-bold text-white tracking-wide mt-3 mb-1 uppercase">{line.replace('## ', '')}</h4>;
          }
          if (line.startsWith('### ')) {
            return <h5 key={i} className="text-[10px] font-bold text-white tracking-wide mt-2 mb-1 uppercase">{line.replace('### ', '')}</h5>;
          }
          // Bold matches
          let parsedLine = line;
          const boldRegex = /\*\*(.*?)\*\*/g;
          let match;
          const elements: React.ReactNode[] = [];
          let lastIdx = 0;

          while ((match = boldRegex.exec(line)) !== null) {
            if (match.index > lastIdx) {
              elements.push(line.substring(lastIdx, match.index));
            }
            elements.push(<strong key={match.index} className="text-indigo-400 font-bold">{match[1]}</strong>);
            lastIdx = boldRegex.lastIndex;
          }
          if (lastIdx < line.length) {
            elements.push(line.substring(lastIdx));
          }

          // Bullet points
          if (line.trim().startsWith('- ')) {
            return (
              <ul key={i} className="list-disc list-inside pl-2.5 text-xs text-slate-400 space-y-1">
                <li>{elements.length > 0 ? elements : line.replace('- ', '')}</li>
              </ul>
            );
          }

          return <p key={i} className="leading-relaxed text-slate-300">{elements.length > 0 ? elements : line}</p>;
        })}

        {/* Display mathematical LaTeX expression in a styled box */}
        {mathExpr && (
          <div className="my-3.5 p-3.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-center font-mono text-indigo-300 text-xs overflow-x-auto select-all shadow-[0_0_15px_rgba(99,102,241,0.1)]">
            {mathExpr}
          </div>
        )}

        {/* Render Code Blocks */}
        {codeSnippet && (
          <div className="my-3 rounded-xl border border-slate-800/80 overflow-hidden text-xs shadow-md">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/60 border-b border-slate-850 text-slate-400 font-semibold backdrop-blur-md">
              <span className="font-mono text-[9px] uppercase tracking-wider">{codeSnippet.language}</span>
              <button
                onClick={() => handleCopy(codeSnippet.code)}
                className="hover:text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer text-[9px]"
              >
                <Copy size={11} />
                <span>Copy code</span>
              </button>
            </div>
            <pre className="p-4 bg-slate-950/80 text-slate-300 font-mono text-[10.5px] overflow-x-auto leading-normal">
              <code>{codeSnippet.code}</code>
            </pre>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden text-left relative bg-slate-950">
      {/* Background aurora lights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/5 blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-3xl pointer-events-none z-0" />

      {/* Left panel: Context information & configuration */}
      <div className="w-64 border-r border-slate-900/60 p-5 flex flex-col justify-between shrink-0 hidden md:flex bg-slate-950/40 backdrop-blur-2xl relative z-10">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={13} className="text-indigo-400" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">AI Personality</span>
            </div>
            <div className="space-y-1.5">
              {(['Socratic', 'Enthusiastic', 'Scientific', 'Pragmatic'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setAiPersonality(p)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-300 cursor-pointer ${
                    aiPersonality === p
                      ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.1)]'
                      : 'border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  {p} Mode
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-900/60 pt-5">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Conversation Goals</span>
            <Card hoverEffect={false} className="p-3.5 bg-slate-900/30 border-slate-900/60 shadow-inner">
              <CardContent className="p-0">
                <span className="text-[10px] font-bold text-slate-200 block mb-1">Physics Exam Prep</span>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Currently reviewing energy boundary conditions. Ready to solve transmission coefficients.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <Button variant="danger" size="sm" onClick={clearHistory} leftIcon={<Trash2 size={13} />} className="py-2.5 w-full">
          Clear chat history
        </Button>
      </div>

      {/* Main chat window */}
      <div className="flex-1 flex flex-col justify-between relative z-10 bg-slate-950/20">
        
        {/* Floating gradient glow top */}
        <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#030712] to-transparent pointer-events-none z-10 opacity-80" />

        {/* Message scroll container */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
          <AnimatePresence initial={false}>
            {chatMessages.map((msg, index) => {
              const isAI = msg.role === 'assistant';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.25) }}
                  className={`flex gap-4.5 ${isAI ? 'justify-start' : 'justify-end'}`}
                >
                  {isAI && (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-lg shadow-indigo-500/10">
                      <Sparkles size={14} className="animate-pulse" />
                    </div>
                  )}
                  
                  <div className="space-y-2 max-w-xl text-left">
                    <div className={`p-4 rounded-2xl border transition-all duration-300 ${
                      isAI
                        ? 'bg-slate-900/40 border-slate-900/80 rounded-tl-none shadow-sm shadow-slate-950/20 backdrop-blur-md hover:border-slate-800'
                        : 'bg-gradient-to-tr from-indigo-600 to-indigo-700 border-indigo-500/20 text-white rounded-tr-none shadow-md shadow-indigo-600/10'
                    }`}>
                      {isAI ? (
                        renderMessageContent(msg.content, msg.codeSnippet, msg.mathExpr)
                      ) : (
                        <p className="text-xs leading-relaxed font-semibold text-white">{msg.content}</p>
                      )}
                    </div>
                    
                    <div className={`flex items-center gap-3 text-[9px] text-slate-500 font-bold px-2.5 ${
                      isAI ? 'justify-start' : 'justify-end'
                    }`}>
                      <span>{msg.timestamp}</span>
                      {isAI && (
                        <div className="flex gap-2">
                          <button onClick={() => handleCopy(msg.content)} className="hover:text-slate-300 transition-colors cursor-pointer" title="Copy text">
                            <Copy size={11} />
                          </button>
                          <button className="hover:text-slate-300 transition-colors cursor-pointer" title="Read Aloud">
                            <Volume2 size={11} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Render inline suggestions if available */}
                    {isAI && msg.suggestions && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => selectSuggestion(sug)}
                            className="px-3.5 py-1.5 rounded-xl border border-slate-900 text-[10px] font-semibold text-slate-300 bg-slate-900/30 hover:bg-indigo-650/10 hover:text-indigo-400 hover:border-indigo-500/20 transition-all duration-300 cursor-pointer select-none"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {!isAI && (
                    <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-bold flex items-center justify-center text-xs shrink-0 select-none">
                      AM
                    </div>
                  )}
                </motion.div>
              );
            })}

            {/* Streaming loader indicator */}
            {isStreaming && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 justify-start"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0 animate-pulse">
                  <Sparkles size={14} />
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-900 rounded-tl-none flex items-center gap-1.5 shadow-sm shadow-slate-950/20 backdrop-blur-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Input form */}
        <div className="p-5 border-t border-slate-900/60 bg-slate-950/40 backdrop-blur-xl relative z-20">
          <div className="max-w-3xl mx-auto flex items-center gap-2.5 bg-slate-900/30 border border-slate-900/80 rounded-2xl px-4.5 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.4)] focus-within:border-indigo-500/30 focus-within:shadow-[0_-10px_30px_rgba(0,0,0,0.4),0_0_20px_rgba(99,102,241,0.05)] transition-all duration-300">
            <Compass className="text-slate-500 shrink-0 cursor-pointer hover:text-indigo-400 transition-colors" size={17} />
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask Lumina to write notes, solve math formulas, or explain simply..."
              className="w-full bg-transparent border-none text-slate-200 text-xs focus:outline-none resize-none h-11 py-2 leading-relaxed font-medium placeholder-slate-500"
            />
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-xl hover:bg-slate-900 text-slate-400 hover:text-indigo-400 transition-all cursor-pointer">
                <Mic size={15} />
              </button>
              <Button
                variant="primary"
                onClick={handleSend}
                className="p-2.5 rounded-xl flex items-center justify-center shrink-0 shadow-md shadow-indigo-600/10 cursor-pointer"
                leftIcon={<Send size={13} />}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

