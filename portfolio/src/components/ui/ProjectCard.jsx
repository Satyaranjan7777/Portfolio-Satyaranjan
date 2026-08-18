import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  CheckCircle2, 
  Lock, 
  Briefcase, 
  Code2, 
  Layers,
  Sparkles
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const [imageError, setImageError] = useState(false);
  const isInternship = project.type === 'internship';
  const isPrivate = !project.github;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex flex-col h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-theme-primary/50 hover:bg-white/[0.06] transition-colors duration-300 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.4),0_0_20px_var(--theme-accent-glow)] group"
    >
      {/* ── Compact Thumbnail & Image Header ── */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-white/10 flex items-center justify-center">
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={project.title || project.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4 text-center">
            <Layers size={28} className="text-theme-primary mb-1.5 opacity-60" />
            <span className="text-xs font-mono text-slate-300 font-semibold">{project.title}</span>
            <span className="text-[10px] font-mono text-slate-500 mt-0.5">Full Stack Architecture</span>
          </div>
        )}

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-75 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />

        {/* Floating Category & Index Pill */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          {isInternship ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-xl border border-amber-400/50 text-amber-300 text-xs font-mono font-bold shadow-[0_4px_12px_rgba(0,0,0,0.6)] tracking-wide">
              <Briefcase size={12} className="text-amber-400 shrink-0" />
              <span>Enterprise</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-xl border border-sky-400/50 text-sky-300 text-xs font-mono font-bold shadow-[0_4px_12px_rgba(0,0,0,0.6)] tracking-wide">
              <Code2 size={12} className="text-sky-400 shrink-0" />
              <span>Full Stack</span>
            </span>
          )}

          <span className="px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-xl border border-white/20 text-slate-200 text-xs font-mono font-semibold shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            #{String(project.id).padStart(2, '0')}
          </span>
        </div>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-20">
          {!isPrivate && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-theme-primary text-white hover:text-slate-950 border border-white/20 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-lg hover:scale-105"
              aria-label={`View ${project.title} on GitHub`}
              title="View Source Code"
            >
              <FaGithub size={15} />
              <span>Source</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-theme-primary text-slate-950 hover:brightness-110 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-lg hover:scale-105"
              aria-label={`Open live demo of ${project.title}`}
              title="Open Live Application"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {/* ── Card Content & Body ── */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3.5">
        <div className="flex flex-col gap-2.5">
          {/* Header Row: Title & Live indicator */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-theme-primary transition-colors font-mono tracking-tight line-clamp-1">
              {project.title || project.name}
            </h3>
            {project.live && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>

          {/* Description — Clamped 2 lines */}
          <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
            {project.description}
          </p>

          {/* Key Capability Badges (Top 2 items) */}
          {project.features && project.features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {project.features.slice(0, 2).map((feat, i) => (
                <span 
                  key={i} 
                  className="text-[11px] font-mono text-slate-300 bg-white/[0.04] border border-white/5 px-2 py-0.5 rounded-md flex items-center gap-1 max-w-full"
                >
                  <CheckCircle2 size={11} className="text-theme-primary shrink-0" />
                  <span className="truncate">{feat}</span>
                </span>
              ))}
            </div>
          )}

          {/* Tech Stack Badges (Top 4-5 badges) */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {(project.tags || []).slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] border border-white/10 text-slate-300 group-hover:border-theme-primary/30 transition-colors"
              >
                {tag}
              </span>
            ))}
            {(project.tags || []).length > 4 && (
              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.02] border border-white/5 text-slate-500">
                +{(project.tags || []).length - 4}
              </span>
            )}
          </div>
        </div>

        {/* ── Compact Action Footer ── */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/[0.08] mt-auto">
          {!isPrivate ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 px-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-all"
            >
              <FaGithub size={13} className="text-slate-400 group-hover:text-theme-primary transition-colors" />
              <span>Source</span>
            </a>
          ) : (
            <div className="flex-1 py-2 px-3 rounded-xl bg-white/[0.02] border border-white/5 text-slate-500 text-xs font-mono flex items-center justify-center gap-1.5 cursor-not-allowed">
              <Lock size={12} />
              <span>Proprietary</span>
            </div>
          )}

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-theme-primary to-theme-secondary text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-1.5 shadow-[0_0_12px_var(--theme-accent-glow)] hover:brightness-110 transition-all"
            >
              <span>Launch</span>
              <ExternalLink size={12} />
            </a>
          ) : (
            <div className="flex-1 py-2 px-3 rounded-xl bg-white/[0.02] border border-white/5 text-slate-500 text-xs font-mono flex items-center justify-center gap-1">
              <span>Local App</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(ProjectCard);
