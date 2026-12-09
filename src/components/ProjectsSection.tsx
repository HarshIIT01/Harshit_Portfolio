import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const FILTERS: Array<{ key: 'all' | Project['filterKey']; label: string }> = [
  { key: 'all', label: 'All Systems' },
  { key: 'dl', label: 'Deep Learning' },
  { key: 'genai', label: 'GenAI / FinTech' },
  { key: 'cv', label: 'Computer Vision' },
  { key: 'nlp', label: 'NLP' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'web', label: 'Full Stack / Deployed' },
];

function SpotlightCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(project)}
      className="glass-panel group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-6 transition hover:border-cyan-400/35"
    >
      {/* Mouse-tracking spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(34, 211, 238, 0.12), transparent 65%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="font-mono-code text-xs font-semibold text-slate-500">
            {project.num}
          </span>
          <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-white transition group-hover:text-cyan-300">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-4 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-3 text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-emerald-300">Impact: </span>
          {project.impact}
        </div>
      </div>

      <div className="relative z-10 mt-5 space-y-4">
        {/* Metric */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-400">{project.metricLabel}</span>
            <span className="font-mono-code font-semibold text-cyan-300">
              {project.metricValue}
            </span>
          </div>
          {typeof project.metricPercent === 'number' && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-700"
                style={{ width: `${project.metricPercent}%` }}
              />
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-0.5 text-[11px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between border-t border-slate-800/70 pt-3.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 transition group-hover:translate-x-0.5">
            <Layers className="h-3.5 w-3.5" />
            <span>View Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | Project['filterKey']>('all');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter);

  return (
    <section id="projects" className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono-code text-xs tracking-wider text-cyan-400">
            <span className="text-emerald-400">~/portfolio</span>$ ls -la ./projects
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
            AI/ML Systems &amp; <span className="text-gradient-cyan">Case Studies</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-1.5">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  active ? 'text-slate-950' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-cyan-400"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <SpotlightCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </motion.div>
    </section>
  );
}
