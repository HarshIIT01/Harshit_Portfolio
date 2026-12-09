import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';

const ACCENT_STYLES = {
  cyan: {
    bar: 'from-cyan-400 to-sky-400',
    badge: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/10',
  },
  violet: {
    bar: 'from-violet-400 to-fuchsia-400',
    badge: 'text-violet-300 border-violet-400/25 bg-violet-400/10',
  },
  emerald: {
    bar: 'from-emerald-400 to-teal-400',
    badge: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10',
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12">
      <div className="mb-8">
        <span className="font-mono-code text-xs tracking-wider text-cyan-400">
          <span className="text-emerald-400">~/portfolio</span>$ ./inspect_skills.sh --all
        </span>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
          Tech Stack &amp; <span className="text-gradient-cyan">Expertise</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const style = ACCENT_STYLES[category.accent];
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel rounded-3xl p-6 transition hover:border-slate-700/80"
            >
              <div className="mb-5">
                <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                <p className="text-xs text-slate-400">{category.subtitle}</p>
              </div>

              <div className="space-y-3.5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{skill.name}</span>
                      <span
                        className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${style.badge}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${style.bar}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
