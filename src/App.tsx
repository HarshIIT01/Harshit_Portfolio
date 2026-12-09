import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { NeuralCanvas } from './components/NeuralCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ContactSection } from './components/ContactSection';
import { PROFILE, type Project } from './data/portfolio';

const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const RagChatDrawer = lazy(() =>
  import('./components/RagChatDrawer').then((m) => ({ default: m.RagChatDrawer }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [ragOpen, setRagOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setToast(`Copied ${PROFILE.email}`);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />

      <div className="bg-grid-pattern relative min-h-screen overflow-x-hidden bg-[#06080d] text-slate-100">
        <NeuralCanvas />

        <Navbar onOpenCommand={() => setCmdOpen(true)} onOpenRag={() => setRagOpen(true)} />

        <main>
          <Hero onOpenRag={() => setRagOpen(true)} />
          <AboutBento />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <InteractiveTerminal />
          <ContactSection onCopyEmail={copyEmail} />
        </main>

        <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-8 lg:px-12">
            <p className="font-mono-code">
              <span className="text-emerald-400">~/portfolio</span> &copy;{' '}
              {new Date().getFullYear()}{' '}
              <span className="font-semibold text-white">{PROFILE.name}</span> · exit 0
            </p>
            <div className="flex items-center gap-5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-300"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan-300"
              >
                LinkedIn
              </a>
              <a href={`mailto:${PROFILE.email}`} className="transition hover:text-cyan-300">
                Email
              </a>
              <a
                href="#hero"
                aria-label="Back to top"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </footer>

        <Suspense fallback={null}>
          {selectedProject && (
            <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          )}
          {ragOpen && <RagChatDrawer open={ragOpen} onClose={() => setRagOpen(false)} />}
          {cmdOpen && (
            <CommandPalette
              open={cmdOpen}
              onClose={() => setCmdOpen(false)}
              onOpenRag={() => setRagOpen(true)}
              onCopyEmail={copyEmail}
            />
          )}
        </Suspense>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="glass-panel fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border-emerald-400/30 px-4 py-2.5 text-xs font-medium text-emerald-300 shadow-xl"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
