import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Download, 
  User, 
  Code2, 
  Sparkles, 
  Briefcase, 
  Mail, 
  Terminal, 
  ArrowUpRight
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import resumePdf from '../../assets/Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf';

const Navbar = ({ onMenuClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  /* ── Adaptive Scroll detection ── */
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Adaptive ScrollSpy for Active Section ── */
  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'github', 'terminal', 'contact'];
    
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  /* ── Close mobile menu on escape ── */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: 'About',      href: '#about',      icon: User },
    { name: 'Skills',     href: '#skills',     icon: Code2 },
    { name: 'Projects',   href: '#projects',   icon: Sparkles },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Terminal',   href: '#terminal',   icon: Terminal },
    { name: 'Contact',    href: '#contact',    icon: Mail },
  ];

  const isActive = (href) => activeSection === href.replace('#', '');

  return (
    <>
      {/* ── Top Header Navigation Bar ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-theme-surface/90 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-5 sm:px-6 flex items-center justify-between">

          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group text-lg font-bold tracking-tighter text-white"
            aria-label="Satyaranjan Moharana Portfolio"
          >
            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-theme-primary to-theme-secondary
                         flex items-center justify-center text-xs font-mono font-bold text-slate-950
                         shadow-[0_0_20px_var(--theme-accent-glow)]
                         transition-shadow duration-300"
            >
              SM
            </motion.div>
            <span className="hidden sm:inline-block font-mono tracking-tight text-white group-hover:text-theme-primary transition-colors">
              SATYA<span className="text-theme-primary">_DEV</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-inner">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 z-10 ${
                    active
                      ? 'text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {/* Sliding animated active background pill */}
                  {active && (
                    <motion.div
                      layoutId="desktopNavPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-theme-primary to-theme-secondary -z-10 shadow-[0_0_15px_var(--theme-accent-glow)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">

            {/* Resume Button */}
            <motion.a
              href={resumePdf}
              download="Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:flex items-center justify-center gap-2 px-4 py-2 rounded-xl
                         border border-theme-primary/40 bg-theme-primary/10 text-xs font-mono font-bold text-theme-primary
                         hover:bg-theme-primary hover:text-slate-950!
                         shadow-[0_0_15px_var(--theme-accent-glow)]
                         transition-all duration-200"
            >
              <span>RESUME</span>
              <Download size={13} />
            </motion.a>

            {/* Mobile Menu Toggle (Tablets & Mobile < 1024px) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </div>
        </div>

        {/* ── Mobile Slide-down Drawer ── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden bg-theme-surface/98 backdrop-blur-2xl border-b border-white/10 px-6 py-5 overflow-hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActive(link.href);
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-mono transition-all ${
                        active
                          ? 'bg-theme-primary/15 text-theme-primary font-bold border border-theme-primary/30'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon size={16} className={active ? 'text-theme-primary' : 'text-slate-400'} />
                      <span>{link.name}</span>
                    </a>
                  );
                })}

                <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5 mt-2">
                  <a
                    href={resumePdf}
                    download="Satyaranjan_moharana_MERN_Stack_Fresher_2025.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-theme-primary text-slate-950 text-xs font-mono font-bold uppercase tracking-wider"
                  >
                    <span>Download Resume PDF</span>
                    <Download size={14} />
                  </a>

                  <a
                    href="https://github.com/Satyaranjan7777"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 text-xs font-mono"
                  >
                    <FaGithub size={15} />
                    <span>View GitHub Profile</span>
                    <ArrowUpRight size={13} className="text-theme-primary" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Mobile Bottom Navigation Bar (Visible only on screens < 768px) ── */}
      <div className="fixed bottom-0 left-0 w-full z-[999] md:hidden bg-theme-surface/90 backdrop-blur-2xl border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
        <div className="flex justify-around items-center h-16 px-2 pb-[env(safe-area-inset-bottom)] max-w-lg mx-auto">
          {navLinks.slice(0, 5).map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`flex flex-col items-center justify-center flex-1 h-full min-w-[48px] transition-all relative ${
                  active ? 'text-theme-primary font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                {/* Glowing top line active indicator */}
                {active && (
                  <motion.span
                    layoutId="mobileActiveTab"
                    className="absolute top-0 w-8 h-[3px] bg-theme-primary rounded-full shadow-[0_0_12px_var(--theme-accent-glow)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                
                <Icon size={18} className={active ? 'scale-110' : ''} />
                <span className="text-[10px] font-mono mt-1 tracking-tight">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default React.memo(Navbar);
