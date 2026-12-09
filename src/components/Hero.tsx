import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenRag: () => void;
}

export function Hero({ onOpenRag }: HeroProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.roles[roleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (displayed.length < current.length) {
            setDisplayed(current.slice(0, displayed.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else {
          if (displayed.length > 0) {
            setDisplayed(current.slice(0, displayed.length - 1));
          } else {
            setDeleting(false);
            setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
          }
        }
      },
      deleting ? 38 : 72
    );

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-1rem)] w-full max-w-[1600px] items-center px-4 pt-24 pb-12 sm:px-8 lg:px-12 lg:pt-28"
    >
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 -z-10 h-80 w-80 rounded-full bg-cyan-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-10 -z-10 h-80 w-80 rounded-full bg-violet-500/12 blur-[120px]"
      />

      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 xl:col-span-8"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono-code">status: {PROFILE.availability}</span>
          </div>

          <div className="font-mono-code mb-2 text-xs text-slate-500">
            <span className="text-emerald-400">harshit@portfolio</span>
            <span className="text-slate-600">:</span>
            <span className="text-cyan-400">~</span>
            <span className="text-slate-400">$ whoami</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
            Harshit{' '}
            <span className="text-gradient-cyan block sm:inline">Goswami</span>
          </h1>

          <div className="font-mono-code mt-4 flex min-h-[1.85rem] max-w-2xl items-center gap-2 rounded-xl border border-slate-800/80 bg-[#080c14]/90 px-3.5 py-2 text-sm text-cyan-300 sm:text-base">
            <Terminal className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="text-slate-500">&gt;</span>
            <span>{displayed}</span>
            <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400" />
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PROFILE.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              <span>ls ./projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenRag}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500/25"
            >
              <Sparkles className="h-4 w-4 text-violet-300" />
              <span>Ask RAG AI</span>
            </button>

            <a
              href="#terminal"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <Terminal className="h-4 w-4 text-cyan-400" />
              <span>Terminal</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              <span>Resume</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
              <span>github.com/{PROFILE.handle}</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="font-mono-code text-slate-500">
              VIT Chennai &apos;27 · IIT Patna Research
            </span>
          </div>
        </motion.div>

        {/* Right Portrait + Signature Stack: harshit-hero.png (399x626) + harshit-secondary.png (1626x640) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:ml-auto lg:mr-0 xl:col-span-4"
        >
          <div className="glass-panel overflow-hidden rounded-2xl p-3 shadow-2xl shadow-cyan-950/40">
            {/* Terminal Window Header */}
            <div className="mb-2.5 flex items-center justify-between border-b border-slate-800/80 px-1 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono-code text-[10px] text-slate-400">
                profile_feed.sh
              </span>
            </div>

            {/* Primary Portrait: natural 399x626 ratio, uncropped */}
            <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1526]">
              <img
                src="./images/harshit-hero.png"
                alt="Harshit Goswami"
                loading="eager"
                decoding="async"
                className="mx-auto block max-h-[340px] w-full object-contain object-bottom"
              />
            </div>

            {/* Secondary Signature Graphic directly beneath harshit-hero.png: natural 1626x640 ratio, uncropped */}
            <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d1526] px-4 py-2.5">
              <img
                src="./images/harshit-secondary.png"
                alt="Harshit Goswami signature"
                loading="eager"
                decoding="async"
                className="mx-auto block h-auto max-h-[84px] w-full object-contain"
              />
            </div>

            {/* Compact Telemetry Strip */}
            <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-xl border border-slate-800/80 bg-[#05070b]/90 p-2 text-center">
              <div>
                <div className="font-mono-code text-xs font-bold text-cyan-300">0.971</div>
                <div className="text-[10px] text-slate-400">GNN-VAE F1</div>
              </div>
              <div className="border-x border-slate-800">
                <div className="font-mono-code text-xs font-bold text-violet-300">91%</div>
                <div className="text-[10px] text-slate-400">YOLOv8 Acc</div>
              </div>
              <div>
                <div className="font-mono-code text-xs font-bold text-emerald-300">8</div>
                <div className="text-[10px] text-slate-400">Projects</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
