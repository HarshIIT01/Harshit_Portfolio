import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  FileCode2,
  FileJson,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio';

type FileTab = 'about.md' | 'iitp_research.py' | 'education.json';

export function AboutBento() {
  const [activeTab, setActiveTab] = useState<FileTab>('about.md');
  const exp = EXPERIENCE[0];

  return (
    <section
      id="about"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12"
    >
      <div className="mb-8">
        <span className="font-mono-code text-xs tracking-wider text-cyan-400">
          <span className="text-emerald-400">~/portfolio</span>$ cat about_research.md
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
          Engineering <span className="text-gradient-cyan">Intelligent Systems</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* IDE File-Tab Workspace Card (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-panel flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-7"
        >
          {/* VS Code-style File Tab Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800/80 bg-[#080d16]/90 px-3 pt-2.5">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'about.md', icon: FileText, color: 'text-cyan-300' },
                  { id: 'iitp_research.py', icon: FileCode2, color: 'text-emerald-300' },
                  { id: 'education.json', icon: FileJson, color: 'text-amber-300' },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`font-mono-code flex items-center gap-1.5 rounded-t-xl border-t border-x px-3 py-2 text-xs transition ${
                      isActive
                        ? 'border-slate-700/80 bg-[#0d1422] text-white'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${tab.color}`} />
                    <span>{tab.id}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono-code hidden items-center gap-1.5 pb-2 text-[11px] text-slate-500 sm:flex">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {PROFILE.location}
            </span>
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6 sm:p-7">
            {activeTab === 'about.md' && (
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    # {PROFILE.name} — {PROFILE.role}
                  </h3>
                </div>
                {PROFILE.bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}

            {activeTab === 'iitp_research.py' && (
              <pre className="font-mono-code overflow-x-auto rounded-2xl border border-slate-800/80 bg-[#060910] p-4 text-xs leading-relaxed text-slate-300">
                <code>
                  <span className="text-violet-400">research_internship</span> = {'{\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;institute&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{exp.organization}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;role&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{exp.title}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;supervisor&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{exp.mentor}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;topic&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{exp.topic}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;results&quot;</span>: {'{\n'}
                  {'    '}
                  <span className="text-cyan-300">&quot;gnn_vae_f1&quot;</span>:{' '}
                  <span className="text-amber-300">0.971</span>,{'\n'}
                  {'    '}
                  <span className="text-cyan-300">&quot;detection_delay&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;3.1 steps (from 5.2)&quot;</span>,{'\n'}
                  {'  }'},{'\n'}
                  {'}'}
                </code>
              </pre>
            )}

            {activeTab === 'education.json' && (
              <pre className="font-mono-code overflow-x-auto rounded-2xl border border-slate-800/80 bg-[#060910] p-4 text-xs leading-relaxed text-slate-300">
                <code>
                  {'{\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;institution&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{EDUCATION.institution}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;degree&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{EDUCATION.degree}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;timeline&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{EDUCATION.period}&quot;</span>,{'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;focus&quot;</span>: [
                  {EDUCATION.highlights.map((h, i) => (
                    <span key={h}>
                      {'\n    '}
                      <span className="text-amber-200">&quot;{h}&quot;</span>
                      {i < EDUCATION.highlights.length - 1 ? ',' : ''}
                    </span>
                  ))}
                  {'\n  ]\n}'}
                </code>
              </pre>
            )}
          </div>

          {/* Mini IDE Status Bar */}
          <div className="font-mono-code flex items-center justify-between border-t border-slate-800/80 bg-[#080d16]/90 px-4 py-1.5 text-[11px] text-slate-500">
            <span className="text-cyan-400">main*</span>
            <span>UTF-8 · {activeTab}</span>
          </div>
        </motion.div>

        {/* Education + Quick Facts (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.08 }}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          <div className="glass-panel rounded-3xl p-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono-code text-[11px] tracking-wider text-violet-300 uppercase">
                  Education
                </span>
                <h3 className="font-display text-base font-bold text-white">
                  {EDUCATION.institution}
                </h3>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-200">{EDUCATION.degree}</p>
            <p className="font-mono-code mt-1 text-xs text-cyan-300">{EDUCATION.period}</p>
            <ul className="mt-4 space-y-2">
              {EDUCATION.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel grid grid-cols-2 gap-3 rounded-3xl p-5">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
              <div className="font-display text-2xl font-extrabold text-cyan-300">91%</div>
              <div className="mt-1 text-xs text-slate-400">Peak Vision Model Accuracy (YOLOv8)</div>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4">
              <div className="font-display text-2xl font-extrabold text-violet-300">3.1 steps</div>
              <div className="mt-1 text-xs text-slate-400">Spacecraft Anomaly Detection Delay</div>
            </div>
          </div>
        </motion.div>

        {/* IIT Patna Research Experience Full-Width Bento (12 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.12 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-[80px]"
          />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {exp.title} — <span className="text-cyan-300">{exp.organization}</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Supervised by <span className="text-slate-200">{exp.mentor}</span> · Topic:{' '}
                  <span className="text-slate-200">{exp.topic}</span>
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Award className="h-3.5 w-3.5" />
              {exp.badge}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">{exp.description}</p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {exp.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-2xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 text-xs text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
