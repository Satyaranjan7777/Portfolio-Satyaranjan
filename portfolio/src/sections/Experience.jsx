import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../data/experience';
import { fadeInUp, staggerContainer, viewportOnce } from '../animations/variants';
import GlowCard from '../components/ui/GlowCard';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Sparkles } from 'lucide-react';
import TechBadge from '../components/ui/TechBadge';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden lazy-section bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <div className="flex flex-col gap-2 text-left items-start">
            <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
              <span>[ 04 // TIMELINE ]</span>
            </div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
            >
              &lt; CAREER_&amp;_EXPERIENCE /&gt;
            </motion.h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base">
              My engineering journey, internship milestones, and formal post-graduation in computer applications.
            </p>
          </div>

          {/* Timeline Container */}
          <div className="max-w-4xl mx-auto w-full relative">
            {/* Timeline vertical glow line */}
            <div
              className="absolute left-4 sm:left-7 top-4 bottom-4 w-0.5 bg-gradient-to-b from-theme-primary via-theme-secondary to-theme-tertiary opacity-40"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-8 sm:gap-10">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline Pulse Beacon */}
                  <div
                    className="absolute left-2 sm:left-5 top-4 -translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-theme-bg border-2 border-theme-primary z-10 flex items-center justify-center shadow-[0_0_12px_var(--theme-accent-glow)]"
                    aria-hidden="true"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-theme-primary animate-ping" />
                  </div>

                  {/* Experience Card */}
                  <GlowCard className="p-5 sm:p-7 flex flex-col gap-4">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-bold text-white">
                            {exp.role}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-theme-primary/10 text-theme-primary border border-theme-primary/30">
                            {exp.badge}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono text-theme-secondary font-semibold mt-1">
                          <span>{exp.company}</span>
                          {exp.location && (
                            <>
                              <span className="text-slate-600">•</span>
                              <span className="text-slate-400 font-normal flex items-center gap-1">
                                <MapPin size={11} /> {exp.location}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Year pill */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 w-fit">
                        <Calendar size={12} className="text-theme-tertiary" />
                        <span>{exp.year}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Key Highlights */}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <div className="flex flex-col gap-1.5 py-1">
                        {exp.highlights.map((item, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 size={13} className="text-theme-tertiary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Badges */}
                    {exp.tech && exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tech.map((t) => (
                          <TechBadge key={t} name={t} color="#38bdf8" />
                        ))}
                      </div>
                    )}
                  </GlowCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Experience);
