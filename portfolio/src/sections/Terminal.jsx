import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal as TerminalIcon, 
  Send, 
  Trash2, 
  HelpCircle, 
  Sparkles, 
  Check, 
  Copy,
  ExternalLink 
} from 'lucide-react';
import { fadeInUp, staggerContainer, viewportOnce } from '../animations/variants';

const COMMANDS = {
  help: `Available Commands:
  • about       - View brief biography and engineering background
  • skills      - Print full technical stack & proficiency
  • projects    - List featured production & personal projects
  • experience  - Print career log & educational history
  • contact     - Get email, GitHub, and LinkedIn handles
  • sudo hire   - Initialize candidate onboarding protocol
  • clear       - Clear the terminal console output`,

  about: `Satyaranjan Moharana — Full Stack MERN Developer
Location: India (Remote Ready)
Education: Master of Computer Applications (MCA) - 2025
Specialty: Building high-performance, real-time web applications with React, Node.js, Socket.IO, and MongoDB.`,

  skills: `Core Arsenal:
  [Frontend]  React.js, JavaScript (ES6+), Zustand, Tailwind CSS, HTML5, CSS3, Vite
  [Backend]   Node.js, Express.js, RESTful APIs, JWT Auth, Bcrypt, Multer, Zod
  [Database]  MongoDB, Mongoose, MySQL, Cloudinary Media
  [Real-Time] Socket.io, WebSockets, Duplex Event Handling
  [Tools]     Git, GitHub, Postman, Vite, npm`,

  projects: `Selected Projects:
  1. Candidate Management System (HRMS) - Enterprise recruitment platform with real-time sockets & XLSX parsing.
  2. EzzyShop - Production-style MERN E-Commerce application with auth, cart, COD checkout, and admin dashboard.
  3. Draft-Chat - Real-time chat application with persistent history & Cloudinary media.
  4. To-Do App - Full stack task management system with REST CRUD API.
  5. Urban Taste - Responsive restaurant showcase platform.`,

  experience: `Timeline:
  [2026 - Pres] Full Stack Engineer - Open for Full-Time Roles
  [2026]        MERN Developer Intern @ Arah Infotech Pvt Ltd
  [2025]        MERN Stack Advanced Training @ Naresh i Tech
  [2023 - 2025] MCA Post-Graduation @ M.P.C. Autonomous College`,

  contact: `Direct Contact Channels:
  • Email:    satyaranjanmoharana77@gmail.com
  • GitHub:   https://github.com/Satyaranjan7777
  • LinkedIn: https://www.linkedin.com/in/satyaranjan-moharana-249578392/
  • Status:   Available immediately for full-time onboarding`,

  'sudo hire': `🚀 CANDIDATE ONBOARDING PROTOCOL INITIALIZED!
Congratulations! You've found the right Full Stack Developer.
Redirecting you to the transmission console...`,
};

const Terminal = () => {
  const [history, setHistory] = useState([
    {
      id: 1,
      type: 'system',
      text: 'SatyaOS v2.6.0 (x86_64-fullstack-mern)\nType "help" to view available commands, or click the quick action chips below.',
    },
    {
      id: 2,
      type: 'command',
      text: 'whoami',
    },
    {
      id: 3,
      type: 'output',
      text: 'Satyaranjan Moharana — Full Stack MERN Developer | Status: Ready For Full-Time Roles',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const consoleRef = useRef(null);
  const inputRef = useRef(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const newHistory = [
      ...history,
      { id: Date.now(), type: 'command', text: rawCmd.trim() },
    ];

    if (COMMANDS[cmd]) {
      newHistory.push({
        id: Date.now() + 1,
        type: 'output',
        text: COMMANDS[cmd],
      });

      if (cmd === 'sudo hire') {
        setTimeout(() => {
          const contactEl = document.getElementById('contact');
          contactEl?.scrollIntoView({ behavior: 'smooth' });
        }, 1200);
      }
    } else {
      newHistory.push({
        id: Date.now() + 1,
        type: 'error',
        text: `zsh: command not found: "${cmd}". Type "help" to view available commands.`,
      });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(inputVal);
  };

  const quickChips = ['help', 'skills', 'projects', 'experience', 'contact', 'sudo hire', 'clear'];

  return (
    <section id="terminal" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-col gap-10"
        >
          {/* Header */}
          <div className="flex flex-col gap-2 text-left items-start">
            <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
              <span>[ 05 // CLI INTERACTION ]</span>
            </div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
            >
              &lt; INTERACTIVE_TERMINAL /&gt;
            </motion.h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base">
              Try executing CLI commands or click quick action chips to inspect developer specifications in real time.
            </p>
          </div>

          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto w-full flex flex-col gap-6">
            {/* Quick Action Chips */}
            <div className="flex flex-wrap items-center justify-start gap-2">
              <span className="text-xs font-mono text-slate-500 mr-1 flex items-center gap-1">
                <Sparkles size={13} className="text-theme-primary" /> Quick execute:
              </span>
              {quickChips.map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCommand(cmd)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                    cmd === 'sudo hire'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                      : cmd === 'clear'
                      ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20 hover:bg-rose-500/20'
                      : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-theme-primary/40'
                  }`}
                >
                  ${cmd}
                </button>
              ))}
            </div>

            {/* Terminal Box */}
            <div className="w-full">
              <div 
                className="w-full rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]"
                onClick={() => inputRef.current?.focus()}
              >
                {/* Window Header */}
                <div className="bg-white/[0.04] backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <TerminalIcon size={13} className="text-theme-primary" />
                    <span>visitor@satya-portfolio:~</span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setHistory([]); }}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                    title="Clear Terminal"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Console Body */}
                <div ref={consoleRef} className="p-5 font-mono text-xs sm:text-sm leading-relaxed max-h-[380px] overflow-y-auto flex flex-col gap-3 scrollbar-thin">
                  {history.map((entry) => (
                    <div key={entry.id} className="flex flex-col gap-1">
                      {entry.type === 'command' && (
                        <div className="flex items-center gap-2 text-slate-200">
                          <span className="text-theme-primary font-bold">visitor@portfolio:~$</span>
                          <span className="font-semibold text-white">{entry.text}</span>
                        </div>
                      )}
                      {entry.type === 'system' && (
                        <div className="text-slate-400 whitespace-pre-wrap leading-relaxed pb-1 border-b border-white/5">
                          {entry.text}
                        </div>
                      )}
                      {entry.type === 'output' && (
                        <div className="text-emerald-300 pl-4 whitespace-pre-wrap leading-relaxed">
                          {entry.text}
                        </div>
                      )}
                      {entry.type === 'error' && (
                        <div className="text-rose-400 pl-4 whitespace-pre-wrap">
                          {entry.text}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Prompt Line */}
                  <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                    <span className="text-theme-primary font-bold shrink-0">visitor@portfolio:~$</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      placeholder="Type command (e.g. help, skills, sudo hire)..."
                      className="flex-1 bg-transparent border-none text-white focus:outline-none placeholder:text-slate-600 font-mono text-xs sm:text-sm"
                    />
                    <button
                      type="submit"
                      className="p-1.5 rounded-md bg-theme-primary/10 text-theme-primary hover:bg-theme-primary/20 transition-all shrink-0 cursor-pointer"
                      aria-label="Execute command"
                    >
                      <Send size={13} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Terminal);
