import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { AI_KB, PROFILE } from '../data/portfolio';

interface Message {
  id: number;
  role: 'bot' | 'user';
  text: string;
}

interface AIAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTIONS = [
  'What projects has Harshit built?',
  'Tell me about his IIT Patna research',
  'What is his AI/ML tech stack?',
  'How can I contact or collaborate?',
];

function findReply(query: string): string {
  const q = query.toLowerCase();
  for (const item of AI_KB) {
    if (item.keywords.some((k) => q.includes(k))) {
      return item.answer;
    }
  }
  return `Great question! For specific details or collaborations, reach Harshit directly at ${PROFILE.email} or explore his code at github.com/${PROFILE.handle}.`;
}

export function AIAssistantDrawer({ open, onClose }: AIAssistantDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'bot',
      text: "Hi! I'm Harshit's Portfolio AI. Ask me about his IIT Patna research, Deep Learning / CV / NLP projects, skills, or how to collaborate.",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || typing) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply: Message = {
        id: Date.now() + 1,
        role: 'bot',
        text: findReply(text),
      };
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
    }, 550);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Ask Harshit's AI"
            className="glass-panel fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-800 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Ask Harshit&apos;s AI
                  </h3>
                  <p className="text-[11px] text-emerald-400">Online · Portfolio Knowledge Base</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      m.role === 'user'
                        ? 'bg-cyan-400 font-medium text-slate-950'
                        : 'border border-slate-800 bg-slate-900/90 text-slate-200'
                    }`}
                  >
                    {m.role === 'bot' && (
                      <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-violet-300 uppercase">
                        <Bot className="h-3 w-3" />
                        <span>Portfolio AI</span>
                      </div>
                    )}
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-xs text-slate-400">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="border-t border-slate-800/80 p-4">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, research, skills..."
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex items-center justify-center rounded-xl bg-cyan-400 px-3.5 text-slate-950 transition hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
