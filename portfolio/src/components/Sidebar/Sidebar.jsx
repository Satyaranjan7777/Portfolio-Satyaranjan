import React from 'react';
import { X, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {
  const links = [
    { name: 'About',      href: '#about'      },
    { name: 'Skills',     href: '#skills'     },
    { name: 'Projects',   href: '#projects'   },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact',    href: '#contact'    },
  ];

  const socialLinks = [
    { href: 'https://github.com/Satyaranjan7777',                          icon: <FaGithub size={18} />, label: 'GitHub'   },
    { href: 'https://www.linkedin.com/in/satyaranjan-moharana-249578392/', icon: <FaLinkedin size={18} />, label: 'LinkedIn' },
    { href: 'mailto:satyaranjanmoharana77@gmail.com',                      icon: <Mail  size={18} />, label: 'Email'    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[2000] bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 left-0 bottom-0 w-[280px] z-[2001]
                       bg-[#0A1020]/95 backdrop-blur-2xl
                       border-r border-white/[0.08]
                       flex flex-col p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
              <div className="text-xl font-bold font-mono tracking-tighter text-theme-primary theme-transition">
                SM_
              </div>
              <motion.button
                whileTap={{ scale: 0.92, rotate: 90 }}
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                aria-label="Close navigation"
              >
                <X size={22} />
              </motion.button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-2 mb-auto" aria-label="Mobile navigation">
              {links.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 + 0.1, duration: 0.3 }}
                  whileHover={{ x: 6 }}
                  className="text-lg font-mono text-slate-300 hover:text-theme-primary
                             transition-colors duration-250 flex items-center gap-4
                             py-3 px-3 rounded-xl hover:bg-white/5 theme-transition"
                >
                  <span className="text-[10px] text-theme-primary font-mono">
                    0{idx + 1}.
                  </span>
                  {link.name}
                </motion.a>
              ))}
            </nav>

            {/* Bottom Social */}
            <div className="mt-auto border-t border-white/[0.06] pt-8">
              <div className="flex gap-5 justify-center">
                {socialLinks.map(({ href, icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07]
                               text-slate-400 hover:text-theme-primary hover:border-theme-primary/30
                               transition-all duration-250 theme-transition"
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
