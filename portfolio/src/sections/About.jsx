import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Code2, 
  Zap, 
  ShieldCheck, 
  RefreshCw, 
  Sparkles, 
  Terminal as TerminalIcon, 
  FolderGit2, 
  GraduationCap, 
  Layers, 
  Award
} from 'lucide-react';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, viewportOnce } from '../animations/variants';
import GlowCard from '../components/ui/GlowCard';

const About = () => {
  const principles = [
    {
      icon: Zap,
      title: "High Performance",
      desc: "Optimized database queries, memoized React components, and efficient algorithmic logic.",
      color: "#38BDF8",
    },
    {
      icon: ShieldCheck,
      title: "Security & RBAC",
      desc: "JWT-based authentication, bcrypt password hashing, input sanitization, and route protection.",
      color: "#10B981",
    },
    {
      icon: RefreshCw,
      title: "Real-Time Sync",
      desc: "Bidirectional WebSocket communication with Socket.IO for sub-50ms instant data delivery.",
      color: "#A78BFA",
    },
    {
      icon: Sparkles,
      title: "Modern Craftsmanship",
      desc: "Fluid animations, responsive layouts, accessible UI standards, and clean code hygiene.",
      color: "#F472B6",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden lazy-section bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-12"
        >
          {/* Section Header */}
          <div className="flex flex-col gap-2 text-left items-start">
            <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
              <span>[ 01 // OVERVIEW ]</span>
            </div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
            >
              &lt; ABOUT_ME /&gt;
            </motion.h2>
            <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
              Transforming complex technical ideas into elegant, reliable, and production-ready digital experiences.
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">

            {/* Bento Card 1: Narrative & Background (7 Cols) */}
            <motion.div variants={fadeInLeft} className="md:col-span-7 flex flex-col">
              <GlowCard className="p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-theme-primary/10 border border-theme-primary/30 text-theme-primary">
                        <User size={20} />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">Satyaranjan Moharana</h3>
                        <p className="text-xs font-mono text-theme-secondary">MERN Stack Engineer · MCA Graduate</p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono font-medium">
                      Active
                    </span>
                  </div>

                  <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    I am a full-stack engineer with a strong educational grounding in computer applications (MCA) and 
                    hands-on production experience in developing real-time HRMS tools, chat applications, and scalable 
                    RESTful APIs.
                  </p>

                  <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
                    My core engineering approach is centered on writing maintainable code, architecting clean database schemas, 
                    and creating interfaces that deliver exceptional user experiences across all screen sizes.
                  </p>

                  {/* Core Tags / Highlights */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                      <GraduationCap size={16} className="text-amber-400" />
                      <span className="text-xs font-bold text-white">MCA (2025)</span>
                      <span className="text-[10px] text-slate-400">Distinction Graduate</span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                      <Award size={16} className="text-theme-primary" />
                      <span className="text-xs font-bold text-white">Internship</span>
                      <span className="text-[10px] text-slate-400">Arah Infotech HRMS</span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1 col-span-2 sm:col-span-1">
                      <Layers size={16} className="text-theme-tertiary" />
                      <span className="text-xs font-bold text-white">Full Stack</span>
                      <span className="text-[10px] text-slate-400">MERN Ecosystem</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>📍 Based in India</span>
                  <span className="text-theme-tertiary">⚡ Available for Onboarding</span>
                </div>
              </GlowCard>
            </motion.div>

            {/* Bento Card 2: Interactive Stats & Terminal (5 Cols) */}
            <motion.div variants={fadeInRight} className="md:col-span-5 flex flex-col gap-6">
              {/* Top Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <GlowCard className="p-5 flex flex-col items-center justify-center text-center group">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-theme-primary group-hover:scale-105 transition-transform">
                    5+
                  </span>
                  <span className="text-xs font-mono text-slate-300 font-semibold mt-1">Projects Built</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">MERN & Full Stack</span>
                </GlowCard>

                <GlowCard className="p-5 flex flex-col items-center justify-center text-center group">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-theme-secondary group-hover:scale-105 transition-transform">
                    25+
                  </span>
                  <span className="text-xs font-mono text-slate-300 font-semibold mt-1">APIs Developed</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">REST & WebSockets</span>
                </GlowCard>

                <GlowCard className="p-5 flex flex-col items-center justify-center text-center group">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-theme-tertiary group-hover:scale-105 transition-transform">
                    100%
                  </span>
                  <span className="text-xs font-mono text-slate-300 font-semibold mt-1">Code Dedication</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Clean & Modular</span>
                </GlowCard>

                <GlowCard className="p-5 flex flex-col items-center justify-center text-center group">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-rose-400 group-hover:scale-105 transition-transform">
                    24/7
                  </span>
                  <span className="text-xs font-mono text-slate-300 font-semibold mt-1">Growth Mindset</span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Continuous Learner</span>
                </GlowCard>
              </div>

              {/* Bottom Quick Spec Card */}
              <GlowCard className="p-5 font-mono text-xs text-slate-300 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-slate-400 pb-2 border-b border-white/5">
                  <TerminalIcon size={14} className="text-theme-primary" />
                  <span>runtime_diagnostics.sh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Node Environment:</span>
                  <span className="text-emerald-400">Production Ready</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Database Layer:</span>
                  <span className="text-cyan-400">MongoDB / Mongoose / MySQL</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Real-Time Engine:</span>
                  <span className="text-purple-400">Socket.IO WebSockets</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">State Management:</span>
                  <span className="text-yellow-400">Zustand & Context API</span>
                </div>
              </GlowCard>
            </motion.div>

            {/* Bento Card 3: Engineering Principles (Full Width 12 Cols) */}
            <motion.div variants={fadeInUp} className="md:col-span-12">
              <GlowCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold font-mono text-white flex items-center gap-2">
                      <Code2 size={20} className="text-theme-primary" />
                      ENGINEERING_CORE_PILLARS
                    </h3>
                    <span className="text-xs font-mono text-slate-500 hidden sm:inline-block">Standards & Principles</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {principles.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300 flex flex-col gap-2 group"
                        >
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center mb-1 group-hover:scale-110 transition-transform"
                            style={{ backgroundColor: `${item.color}15`, color: item.color }}
                          >
                            <Icon size={18} />
                          </div>
                          <h4 className="text-sm font-bold text-white group-hover:text-theme-primary transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </GlowCard>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(About);
