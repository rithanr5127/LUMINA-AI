import React, { useState } from 'react';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useApp } from '../context/AppContext';

export const AuthPage: React.FC = () => {
  const { setIsAuthenticated, setCurrentScreen } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('alex.mercer@academy.edu');
  const [password, setPassword] = useState('•••••••••');
  const [name, setName] = useState('Alex Mercer');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsAuthenticated(true);
      setCurrentScreen('dashboard');
    }, 1200);
  };

  const handleOAuth = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsAuthenticated(true);
      setCurrentScreen('dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen text-slate-100 bg-transparent flex flex-col justify-between p-6 relative">
      {/* Back button */}
      <div className="flex justify-start relative z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentScreen('landing')}
          leftIcon={<ArrowLeft size={14} />}
          className="text-slate-350 hover:text-white"
        >
          Back to landing
        </Button>
      </div>

      {/* Main Glass Form Container */}
      <div className="w-full max-w-sm mx-auto my-auto relative z-10">
        <Card hoverEffect={true} glow={true} className="p-8 bg-slate-950/40 border-white/[0.04] shadow-2xl relative">
          {/* Logo brand */}
          <div className="flex flex-col items-center mb-8 select-none">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-650/20 mb-3 animate-pulse">
              <Sparkles className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-[11px] text-slate-400 mt-1 font-semibold">
              {isLogin ? 'Enter credentials to enter Lumina' : 'Unlock the future of learning'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="glass-input w-full py-2.5 pl-9.5 pr-4 text-xs font-semibold"
                    placeholder="Enter your name"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input w-full py-2.5 pl-9.5 pr-4 text-xs font-semibold"
                  placeholder="name@university.edu"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Password</label>
                {isLogin && (
                  <button type="button" className="text-[9px] font-bold uppercase tracking-wider text-indigo-400 hover:underline">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input w-full py-2.5 pl-9.5 pr-10 text-xs font-semibold"
                  placeholder="Enter secure password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-550 hover:text-slate-400"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-4"
              isLoading={isLoading}
            >
              {isLogin ? 'Sign In' : 'Register'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6 select-none">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-900" />
            </div>
            <div className="relative flex justify-center text-[9px] uppercase tracking-widest font-black">
              <span className="bg-[#0b101f] px-3.5 text-slate-500 rounded border border-slate-900">Or continue with</span>
            </div>
          </div>

          {/* Social Sign In */}
          <div className="grid grid-cols-2 gap-3.5">
            <Button
              variant="glass"
              size="sm"
              className="py-2.5 hover:bg-slate-900/60"
              onClick={() => handleOAuth('google')}
              leftIcon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13a5.85 5.85 0 0 1-5.857-5.86 5.85 5.85 0 0 1 5.857-5.86c1.328 0 2.508.474 3.447 1.418l3.1-3.1A10.2 10.2 0 0 0 12.24 1.85C6.54 1.85 1.85 6.54 1.85 12.24s4.69 10.39 10.39 10.39c5.877 0 9.805-4.13 9.805-9.98 0-.616-.051-1.228-.154-1.82a130 130 0 0 0-9.656-.545z" />
                </svg>
              }
            >
              Google
            </Button>
            <Button
              variant="glass"
              size="sm"
              className="py-2.5 hover:bg-slate-900/60"
              onClick={() => handleOAuth('github')}
              leftIcon={
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.24 1.85C6.54 1.85 1.85 6.54 1.85 12.24c0 4.56 2.96 8.42 7.07 9.79.52.092.71-.22.71-.5 0-.25-.01-1.076-.01-1.956-2.89.623-3.5-1.247-3.5-1.247-.47-1.213-1.16-1.524-1.16-1.524-.94-.648.07-.635.07-.635 1.05.078 1.6 1.077 1.6 1.077.93 1.583 2.42 1.129 3.02.868.09-.675.36-1.129.66-1.39-2.31-.26-4.73-1.155-4.73-5.13 0-1.13.4-2.06 1.07-2.79-.11-.26-.46-1.32.1-2.75 0 0 .87-.286 2.85 1.065A9.8 9.8 0 0 1 12.24 7.6a9.8 9.8 0 0 1 2.6.35c1.98-1.35 2.85-1.064 2.85-1.064.56 1.43.21 2.49.1 2.75.67.73 1.07 1.66 1.07 2.79 0 3.987-2.43 4.867-4.74 5.122.37.32.7.957.7 1.93 0 1.392-.01 2.513-.01 2.86 0 .285.19.6.72.496A9.9 9.9 0 0 0 22.63 12.24c0-5.7-4.69-10.39-10.39-10.39z" clipRule="evenodd" />
                </svg>
              }
            >
              GitHub
            </Button>
          </div>

          <div className="mt-8 text-center text-[10.5px] font-semibold text-slate-500 select-none">
            {isLogin ? "New to Lumina? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors"
            >
              {isLogin ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="text-center text-[10px] text-slate-550 font-bold relative z-10 select-none">
        &copy; 2026 Lumina Inc. All rights reserved.
      </div>
    </div>
  );
};
