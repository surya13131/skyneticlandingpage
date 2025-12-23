"use client";

import React, { useState } from 'react';
import { useRouter } from "next/navigation";// Change to "next/navigation" if using App Router
import { motion, AnimatePresence } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc'; // Google Icon from react-icons
import { 
  User, Mail, Briefcase, MessageSquare, X, Sparkles, Loader2 
} from 'lucide-react';

export default function JoinSkyneticFlow() {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'joining' | 'welcome'>('form');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('joining');
    
    // Simulate an API call delay
    setTimeout(() => {
      setStep('welcome');
    }, 2000);
  };

  const handleStartExploring = () => {
    // Navigates back to the landing page (home)
    router.push('/');
  };

  return (
    <div className="min-h-screen w-full bg-[#020617] flex items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        {step === 'form' || step === 'joining' ? (
          /* --- FORM & JOINING STEP --- */
          <motion.div
            key="form-step"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-md bg-[#0a0f1e]/80 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
          >
            <button className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
              <X size={20} />
            </button>

            <div className="flex flex-col items-center mb-8 text-center">
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center mb-4 border border-blue-500/30">
                <Sparkles size={24} className="text-blue-400" />
              </div>
              <h1 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">
                Join Skynetic
              </h1>
              <p className="text-gray-400 text-sm font-medium">
                Start your journey to landing your dream job
              </p>
            </div>

            {/* Google Icon imported from react-icons/fc */}
            <button disabled={step === 'joining'} className="w-full flex items-center justify-center gap-3 bg-white/[0.03] border border-white/10 hover:bg-white/[0.07] text-white py-3 rounded-xl font-bold transition-all mb-6 disabled:opacity-50">
              <FcGoogle size={22} />
              Continue with Google
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="h-px bg-white/10 flex-grow" />
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">or</span>
              <div className="h-px bg-white/10 flex-grow" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input required type="text" placeholder="Your Name" className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500/50 outline-none transition-all" />
              </div>

              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input required type="email" placeholder="Email Address" className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500/50 outline-none transition-all" />
              </div>

              <div className="relative">
                <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input required type="text" placeholder="Desired Role" className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500/50 outline-none transition-all" />
              </div>

              <div className="relative">
                <MessageSquare size={18} className="absolute left-4 top-4 text-gray-500" />
                <textarea placeholder="Tell us about yourself..." rows={3} className="w-full bg-white/[0.02] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:border-blue-500/50 outline-none transition-all resize-none" />
              </div>

              <button 
                type="submit"
                disabled={step === 'joining'}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all disabled:opacity-70"
              >
                {step === 'joining' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Joining...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Submit & Join
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          /* --- WELCOME VIEW (STEP: welcome) --- */
          <motion.div
            key="welcome-step"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-md bg-[#0a0f1e]/80 border border-white/10 rounded-3xl p-10 backdrop-blur-xl shadow-2xl text-center"
          >
            <button className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
              <X size={20} />
            </button>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.5)] border-4 border-white/10">
                <Sparkles size={40} className="text-white fill-white" />
              </div>
              
              <h1 className="text-3xl font-black text-white mb-3 tracking-tight">
                Welcome to Skynetic!
              </h1>
              <p className="text-blue-400 font-bold mb-8">
                You are now part of the future of job hunting.
              </p>

              <div className="w-full bg-white/[0.03] border border-white/5 rounded-2xl p-6 mb-8 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 rounded-full p-1 border-2 border-[#0a0f1e]">
                  <Sparkles size={12} className="text-white" />
                </div>
                <p className="text-gray-300 italic text-lg leading-relaxed">
                  &ldquo;You are not just joining a platform. You are joining a movement.&rdquo;
                </p>
              </div>

              <button 
                onClick={handleStartExploring}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2"
              >
                Start Exploring <Sparkles size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}