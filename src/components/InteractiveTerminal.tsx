import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolio';

interface TermLine {
  id: number;
  type: 'cmd' | 'out' | 'err';
  text: string;
}

const QUICK_COMMANDS = ['help', 'whoami', 'ls projects', 'cat research', 'skills', 'contact'];

const INITIAL_LINES: TermLine[] = [
  {
    id: 1,
    type: 'out',
    text: 'Harshit Goswami Interactive Shell — type "help" or click a command below.',
  },
];

export function InteractiveTerminal() {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollBottom = () => {
    requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const nextCmdLine: TermLine = { id: Date.now(), type: 'cmd', text: cmd };

    if (lower === 'clear' || lower === 'cls') {
      setLines([]);
      setHistory((prev) => [cmd, ...prev]);
      setHistIdx(-1);
      setInput('');
      return;
    }

    let outputLines: TermLine[] = [];
    const makeOut = (text: string, type: 'out' | 'err' = 'out'): TermLine => ({
      id: Date.now() + Math.random(),
      type,
      text,
    });

    if (lower === 'help') {
      outputLines = [
        makeOut('Available commands:'),
        makeOut('  whoami         — Bio, degree & current role'),
        makeOut('  ls projects    — List all 8 AI/ML & Fullstack projects'),
        makeOut('  cat research   — IIT Patna research internship summary'),
        makeOut('  skills         — Categorized technical stack'),
        makeOut('  contact        — Email, phone, GitHub & LinkedIn'),
        makeOut('  open github    — Open github.com/HarshIIT01'),
        makeOut('  open linkedin  — Open LinkedIn profile'),
        makeOut('  open resume    — Open Resume'),
        makeOut('  clear          — Clear terminal output'),
      ];
    } else if (lower === 'whoami') {
      outputLines = [
        makeOut(`${PROFILE.name} (${PROFILE.handle})`),
        makeOut(`Role     : ${PROFILE.role}`),
        makeOut(`Degree   : ${EDUCATION.degree}`),
        makeOut(`College  : ${EDUCATION.institution} (${EDUCATION.period})`),
        makeOut(`Location : ${PROFILE.location}`),
        makeOut(`Status   : ${PROFILE.availability}`),
      ];
    } else if (lower === 'ls projects' || lower === 'ls' || lower === 'projects') {
      outputLines = PROJECTS.map((p) =>
        makeOut(`[${p.num}] ${p.title} (${p.category}) — ${p.metricValue}`)
      );
    } else if (lower === 'cat research' || lower === 'research') {
      const exp = EXPERIENCE[0];
      outputLines = [
        makeOut(`${exp.title} @ ${exp.organization}`),
        makeOut(`Mentor : ${exp.mentor}`),
        makeOut(`Topic  : ${exp.topic}`),
        ...exp.highlights.map((h) => makeOut(`  • ${h}`)),
      ];
    } else if (lower === 'skills') {
      outputLines = SKILL_CATEGORIES.map((cat) =>
        makeOut(`${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}`)
      );
    } else if (lower === 'contact') {
      outputLines = [
        makeOut(`Email    : ${PROFILE.email}`),
        makeOut(`Phone    : ${PROFILE.phone}`),
        makeOut(`GitHub   : ${PROFILE.githubUrl}`),
        makeOut(`LinkedIn : ${PROFILE.linkedinUrl}`),
      ];
    } else if (lower === 'open github') {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
      outputLines = [makeOut(`Opening ${PROFILE.githubUrl} ...`)];
    } else if (lower === 'open linkedin') {
      window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
      outputLines = [makeOut(`Opening ${PROFILE.linkedinUrl} ...`)];
    } else if (lower === 'open resume') {
      window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
      outputLines = [makeOut('Opening Resume in new tab...')];
    } else {
      outputLines = [
        makeOut(`command not found: "${cmd}". Type "help" for available commands.`, 'err'),
      ];
    }

    setLines((prev) => [...prev, nextCmdLine, ...outputLines]);
    setHistory((prev) => [cmd, ...prev]);
    setHistIdx(-1);
    setInput('');
    scrollBottom();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = QUICK_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <section
      id="terminal"
      className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono-code text-xs tracking-wider text-cyan-400">
            <span className="text-emerald-400">~/portfolio</span>$ ./interactive_shell.sh
          </span>
          <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
            Developer <span className="text-gradient-cyan">Terminal</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                runCommand(cmd);
                inputRef.current?.focus();
              }}
              className="font-mono-code rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              $ {cmd}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        onClick={() => inputRef.current?.focus()}
        className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070b12]/95 shadow-2xl shadow-cyan-950/25 backdrop-blur-md"
      >
        {/* Terminal Titlebar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0b111c] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-code ml-2 flex items-center gap-1.5 text-xs text-slate-400">
              <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
              harshit@portfolio: ~ (bash)
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLines([]);
            }}
            aria-label="Clear terminal"
            className="font-mono-code flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          >
            <Trash2 className="h-3 w-3" />
            <span>clear</span>
          </button>
        </div>

        {/* Output Body */}
        <div
          ref={bodyRef}
          className="font-mono-code h-64 space-y-1.5 overflow-y-auto p-4 text-xs leading-relaxed sm:text-[13px]"
        >
          {lines.map((line) => (
            <div key={line.id} className="whitespace-pre-wrap break-words">
              {line.type === 'cmd' ? (
                <div>
                  <span className="text-emerald-400">harshit@portfolio</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-slate-400">$ </span>
                  <span className="text-white">{line.text}</span>
                </div>
              ) : line.type === 'err' ? (
                <div className="text-rose-400">{line.text}</div>
              ) : (
                <div className="text-slate-300">{line.text}</div>
              )}
            </div>
          ))}

          {/* Active Prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center pt-1"
          >
            <span className="shrink-0 text-emerald-400">harshit@portfolio</span>
            <span className="text-slate-500">:</span>
            <span className="text-cyan-400">~</span>
            <span className="mr-2 text-slate-400">$</span>
            <input
              ref={inputRef}
              id="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help' and press Enter..."
              aria-label="Terminal command input"
              className="w-full bg-transparent text-white placeholder-slate-600 outline-none"
            />
          </form>
        </div>
      </motion.div>
    </section>
  );
}
