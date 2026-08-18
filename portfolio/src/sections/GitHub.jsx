import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Star, GitFork, ExternalLink, GitPullRequest, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { fadeInUp, staggerContainer, cardReveal, viewportOnce } from '../animations/variants';
import GlowCard from '../components/ui/GlowCard';
import { GitHubCalendar } from 'react-github-calendar';
import { PROJECTS } from '../data/projects';
import { useTheme } from '../hooks/useTheme';

// Language → dot color mapping
const LANG_COLORS = {
  JavaScript:  'bg-yellow-400',
  TypeScript:  'bg-blue-400',
  Python:      'bg-green-400',
  HTML:        'bg-orange-500',
  CSS:         'bg-purple-400',
  'HTML/CSS':  'bg-orange-500',
  React:       'bg-cyan-400',
  'React.js':  'bg-cyan-400',
  'Node.js':   'bg-green-500',
  default:     'bg-slate-400',
};

function getLangColor(lang) {
  return LANG_COLORS[lang] || LANG_COLORS.default;
}

function parseRepo(url) {
  if (!url) return null;
  const match = url.match(/github\.com\/([^/]+\/[^/]+)/);
  return match ? match[1] : null;
}

// ── Skeleton card ──
const RepoSkeleton = () => (
  <GlowCard className="flex flex-col gap-4 p-5 animate-pulse">
    <div className="flex items-center justify-between">
      <div className="h-3 w-32 bg-slate-700/60 rounded" />
      <div className="h-4 w-4 bg-slate-700/60 rounded" />
    </div>
    <div className="h-2 w-full bg-slate-700/40 rounded" />
    <div className="h-2 w-3/4 bg-slate-700/40 rounded" />
    <div className="flex gap-4">
      <div className="h-2 w-16 bg-slate-700/40 rounded" />
      <div className="h-2 w-10 bg-slate-700/40 rounded" />
      <div className="h-2 w-10 bg-slate-700/40 rounded" />
    </div>
  </GlowCard>
);

// ── Repo card ──
const RepoCard = ({ project, repo }) => {
  const langColor  = getLangColor(repo?.language || project.techStack?.[0]);
  const repoName   = parseRepo(project.github)?.split('/')[1] ?? project.name;

  return (
    <GlowCard className="flex flex-col gap-4 p-5 h-full group">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold font-mono text-sm tracking-tight text-white group-hover:text-theme-primary transition-colors leading-snug">
          {repoName}
        </h3>
        <motion.a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.15, rotate: -5 }}
          className="shrink-0 text-slate-500 hover:text-theme-primary transition-colors"
          aria-label={`Open ${repoName} on GitHub`}
        >
          <ExternalLink size={14} />
        </motion.a>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-400 line-clamp-2 flex-1 leading-relaxed">
        {project.description}
      </p>

      {/* Meta row */}
      <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400 flex-wrap pt-2 border-t border-white/5">
        <span className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${langColor} shrink-0`} />
          {repo?.language || project.techStack?.[0]}
        </span>
        <span className="flex items-center gap-1">
          <Star size={11} className="text-yellow-400/80" />
          {repo?.stars ?? '—'}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={11} className="text-blue-400/80" />
          {repo?.forks ?? '—'}
        </span>
        {project.live && (
          <motion.a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            whileHover={{ x: 2 }}
            className="ml-auto text-theme-primary hover:text-theme-secondary transition-colors flex items-center gap-1 theme-transition"
            aria-label={`Live demo of ${repoName}`}
          >
            Live Demo <ExternalLink size={10} />
          </motion.a>
        )}
      </div>
    </GlowCard>
  );
};

// ── Main Section ──
const GitHub = () => {
  const username       = 'Satyaranjan7777';
  const publicProjects = PROJECTS.filter((p) => p.github);
  const { currentThemeObj } = useTheme();

  const [repoData, setRepoData] = useState({});
  const [loading, setLoading]   = useState(true);
  const [calendarError, setCalendarError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchAll = async () => {
      const CACHE_KEY = 'github_repo_cache_v2';
      const CACHE_EXPIRY = 3600000; // 1 hour

      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const { timestamp, data } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_EXPIRY) {
            if (isMounted) {
              setRepoData(data);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Fallback
      }

      const results = {};
      await Promise.all(
        publicProjects.map(async (project) => {
          const repoPath = parseRepo(project.github);
          if (!repoPath) return;
          try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);
            
            const res = await fetch(`https://api.github.com/repos/${repoPath}`, {
              signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (res.ok) {
              const data = await res.json();
              results[project.id] = {
                stars:    data.stargazers_count,
                forks:    data.forks_count,
                language: data.language || project.techStack?.[0] || 'JavaScript',
              };
            } else {
              results[project.id] = {
                stars:    '0',
                forks:    '0',
                language: project.techStack?.[0] || 'JavaScript',
              };
            }
          } catch {
            results[project.id] = {
              stars:    '0',
              forks:    '0',
              language: project.techStack?.[0] || 'JavaScript',
            };
          }
        })
      );

      if (isMounted) {
        setRepoData(results);
        setLoading(false);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: results }));
        } catch {
          // Ignore
        }
      }
    };

    fetchAll();
    return () => { isMounted = false; };
  }, []);

  const calendarTheme = currentThemeObj?.calendarTheme || {
    light: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
    dark:  ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <section id="github" className="py-24 relative overflow-hidden lazy-section bg-transparent">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col gap-10"
        >
          {/* Header */}
          <div className="flex flex-col gap-2 text-left items-start">
            <div className="inline-flex items-center gap-2 text-theme-tertiary font-mono text-xs sm:text-sm tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-tertiary animate-pulse" />
              <span>[ 05 // CODE ACTIVITY ]</span>
            </div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white section-heading-line"
            >
              &lt; GITHUB_ACTIVITY /&gt;
            </motion.h2>
            <p className="text-slate-400 max-w-xl text-sm sm:text-base">
              Real-time commit contributions, public repositories, and open source code activity.
            </p>
          </div>

          {/* ── Contribution Calendar ── */}
          <motion.div
            variants={fadeInUp}
            className="w-full overflow-hidden rounded-2xl
                       border border-white/10
                       bg-white/[0.03]
                       p-6 backdrop-blur-xl
                       shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.1)]
                       hover:border-theme-primary/40
                       hover:bg-white/[0.06]
                       transition-all duration-500"
          >
            <div className="flex justify-center items-center overflow-x-auto pb-2 custom-scrollbar">
              {!calendarError ? (
                <GitHubCalendar
                  username={username}
                  blockSize={13}
                  blockMargin={4}
                  theme={calendarTheme}
                  fontSize={12}
                  showWeekdayLabels
                  onError={() => setCalendarError(true)}
                  renderBlock={(block, activity) =>
                    React.cloneElement(block, {
                      title: `${activity.count} contributions on ${activity.date}`,
                    })
                  }
                />
              ) : (
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 py-6">
                  <ShieldAlert size={16} className="text-amber-400" />
                  <span>GitHub activity feed currently cached. Visit GitHub profile for live stream.</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* ── Repo Cards ── */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {loading
              ? publicProjects.map((p) => (
                  <motion.div key={p.id} variants={cardReveal}>
                    <RepoSkeleton />
                  </motion.div>
                ))
              : publicProjects.map((project) => (
                  <motion.div key={project.id} variants={cardReveal}>
                    <RepoCard project={project} repo={repoData[project.id]} />
                  </motion.div>
                ))
            }
          </motion.div>

          {/* ── View Full Profile ── */}
          <motion.div variants={fadeInUp} className="flex justify-center pt-2">
            <motion.a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-theme-primary/50 text-xs font-mono font-bold text-white hover:text-theme-primary flex items-center gap-2 tracking-widest uppercase transition-all shadow-lg"
            >
              <FaGithub size={16} />
              <span>EXPLORE GITHUB ARCHIVE</span>
              <ArrowUpRight size={14} className="text-theme-primary" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(GitHub);
