import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  ArrowUp, 
  Clock, 
  Download, 
  MapPin 
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import resumePdf from '../../assets/Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf';

const navLinks = [
  { name: 'About',      href: '#about'      },
  { name: 'Skills',     href: '#skills'     },
  { name: 'Projects',   href: '#projects'   },
  { name: 'Experience', href: '#experience' },
  { name: 'Terminal',   href: '#terminal'   },
  { name: 'Contact',    href: '#contact'    },
];

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/Satyaranjan7777',
    icon: <FaGithub size={15} />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/satyaranjan-moharana-249578392/',
    icon: <FaLinkedin size={15} />,
  },
  {
    name: 'Email',
    href: 'mailto:satyaranjanmoharana77@gmail.com',
    icon: <Mail size={15} />,
  },
];

const Footer = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full relative overflow-hidden border-t border-white/10 bg-white/[0.015] backdrop-blur-2xl py-4 sm:py-4">
      
      {/* Top illuminated subtle hairline beam */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, var(--theme-primary) 50%, transparent 100%)',
          opacity: 0.5,
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-5 sm:px-6 relative z-10 flex flex-col gap-2">
        
        {/* ── Top Row: Brand & Quick Links & Socials ── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6 border-b border-white/[0.06]">
          
          {/* Brand Identity */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-center sm:text-left">
            <a
              href="#hero"
              className="flex items-center gap-2.5 group"
              aria-label="Back to Hero"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-theme-primary to-theme-secondary flex items-center justify-center text-[11px] font-mono font-bold text-slate-950 shadow-[0_0_15px_var(--theme-accent-glow)] group-hover:scale-105 transition-transform">
                SM
              </div>
              <div className="flex flex-col">
                <span className="font-mono font-bold text-sm tracking-tight text-white group-hover:text-theme-primary transition-colors">
                  SATYARANJAN MOHARANA
                </span>
                <span className="text-[10px] font-mono text-theme-secondary tracking-wider uppercase">
                  Junior Full Stack Engineer
                </span>
              </div>
            </a>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-primary animate-pulse" />
              <span>Available for Hire</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-slate-400" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-theme-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Socials & Resume CTA */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-theme-primary/40 text-slate-400 hover:text-white transition-all"
                aria-label={item.name}
              >
                {item.icon}
              </motion.a>
            ))}

            <motion.a
              href={resumePdf}
              download="Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-3 py-1.5 rounded-xl bg-theme-primary/10 hover:bg-theme-primary hover:text-slate-950! border border-theme-primary/30 text-theme-primary transition-all font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={12} />
              <span>CV</span>
            </motion.a>
          </div>

        </div>

        {/* ── Bottom Row: Copyright, IST Telemetry, Back to top ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
          
          {/* Copyright Notice */}
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="text-slate-400">
              © {new Date().getFullYear()} Satyaranjan Moharana.
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400 font-medium">
              All Rights Reserved.
            </span>
          </div>

          {/* Time & Region */}
          <div className="hidden md:flex items-center gap-2 text-slate-400 text-[11px]">
            <Clock size={12} className="text-theme-primary" />
            <span>IST: {time || '19:30:00 PM'} (UTC +5:30)</span>
          </div>

          {/* Back to top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-theme-primary/40 text-slate-300 hover:text-white transition-all cursor-pointer shadow-sm group"
            aria-label="Scroll to top"
          >
            <span className="text-[11px]">Back to top</span>
            <ArrowUp size={12} className="text-theme-primary group-hover:-translate-y-0.5 transition-transform duration-200" />
          </motion.button>

        </div>

      </div>
    </footer>
  );
};

export default React.memo(Footer);
