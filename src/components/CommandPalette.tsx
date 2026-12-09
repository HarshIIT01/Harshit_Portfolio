import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  FileText,
  Github,
  Linkedin,
  Search,
  Sparkles,
  User,
  Layers,
  Cpu,
  Mail,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenRag: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette({ open, onClose, onOpenRag, onCopyEmail }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const jumpTo = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions = [
    { label: 'Go to About & IIT Patna Research', icon: User, run: () => jumpTo('about') },
    { label: 'Go to Skills & Tech Stack', icon: Cpu, run: () => jumpTo('skills') },
    { label: 'Go to AI/ML Projects', icon: Layers, run: () => jumpTo('projects') },
    {
      label: 'Open Interactive Terminal',
      icon: Terminal,
      run: () => {
        jumpTo('terminal');
        setTimeout(() => document.getElementById('terminal-input')?.focus(), 450);
      },
    },
    { label: 'Go to Contact', icon: Mail, run: () => jumpTo('contact') },
    {
      label: "Open Harshit's RAG AI",
      icon: Sparkles,
      run: () => {
        onClose();
        onOpenRag();
      },
    },
    {
      label: 'Copy Email Address',
      icon: Copy,
      run: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      label: 'Open Resume (Google Drive)',
      icon: FileText,
      run: () => {
        window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      label: 'Open GitHub Profile',
      icon: Github,
      run: () => {
        window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      label: 'Open LinkedIn Profile',
      icon: Linkedin,
      run: () => {
        window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
              />
              <span className="font-mono-code rounded border border-slate-700 px-1.5 py-0.5 text-[10px] text-slate-400">
                ESC
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">No matching commands.</p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-cyan-400/10 hover:text-cyan-300"
                    >
                      <Icon className="h-4 w-4 text-slate-400" />
                      <span>{item.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
