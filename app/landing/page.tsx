"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Check,
  X,
  ArrowRight,
  Star,
  Plus,
  Minus,
  Search,
  Cpu,
  ShieldCheck,
  Zap,
  Send,
  MessageSquare,
  Globe,
  MousePointer2,
  Sparkles,
  Code2,

  // ✅ ADD THESE
  Twitter,
  Linkedin,
  Github,
  Dribbble,
} from "lucide-react";


/**
 * --- NEURAL BACKGROUND COMPONENT ---
 * High-performance canvas animation for the "Movable Blue Lines" effect.
 * Reacts to window resizing and provides a fluid, non-static backdrop.
 */
const NeuralBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; vx: number; vy: number }[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      particles = [];
      const particleCount = Math.min(Math.floor(window.innerWidth / 20), 100);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(59, 130, 246, 0.12)";
      ctx.fillStyle = "rgba(59, 130, 246, 0.3)";

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 170) {
            ctx.lineWidth = 1 - dist / 170;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    draw();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-70" />;
};

/**
 * --- CUSTOM HOVER BUTTON ---
 * Features a glowing pulse and a spring-based scale effect.
 */
const GlowButton = ({ children, className, variant = "primary" }: any) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`relative group px-10 py-4 rounded-full font-black text-lg transition-all duration-300 overflow-hidden ${
        variant === "primary" 
        ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
        : "bg-white/5 border border-white/10 hover:bg-white/10"
      } ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
      />
    </motion.button>
  );
};

export default function SkyneticLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activePlan, setActivePlan] = useState<string>("Premium");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  const scaleProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.12 } }
  };

  return (
    <div className="bg-[#020617] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <NeuralBackground />

      {/* --- SCROLL PROGRESS BAR --- */}
      <motion.div 
        style={{ scaleX: scaleProgress }} 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-400 origin-left z-[100]" 
      />
      
      {/* 1. NAVIGATION */}
      <nav className="fixed w-full z-[90] bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Code2 size={18} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">SKYNETIC</span>
          </motion.div>
          
          <div className="hidden md:flex gap-10 text-[13px] uppercase tracking-widest font-bold text-gray-400">
            {['Home', 'About', 'Numbers', 'Features', 'Pricing', 'Contact'].map((item, idx) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                whileHover={{ color: "#60a5fa", y: -1 }}
                className="transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Zap size={18} className="text-yellow-500 animate-pulse hidden sm:block" />
          <motion.div
  whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(37,99,235,0.5)" }}
  whileTap={{ scale: 0.95 }}
  className="inline-block"
>
  <Link href="/signin" passHref>
    <button className="bg-blue-600 px-7 py-2.5 rounded-full text-xs font-black uppercase tracking-tighter shadow-lg shadow-blue-500/20">
      Join Skynetic
    </button>
  </Link>
</motion.div>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* 2. HERO SECTION */}
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
          {/* Parallax Ghost Text */}
          <motion.div 
            style={{ x: mousePosition.x * -2, y: mousePosition.y * -2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-[0.03] select-none pointer-events-none"
          >
              <h1 className="text-[30vw] font-black leading-none tracking-tighter">SKYNETIC</h1>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer} 
            initial="initial" 
            whileInView="whileInView" 
            viewport={{ once: true }} 
            className="text-center z-10"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold mb-10 uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <Sparkles size={14} className="animate-spin-slow" /> AI-Powered Career Platform
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-7xl md:text-9xl font-black mb-6 tracking-tighter italic bg-gradient-to-b from-white via-white to-blue-900/40 bg-clip-text text-transparent drop-shadow-2xl">
              SKYNETIC
            </motion.h1>

            <motion.h2 variants={fadeInUp} className="text-4xl md:text-7xl font-bold mb-10 tracking-tight max-w-5xl mx-auto leading-[1.1]">
              Land Your Dream <span className="text-blue-500 relative">Developer Job
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: 1, duration: 1.2 }}
                  className="absolute -bottom-2 left-0 h-1.5 bg-blue-500/30 rounded-full"
                />
              </span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-14 leading-relaxed font-medium">
              Stop sending 50+ applications into the void. Our AI gets you in front of the right companies—fast.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
 <Link href="/signin" passHref>
                  <GlowButton>Join Skynetic <ArrowRight size={20} /></GlowButton>
  </Link>
              <GlowButton variant="secondary">View Features</GlowButton>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-20 flex flex-wrap justify-center gap-12 text-sm text-gray-500">
               <div className="flex items-center gap-3 group">
                  <div className="flex text-yellow-500 gap-1 group-hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.5)] transition-all">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <span className="font-black text-white text-base">4.8/5</span> 
                  <span className="opacity-50 font-bold uppercase text-[10px] tracking-widest">from beta users</span>
               </div>
               <div className="flex items-center gap-3">
                  <span className="text-blue-400 font-black text-2xl underline decoration-blue-500/40 underline-offset-8 transition-all hover:text-blue-300">89%</span> 
                  <span className="opacity-50 font-bold uppercase text-[10px] tracking-widest max-w-[140px] text-left leading-tight">land interviews in first week</span>
               </div>
            </motion.div>
          </motion.div>

          {/* Dynamic Scroll Prompt */}
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute bottom-10 flex flex-col items-center gap-4 opacity-40 group cursor-pointer"
          >
              <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
                <motion.div className="w-1 h-2 bg-blue-500 rounded-full" animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
              </div>
              <span className="text-[9px] uppercase tracking-[0.5em] font-black group-hover:text-blue-400 transition-colors">Explore System</span>
          </motion.div>
        </section>

        {/* 3. REBUILDING SYSTEM (STATS) */}
        <section id="numbers" className="py-32 relative overflow-hidden border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.9 }}
              className="relative z-10"
            >
              <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-[11px] mb-6 block drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">
                Break the mold
              </span>
              <h2 className="text-5xl md:text-7xl font-black mt-4 mb-10 leading-[0.95] tracking-tighter">
                Rebuilding the <br /> system for <br />
                <span className="text-blue-500 italic drop-shadow-xl underline decoration-blue-500/10">developers who ship</span>
              </h2>
              <div className="space-y-8 text-gray-400 text-xl leading-relaxed font-medium max-w-xl">
                <p className="border-l-4 border-blue-600 pl-8 py-2">
                  Skynetic is the anti-job board — built for developers who move fast, think clearly, and execute without permission.
                </p>
                <p className="opacity-60 text-lg">
                  We back the 80% who'd rather ship code than talk about them in another cover letter. This is where your next job gets sealed — not delayed.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-10 mt-20">
                {[
                  { val: "1247+", label: "Developers" },
                  { val: "156+", label: "Interviews" },
                  { val: "3", label: "Days to hire" }
                ].map((stat, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.05 }} className="cursor-default">
                    <h3 className="text-5xl font-black text-blue-500 tracking-tighter mb-2">{stat.val}</h3>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest opacity-70">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              style={{ rotateY: mousePosition.x * 0.4, rotateX: mousePosition.y * -0.4 }}
              className="relative aspect-square bg-[#0a0f1e]/80 rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] group overflow-hidden flex items-center justify-center perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent group-hover:opacity-100 opacity-40 transition-opacity duration-1000" />
              <div className="absolute inset-0 border-[20px] border-white/[0.02] m-10 rounded-2xl" />
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ duration: 5, repeat: Infinity }}
                className="text-gray-800 font-black text-[12vw] select-none tracking-[0.2em] opacity-40 group-hover:text-blue-500/20 transition-colors duration-700"
              >
                SHIP
              </motion.div>
              {/* Floating Code Decorations */}
              <div className="absolute top-10 right-10 text-blue-500 font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">{"{ code: 'verified' }"}</div>
              <div className="absolute bottom-10 left-10 text-blue-500 font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">{"[ interview: 'passed' ]"}</div>
            </motion.div>
          </div>
        </section>

        {/* 4. CAPABILITIES */}
        <section id="about" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fadeInUp} className="mb-28 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-4 leading-none uppercase">Capabilities</h2>
                <p className="text-gray-500 text-2xl font-black tracking-widest uppercase opacity-40 italic">/ What we bring to the table</p>
              </div>
              <div className="h-px bg-white/10 flex-grow mb-4 hidden lg:block" />
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-x-24 gap-y-20">
              {[
                { id: '01', title: 'Get Verified', desc: 'Take our 10-minute technical assessment. No BS, no exaggerations—just real skills verified by our AI system.' },
                { id: '02', title: 'AI Finds Matches', desc: 'Our AI analyzes 1,000+ jobs and shows you only the 8 that actually fit your skills, experience, and career goals.' },
                { id: '03', title: 'Practice Like a Pro', desc: 'Get personalized interview prep. Our AI adapts to your weak spots and makes you interview-ready in days, not weeks.' },
                { id: '04', title: 'Apply & Land', desc: 'Smart applications go out with perfect timing. No spam, no burnout, just results that get you hired.' }
              ].map((item) => (
                <motion.div 
                  key={item.id} 
                  variants={fadeInUp} 
                  initial="initial" 
                  whileInView="whileInView"
                  className="group relative pt-12 border-t border-white/5 overflow-hidden"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: -5 }}
                    className="absolute -right-6 -top-6 text-[10rem] font-black text-white/[0.01] pointer-events-none group-hover:text-blue-500/[0.03] transition-all duration-700"
                  >
                    {item.id}
                  </motion.div>
                  <span className="text-blue-500 font-black text-sm mb-6 block group-hover:translate-x-2 transition-transform tracking-[0.4em] uppercase font-mono">
                    System Component // {item.id}
                  </span>
                  <h3 className="text-3xl font-black mb-6 group-hover:text-blue-400 transition-colors tracking-tight">{item.title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed font-medium group-hover:text-gray-300 transition-colors duration-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. THE TRANSFORMATION (COMPARISON) */}
        <section className="py-32 relative bg-white/[0.01] overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <motion.h2 {...fadeInUp} className="text-6xl md:text-8xl font-black text-center mb-28 italic tracking-tighter uppercase leading-[0.85]">
              The <br /> <span className="text-blue-500">Transformation</span>
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-stretch perspective-1000">
              <motion.div 
                whileHover={{ rotateX: 2, rotateY: -2, y: -10 }}
                className="p-12 rounded-[3rem] bg-[#0a0f1e] border border-white/5 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              >
                <div className="flex items-center gap-5 mb-14 border-b border-white/5 pb-8">
                  <div className="bg-red-500/10 p-4 rounded-2xl text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]"><X size={32} /></div>
                  <h3 className="text-3xl font-black tracking-tight">Without <br /> Skynetic</h3>
                </div>
                <ul className="space-y-8 text-gray-500 font-bold text-lg">
                   {['Send 50+ generic applications', 'Wait 14 days for first response', '5% response rate', 'Guessing what recruiters want', 'Burnout from endless rejections'].map((txt, i) => (
                     <li key={i} className="flex gap-5 items-start">
                       <X size={20} className="text-red-500/50 mt-1 shrink-0" /> 
                       <span className="opacity-80 group-hover:opacity-100 transition-opacity">{txt}</span>
                     </li>
                   ))}
                </ul>
              </motion.div>
              
              <motion.div 
                whileHover={{ rotateX: -2, rotateY: 2, y: -10 }}
                className="p-12 rounded-[3rem] bg-blue-600/[0.04] border-2 border-blue-500 shadow-[0_0_60px_rgba(37,99,235,0.25)] relative backdrop-blur-xl"
              >
                <div className="flex items-center gap-5 mb-14 border-b border-blue-500/20 pb-8">
                  <div className="bg-blue-500/20 p-4 rounded-2xl text-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.4)]"><Check size={32} /></div>
                  <h3 className="text-3xl font-black tracking-tight">With <br /> Skynetic</h3>
                </div>
                <ul className="space-y-8 font-black text-white text-lg">
                   {['Send 8 targeted applications', 'First interview in 3 days', '47% response rate', 'AI knows exactly what they need', 'Smart pacing prevents burnout'].map((txt, i) => (
                     <li key={i} className="flex gap-5 items-start">
                       <Check size={20} className="text-blue-400 mt-1 shrink-0" /> 
                       <span className="drop-shadow-sm">{txt}</span>
                     </li>
                   ))}
                </ul>
                <div className="absolute top-10 right-10 bg-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">Active Engine</div>
              </motion.div>
            </div>
            
            <motion.div {...fadeInUp} className="mt-24 text-center">
              <GlowButton className="mx-auto px-16">Join Skynetic Today</GlowButton>
            </motion.div>
          </div>
        </section>

        {/* 6. TESTIMONIALS */}
        <section className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-6xl md:text-8xl font-black mb-28 italic tracking-tighter leading-none uppercase">
              Real Developers <br /> <span className="text-blue-500">: Real Results</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { id: '05', name: 'Priya M.', role: 'Full-Stack Developer', color: 'bg-purple-600', quote: '"I was stuck in application hell for 3 months. Skynetic got me 5 interviews in one week. Accepted an offer at a Series B startup yesterday."' },
                { id: '06', name: 'Alex K.', role: 'Senior Backend Engineer', color: 'bg-orange-500', quote: '"The AI interview prep was insane. I bombed system design interviews before. Now I actually feel confident walking into any technical round."' },
                { id: '07', name: 'Jordan T.', role: 'DevOps Engineer', color: 'bg-blue-600', quote: '"Finally, a platform that doesn\'t treat me like a resume number. The matching actually works and respects my time."' }
              ].map((user) => (
                <motion.div 
                  key={user.id} 
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="relative p-12 rounded-[2.5rem] bg-white/[0.03] border border-white/5 transition-all shadow-2xl backdrop-blur-sm"
                >
                  <span className="text-gray-700 font-mono text-[10px] absolute top-8 right-10 font-black tracking-widest uppercase">Member // {user.id}</span>
                  <div className={`w-20 h-20 ${user.color} rounded-2xl mb-10 shadow-2xl shadow-black/60 rotate-6 border-4 border-white/10`} />
                  <h4 className="text-2xl font-black tracking-tight mb-1">{user.name}</h4>
                  <p className="text-blue-500 text-xs font-black uppercase tracking-[0.2em] mb-8">{user.role}</p>
                  <p className="text-gray-400 italic leading-relaxed text-lg font-medium opacity-80">{user.quote}</p>
                  <div className="mt-8 flex text-yellow-500 gap-1 opacity-50">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. PRICING (ADVANCED SLIDER) */}
        <section id="pricing" className="py-32 relative border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.h2 {...fadeInUp} className="text-6xl md:text-8xl font-black italic mb-6 tracking-tighter uppercase leading-none">
              Choose Your Plan
            </motion.h2>
            <p className="text-gray-500 mb-24 italic text-2xl font-black tracking-widest uppercase opacity-40 italic">
              / 7-day free trial • Cancel anytime
            </p>
            
            <div className="grid md:grid-cols-3 gap-10">
              {[
                { name: 'Basic', price: '$0', features: ['5 job matches per week', 'Basic skill assessment', 'Community access', 'Basic AI job matching'] },
                { name: 'Premium', price: '$29', popular: true, features: ['Unlimited job matches', 'Advanced skill verification', 'AI Interview Coach', 'Pro AI matching intelligence', 'Priority support'] },
                { name: 'Pro', price: '$49', features: ['Everything in Premium', 'Auto-Apply Agent', '1-on-1 career coaching', 'Advanced AI + priority support', 'Custom job alerts'] }
              ].map((plan) => (
                <motion.div 
                  key={plan.name} 
                  onClick={() => setActivePlan(plan.name)}
                  className={`p-12 rounded-[3.5rem] border transition-all duration-500 relative cursor-pointer group flex flex-col items-center ${
                    activePlan === plan.name 
                    ? 'border-blue-500 bg-blue-600/[0.05] scale-105 z-20 shadow-[0_0_80px_rgba(37,99,235,0.2)]' 
                    : 'border-white/5 bg-white/[0.02] opacity-50 hover:opacity-100'
                  }`}
                >
                  {/* ADVANCED PLAN LINE SELECTOR (LayoutId moves physically) */}
                  {activePlan === plan.name && (
                    <motion.div 
                      layoutId="plan-highlight"
                      className="absolute inset-0 border-2 border-blue-400 rounded-[3.5rem] pointer-events-none z-10 shadow-[inset_0_0_30px_rgba(59,130,246,0.1)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}

                  {plan.popular && (
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 px-8 py-2 rounded-full text-[10px] font-black shadow-2xl uppercase tracking-[0.3em] z-20">
                      Most Popular
                    </span>
                  )}
                  
                  <h3 className="text-3xl font-black mb-3 tracking-tighter uppercase">{plan.name}</h3>
                  <div className="text-7xl font-black mb-12 tracking-tighter text-blue-500 italic drop-shadow-lg">
                    {plan.price}<span className="text-sm font-black text-gray-500 tracking-widest uppercase ml-2">/ month</span>
                  </div>
                  
                  <ul className="text-left space-y-6 mb-16 w-full px-4">
                    {plan.features.map(f => (
                      <li key={f} className="flex gap-4 text-gray-400 font-black text-sm uppercase tracking-tight">
                        <Check size={18} className="text-blue-500 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`mt-auto w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl ${
                      activePlan === plan.name ? 'bg-blue-600 shadow-blue-500/40' : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    Start Free Trial
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

    <footer id="contact" className="py-40 relative border-t border-white/5 bg-[#01030d]">
  <div className="max-w-7xl mx-auto px-6">

    {/* CTA */}
    <motion.div {...fadeInUp} className="text-center mb-48">
      <h2 className="text-7xl md:text-[10rem] font-black mb-12 tracking-tighter italic leading-[0.8] uppercase">
        Ready to Stop <br />
        <span className="text-blue-500 underline underline-offset-[25px] decoration-blue-500/10 drop-shadow-[0_0_40px_rgba(59,130,246,0.3)]">
          Wasting Time?
        </span>
      </h2>

      <p className="text-gray-500 text-2xl md:text-3xl mb-20 max-w-3xl mx-auto font-black italic tracking-tight opacity-70">
        Join 1,247+ developers who are done with the application black hole.
      </p>

      <div className="flex flex-col sm:flex-row gap-8 justify-center mb-32">
        <motion.a
          href="/about"
          whileHover={{ scale: 1.1 }}
          className="bg-white/90 px-16 py-6 rounded-full text-black font-black text-xl shadow-2xl transition-all"
        >
          Learn More
        </motion.a>

        <motion.a
          href="/signup"
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 50px rgba(37,99,235,0.7)" }}
          className="bg-blue-600 px-16 py-6 rounded-full font-black text-xl shadow-blue-500/40 flex items-center gap-4 transition-all"
        >
          Get Started <ArrowRight size={24} />
        </motion.a>
      </div>

      <p className="text-gray-600 text-xs font-black uppercase tracking-[0.6em] opacity-40">
        No Credit Card Required • 7-Day Free Trial • Cancel Anytime
      </p>
    </motion.div>

    {/* Sitemap */}
    <div className="mt-48 pt-24 border-t border-white/5 grid md:grid-cols-4 gap-16 text-left">

      {/* Brand */}
      <div className="col-span-2">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Globe size={22} />
          </div>
          <h3 className="text-4xl font-black tracking-tighter italic uppercase">
            SKYNETIC
          </h3>
        </div>

        <p className="text-gray-500 text-lg mb-10 max-w-sm leading-relaxed font-bold opacity-60">
          Land your dream dev job in 3 days, not 3 months. Our AI does the heavy lifting.
        </p>

        <div className="flex items-center gap-3">
          <MousePointer2 size={16} className="text-blue-500" />
          <a
            href="mailto:support@skynetic.com"
            className="text-blue-500 text-xl font-black border-b-2 border-blue-500/20 hover:border-blue-500 transition-all"
          >
            support@skynetic.com
          </a>
        </div>
      </div>

      {/* Platform */}
      <div>
        <h4 className="font-black mb-10 text-[10px] uppercase tracking-[0.4em] text-blue-500">
          Platform
        </h4>
        <ul className="space-y-6 text-sm text-gray-500 font-black uppercase tracking-widest">
          {["How It Works", "Pricing", "Verification", "AI Matching"].map(link => (
            <li key={link} className="hover:text-white transition-colors cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Resources */}
      <div>
        <h4 className="font-black mb-10 text-[10px] uppercase tracking-[0.4em] text-blue-500">
          Resources
        </h4>
        <ul className="space-y-6 text-sm text-gray-500 font-black uppercase tracking-widest">
          {["Developer Blog", "Privacy Policy", "Terms of Service", "Refund Policy"].map(link => (
            <li key={link} className="hover:text-white transition-colors cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      </div>
    </div>
{/* Bottom Bar */}
<div className="mt-32 pt-12 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-12">

  {/* Copyright */}
  <p className="text-[10px] uppercase tracking-[0.7em] font-black text-gray-200 text-center md:text-left">
    © 2025 SKYNETIC TECHNOLOGY. ALL RIGHTS RESERVED.
  </p>

  {/* Follow Us */}
  <div className="flex items-center gap-8">
    <span className="text-[10px] uppercase tracking-[0.6em] font-black text-gray-300">
      Follow Us On
    </span>

    <div className="flex gap-8">
      {[
        { icon: Twitter, href: "https://x.com/skynetic" },
        { icon: Linkedin, href: "https://linkedin.com/company/skynetic" },
        { icon: Github, href: "https://github.com/skynetic" },
        { icon: Dribbble, href: "https://dribbble.com/skynetic" },
      ].map(({ icon: Icon, href }, i) => (
        <motion.a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -4, scale: 1.2 }}
          className="text-gray-200 hover:text-blue-500 transition-all duration-300"
          aria-label="Social Link"
        >
          <Icon size={18} strokeWidth={1.75} />
        </motion.a>
      ))}
    </div>
  </div>
</div>



  </div>
</footer>


      </main>
    </div>
  );
}