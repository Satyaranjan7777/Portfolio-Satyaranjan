import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Code2, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Flame,
  Filter
} from 'lucide-react';
import { 
  SiReact, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiTailwindcss, 
  SiJavascript, 
  SiMysql, 
  SiSocketdotio, 
  SiGit, 
  SiPostman, 
  SiRedux, 
  SiCloudinary, 
  SiVite 
} from 'react-icons/si';
import { FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SKILLS } from '../data/skills';
import { fadeInUp, staggerContainer, cardReveal, viewportOnce } from '../animations/variants';
import GlowCard from '../components/ui/GlowCard';

// Icon resolver with guaranteed fallbacks
const getSkillIcon = (iconName, color) => {
  const props = { size: 24, style: { color: color } };
  switch (iconName) {
    case 'SiReact': return <SiReact {...props} />;
    case 'SiNodedotjs': return <SiNodedotjs {...props} />;
    case 'SiExpress': return <SiExpress {...props} />;
    case 'SiMongodb': return <SiMongodb {...props} />;
    case 'SiTailwindcss': return <SiTailwindcss {...props} />;
    case 'SiJavascript': return <SiJavascript {...props} />;
    case 'SiMysql': return <SiMysql {...props} />;
    case 'SiSocketdotio': return <SiSocketdotio {...props} />;
    case 'SiGit': return <SiGit {...props} />;
    case 'SiPostman': return <SiPostman {...props} />;
    case 'SiRedux': return <SiRedux {...props} />;
    case 'FaHtml5':
    case 'SiHtml5': return <FaHtml5 {...props} />;
    case 'FaCss3Alt':
    case 'SiCss3': return <FaCss3Alt {...props} />;
    case 'SiCloudinary': return <SiCloudinary {...props} />;
    case 'SiVite': return <SiVite {...props} />;
    default: return <Code2 {...props} />;
  }
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Frontend', 'Backend & APIs', 'Databases', 'Real-Time & Tools'];

  const filteredSkills = useMemo(() => {
    return SKILLS.filter((skill) => {
      const matchesCat = activeCategory === 'All' || skill.category === activeCategory;
      const matchesSearch = 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden lazy-section bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-10"
        >
          {/* Section Heading & Subtitle */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
                <span>[ 02 // ARSENAL ]</span>
              </div>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
              >
                &lt; TECH_STACK_&amp;_SKILLS /&gt;
              </motion.h2>
              <p className="text-slate-400 max-w-xl text-sm sm:text-base">
                Tools, frameworks, and architectural principles I leverage to build scalable, full-stack applications.
              </p>
            </div>

            {/* Quick Stat Pill */}
            <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/10">
              <Flame className="text-amber-400 animate-pulse" size={18} />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white font-mono">16+ Core Technologies</span>
                <span className="text-[10px] text-slate-400 font-mono">Production & Enterprise Ready</span>
              </div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <motion.div variants={fadeInUp} className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-theme-primary text-slate-950 font-bold shadow-[0_0_15px_var(--theme-accent-glow)]'
                      : 'bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search skills, tools, concepts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-theme-primary/60 focus:ring-1 focus:ring-theme-primary/30 focus:bg-white/[0.08] transition-all"
              />
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filteredSkills.map((skill) => (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  <GlowCard className="p-4 sm:p-5 flex flex-col justify-between h-full group transition-all duration-300">
                    <div className="flex flex-col gap-3">
                      {/* Top Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/[0.04] backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300"
                            style={{ boxShadow: `0 0 15px ${skill.color}20` }}
                          >
                            {getSkillIcon(skill.icon, skill.color)}
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-theme-primary transition-colors">
                              {skill.name}
                            </h3>
                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                              {skill.category}
                            </span>
                          </div>
                        </div>

                        {/* Level Badge */}
                        <span
                          className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: `${skill.color}15`,
                            color: skill.color,
                            border: `1px solid ${skill.color}30`
                          }}
                        >
                          {skill.level}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                        {skill.description}
                      </p>
                    </div>

                    {/* Progress Bar & Proficiency */}
                    <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-500">Proficiency</span>
                        <span className="font-bold text-slate-300">{skill.percent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
                            boxShadow: `0 0 8px ${skill.color}60`
                          }}
                        />
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty search state */}
          {filteredSkills.length === 0 && (
            <div className="text-center py-12 flex flex-col items-center gap-3">
              <Search size={32} className="text-slate-600" />
              <p className="text-slate-400 font-mono text-sm">
                No technologies found matching &quot;{searchQuery}&quot;
              </p>
              <button
                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                className="px-4 py-2 rounded-xl bg-theme-primary/20 text-theme-primary border border-theme-primary/30 text-xs font-mono"
              >
                Reset Filters
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Skills);
