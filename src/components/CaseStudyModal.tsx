import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-code text-xs tracking-wider text-cyan-400 uppercase">
              {project.category} · Case Study {project.num}
            </span>

            <h3 className="font-display mt-2 pr-10 text-2xl font-bold text-white">
              {project.title}
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono-code mb-1.5 text-xs font-semibold tracking-wider text-violet-300 uppercase">
                  Problem Statement
                </h4>
                <p className="text-slate-300">{project.caseStudy.problem}</p>
              </div>

              <div>
                <h4 className="font-mono-code mb-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                  Engineering Approach
                </h4>
                <p className="text-slate-300">{project.caseStudy.approach}</p>
              </div>

              <div>
                <h4 className="font-mono-code mb-1.5 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                  Model Architecture
                </h4>
                <div className="font-mono-code rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs leading-relaxed text-cyan-200">
                  {project.caseStudy.architecture}
                </div>
              </div>

              <div>
                <h4 className="font-mono-code mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Key Results
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.caseStudy.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 text-center"
                    >
                      <div className="font-display text-xl font-extrabold text-cyan-300">
                        {r.value}
                      </div>
                      <div className="mt-1 text-xs text-slate-400">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {project.githubUrl && (
              <div className="mt-7 flex justify-end border-t border-slate-800/80 pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
