import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Apple, Twitter, ChevronLeft } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

interface AuthProps {
  onBack: () => void;
  onSuccess: () => void;
  initialMode?: 'login' | 'signup';
}

export default function Auth({ onBack, onSuccess, initialMode = 'login' }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const getTitle = () => {
    if (mode === 'login') return 'Welcome Back';
    if (mode === 'signup') return 'Create Account';
    return 'Reset Password';
  };

  const getSubTitle = () => {
    if (mode === 'login') return 'Enter your credentials to access your financial dashboard.';
    if (mode === 'signup') return 'Join Finaci today and transform your financial future.';
    return 'Enter your details to receive a password reset link.';
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-12 px-4">
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onBack}
        className="absolute top-8 left-4 md:left-8 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
      >
        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
          <ChevronLeft className="w-4 h-4" />
        </div>
        <span className="text-sm font-medium tracking-wide">Back to Home</span>
      </motion.button>

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-display font-bold mb-3">
            {getTitle()}
          </h2>
          <p className="text-zinc-500 text-sm max-w-xs mx-auto">
            {getSubTitle()}
          </p>
        </div>

        <GlassCard className="p-10 shadow-[0_0_100px_-20px_rgba(0,166,153,0.15)] relative overflow-hidden">
          {/* Decorative Corner Glow */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-primary/10 blur-3xl rounded-full" />
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">
                {mode === 'forgot' ? 'Email or Phone No.' : 'Email Address'}
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-brand-primary transition-colors" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={mode === 'forgot' ? 'abc@gmail.com or +1 234...' : 'adc@gmail.com'}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary/50 transition-all font-sans"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-brand-primary transition-colors" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary/50 transition-all font-sans"
                  />
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex justify-end">
                <button 
                  onClick={() => setMode('forgot')}
                  className="text-[11px] font-bold text-zinc-500 hover:text-brand-primary transition-colors uppercase tracking-widest"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button 
              onClick={() => {
                // In a real app, perform validation/auth here
                onSuccess();
              }}
              className="w-full glass-button btn-primary py-4 flex items-center justify-center gap-2 group shadow-xl shadow-brand-primary/10"
            >
              <span className="font-bold uppercase tracking-widest text-xs">
                {mode === 'login' ? 'Login' : mode === 'signup' ? 'Get Started' : 'Reset Password'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {(mode !== 'forgot') && (
            <div className="mt-10 flex flex-col gap-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5" /></div>
                <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
                  <span className="bg-[#0b2424] px-4 text-zinc-600">Or continue with</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 h-12 glass-card flex items-center justify-center hover:bg-white/10 transition-colors p-0 rounded-xl">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-2.008 4.252-1.144 1.144-2.848 2.044-5.832 2.044-4.632 0-8.248-3.748-8.248-8.248s3.616-8.248 8.248-8.248c2.512 0 4.32 1 5.48 2.072l2.312-2.312c-1.928-1.848-4.52-3.008-7.792-3.008-6.14 0-11.232 4.964-11.232 11s5.092 11 11.232 11c3.568 0 6.136-1.176 8.356-3.484 2.124-2.124 2.896-5.112 2.896-7.512 0-.704-.056-1.392-.16-2.048h-11.092z"/></svg>
                </button>
                <button className="flex-1 h-12 glass-card flex items-center justify-center hover:bg-white/10 transition-colors p-0 rounded-xl">
                  <Apple className="w-5 h-5 fill-current" />
                </button>
              </div>
            </div>
          )}

          {mode === 'forgot' && (
            <div className="mt-8 text-center">
              <button 
                onClick={() => setMode('login')}
                className="text-[11px] font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest"
              >
                Return to Login
              </button>
            </div>
          )}
        </GlassCard>

        <div className="mt-8 text-center flex items-center justify-center gap-2">
          <span className="text-sm text-zinc-500 font-medium">
            {mode === 'signup' ? "Already have an account?" : "Don't have an account?"}
          </span>
          <button 
            onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
            className="text-sm font-bold text-brand-primary hover:text-white transition-colors"
          >
            {mode === 'signup' ? 'Login' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
}
