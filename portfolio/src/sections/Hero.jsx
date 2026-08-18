import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { 
  Download, 
  ArrowRight, 
  Radio
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { fadeInUp, staggerContainer } from '../animations/variants';
import resumePdf from '../assets/Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf';

const Hero = () => {
  return (
    <section id="hero" className="min-h-[88vh] flex items-center justify-between py-16 md:py-24 relative overflow-hidden bg-transparent">
      <div className="container  px-5 sm:px-6 relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 max-w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left gap-6 max-w-2xl"
        >
          {/* Status Pill */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-theme-surface/90 border border-theme-primary/30 backdrop-blur-xl shadow-[0_0_15px_var(--theme-accent-glow)] theme-transition">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-wider text-slate-200 uppercase">
                Open to Full-Stack Opportunities
              </span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono text-slate-400">
              <Radio size={12} className="text-theme-primary animate-pulse" />
              <span>India · Remote Ready</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-2">
            <span className="text-xs sm:text-sm font-mono text-theme-tertiary tracking-widest uppercase font-semibold">
              // JUNIOR FULL STACK ENGINEER
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              SATYARANJAN <br />
              <span className="bg-gradient-to-r from-theme-primary via-theme-secondary to-theme-tertiary theme-transition bg-clip-text text-transparent drop-shadow-sm">
                MOHARANA
              </span>
            </h1>
          </motion.div>

          {/* Animated Typing Subtitle */}
          <motion.div
            variants={fadeInUp}
            className="h-8 sm:h-9 text-base sm:text-xl md:text-2xl font-mono text-slate-300 flex items-center gap-2"
          >
            <span className="text-theme-primary font-bold">&gt;</span>
            <TypeAnimation
              sequence={[
                'Full Stack MERN Developer',      2200,
                'Building Scalable Node.js APIs', 2000,
                'Real-Time WebSocket Architect',   2000,
                'React 19 & Modern UI Specialist', 2000,
              ]}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          {/* Description — Contrained width for optimal readability */}
          <motion.p
            variants={fadeInUp}
            className="text-slate-400 max-w-lg leading-relaxed text-sm sm:text-base"
          >
            Specializing in high-performance web applications using the modern MERN ecosystem. 
            From real-time chat architectures and candidate management platforms to resilient 
            RESTful API services and database indexing.
          </motion.p>

          {/* Action Buttons & Socials */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-1 w-full">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3.5 rounded-xl font-mono font-bold text-xs sm:text-sm tracking-wider uppercase text-slate-950
                         bg-gradient-to-r from-theme-primary to-theme-secondary
                         shadow-[0_0_24px_var(--theme-accent-glow)]
                         hover:shadow-[0_0_34px_var(--theme-accent-glow)]
                         transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </motion.a>

            <motion.a
              href={resumePdf}
              download="Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.04]
                         hover:bg-white/[0.09] hover:border-theme-primary/50
                         text-slate-200 font-mono font-bold text-xs sm:text-sm tracking-wider uppercase
                         transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <span>Download CV</span>
              <Download size={15} className="text-theme-primary" />
            </motion.a>

            {/* Social Links */}
            <div className="flex items-center gap-2.5">
              <motion.a
                href="https://github.com/Satyaranjan7777"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10
                           hover:bg-white/[0.08] hover:border-theme-primary/40
                           text-slate-400 hover:text-theme-primary
                           transition-all duration-300 flex items-center justify-center"
                aria-label="GitHub Profile"
              >
                <FaGithub size={19} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/satyaranjan-moharana-249578392/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10
                           hover:bg-white/[0.08] hover:border-theme-primary/40
                           text-slate-400 hover:text-theme-primary
                           transition-all duration-300 flex items-center justify-center"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={19} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-3 gap-3 sm:gap-6 pt-5 border-t border-white/[0.08] w-full max-w-lg"
          >
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-mono text-theme-primary">5+</span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">Full-Stack Apps</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-mono text-theme-secondary">25+</span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">REST Endpoints</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold font-mono text-theme-tertiary">MERN</span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">Full Stack Focus</span>
            </div>
          </motion.div>

        </motion.div>

        {/* ── Right Floating Minimal Bio (Card-less floating HUD) ── */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            y: [0, -10, 0]
          }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.3 },
            x: { duration: 0.8, delay: 0.3 },
            y: { repeat: Infinity, duration: 4.5, ease: 'easeInOut' }
          }}
          className="hidden lg:flex flex-col items-start gap-2.5 border-l-2 border-theme-primary/60 pl-5 py-2 self-center shrink-0 max-w-[270px] select-none"
        >
          <div className="flex items-center gap-2 text-[11px] font-mono text-theme-tertiary tracking-widest uppercase font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-theme-primary animate-pulse" />
            <span>// ABOUT_ME</span>
          </div>

          <h3 className="text-base font-mono font-extrabold text-white tracking-tight leading-snug">
            MERN Stack Developer
          </h3>

          <p className="text-xs font-mono text-slate-400 leading-relaxed">
            Crafting fast, scalable web apps and clean RESTful APIs with modern Node.js &amp; React.
          </p>

          <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-theme-primary/90 font-medium">
            <span>React</span>
            <span className="text-slate-600">•</span>
            <span>Node.js</span>
            <span className="text-slate-600">•</span>
            <span>MongoDB</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default React.memo(Hero);
