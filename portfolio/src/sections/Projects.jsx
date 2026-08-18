import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ui/ProjectCard';
import { fadeInUp, staggerContainer } from '../animations/variants';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const filterOptions = useMemo(() => [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    { id: 'internship', label: 'Enterprise / HRMS', count: PROJECTS.filter(p => p.type === 'internship').length },
    { id: 'personal', label: 'Full-Stack Apps', count: PROJECTS.filter(p => p.type === 'personal').length },
  ], []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-col gap-10"
        >
          {/* Header & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 text-left items-start">
              <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
                <span>[ 03 // SHOWCASE ]</span>
              </div>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
              >
                &lt; FEATURED_PROJECTS /&gt;
              </motion.h2>
              <p className="text-slate-400 max-w-xl text-sm sm:text-base">
                Production platforms, real-time web applications, and developer tools built with scalable full-stack architectures.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10">
              {filterOptions.map((opt) => {
                const isActive = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setFilter(opt.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'bg-theme-primary text-slate-950 font-bold shadow-[0_0_15px_var(--theme-accent-glow)]'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive 
                        ? 'bg-slate-950/20 text-slate-950' 
                        : 'bg-white/5 text-slate-400'
                    }`}>
                      {opt.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Compact Cards & CTA Container ── */}
          <div className="max-w-6xl mx-auto w-full flex flex-col gap-10">
            {/* ── Compact Projects Grid ── */}
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* GitHub CTA Banner */}
            <motion.div
              variants={fadeInUp}
              className="p-5 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="p-3 rounded-xl bg-white/[0.05] border border-white/10 text-white shrink-0 hidden sm:block">
                  <FaGithub size={24} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Looking for more repositories & open source code?
                  </h3>
                  <p className="text-xs text-slate-400">
                    Explore full backend architectures, socket servers, and algorithms on my GitHub.
                  </p>
                </div>
              </div>

              <motion.a
                href="https://github.com/Satyaranjan7777"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white text-xs font-mono font-bold tracking-wider flex items-center gap-2 shrink-0 transition-all shadow-md"
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight size={14} className="text-theme-primary" />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Projects);
