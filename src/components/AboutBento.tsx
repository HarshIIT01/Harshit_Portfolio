import { motion } from 'framer-motion';
import { Award, Briefcase, Cpu, GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio';

export function AboutBento() {
  const exp = EXPERIENCE[0];

  return (
    <section id="about" className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-8">
        <span className="font-mono-code text-xs tracking-wider text-cyan-400">
          <span className="text-emerald-400">~/portfolio</span>$ cat about_research.md
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
          Engineering <span className="text-gradient-cyan">Intelligent Systems</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Bio Card (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">About Me</h3>
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {PROFILE.bioParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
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
