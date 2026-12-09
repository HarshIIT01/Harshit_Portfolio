import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  ChevronDown,
  Database,
  Send,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  loadRagConfig,
  runRagQuery,
  saveRagConfig,
  type ChatTurn,
  type RagConfig,
  type RagProvider,
} from '../rag/llmClient';
import type { RetrievedChunk } from '../rag/retriever';

interface UIMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  sources?: RetrievedChunk[];
}

interface RagChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTIONS = [
  'Explain his IIT Patna spacecraft research',
  'Tell me about YieldForge and Aegis AML',
  'What is his computer vision & NLP stack?',
  'How does Secure Registry protect ML weights?',
];

const PROVIDER_LABELS: Record<RagProvider, string> = {
  extractive: 'BM25 Extractive RAG',
  gemini: 'Gemini + BM25 RAG',
  'openai-compatible': 'OpenAI/Groq + BM25 RAG',
  'fastapi-backend': 'FastAPI Vector RAG',
};

export function RagChatDrawer({ open, onClose }: RagChatDrawerProps) {
  const [config, setConfig] = useState<RagConfig>(() => loadRagConfig());
  const [showSettings, setShowSettings] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: "Hello! I'm Harshit's RAG Portfolio AI. Every query retrieves top-k chunks from his portfolio index (projects, IIT Patna research, skills, education) and grounds the answer with source scores.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedSourcesId, setExpandedSourcesId] = useState<number | null>(null);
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
  }, [messages, loading]);

  const handleSaveConfig = (next: RagConfig) => {
    setConfig(next);
    saveRagConfig(next);
    setShowSettings(false);
  };

  const handleSend = async (overrideText?: string) => {
    const query = (overrideText ?? input).trim();
    if (!query || loading) return;

    const userId = Date.now();
    const botId = userId + 1;

    const history: ChatTurn[] = messages.map((m) => ({
      role: m.role,
      content: m.text,
    }));

    setMessages((prev) => [
      ...prev,
      { id: userId, role: 'user', text: query },
      { id: botId, role: 'assistant', text: 'Retrieving context...' },
    ]);
    if (!overrideText) setInput('');
    setLoading(true);

    try {
      const { answer, sources } = await runRagQuery(query, history, config, (partial) => {
        setMessages((prev) =>
          prev.map((m) => (m.id === botId ? { ...m, text: partial } : m))
        );
      });

      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, text: answer, sources } : m))
      );
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Failed to run RAG query.';
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, text: `Error: ${errMsg}` } : m))
      );
    } finally {
      setLoading(false);
    }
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
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Harshit RAG AI"
            className="glass-panel fixed top-0 right-0 z-50 flex h-full w-full max-w-lg flex-col border-l border-slate-800 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Harshit&apos;s RAG AI
                  </h3>
                  <p className="font-mono-code text-[11px] text-emerald-400">
                    {PROVIDER_LABELS[config.provider]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  aria-label="Configure RAG Engine"
                  title="Configure LLM / FastAPI Backend"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                    showSettings
                      ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-300'
                      : 'border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Settings2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close RAG AI"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Settings Panel */}
            {showSettings && (
              <div className="border-b border-slate-800 bg-[#080d16] p-4 text-xs">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-code font-semibold text-cyan-300">
                    RAG Engine Configuration
                  </span>
                  <span className="text-[11px] text-slate-500">Saved locally in browser</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-slate-400">Provider Mode</label>
                    <select
                      value={config.provider}
                      onChange={(e) =>
                        setConfig({ ...config, provider: e.target.value as RagProvider })
                      }
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400/60"
                    >
                      <option value="extractive">BM25 Extractive RAG (No API Key Needed)</option>
                      <option value="gemini">Google Gemini + Client BM25 RAG</option>
                      <option value="openai-compatible">
                        Groq / OpenAI-Compatible + Client BM25 RAG
                      </option>
                      <option value="fastapi-backend">Custom FastAPI Vector RAG Backend</option>
                    </select>
                  </div>

                  {(config.provider === 'openai-compatible' ||
                    config.provider === 'fastapi-backend') && (
                    <div>
                      <label className="mb-1 block text-slate-400">
                        {config.provider === 'fastapi-backend'
                          ? 'FastAPI Backend Base URL'
                          : 'OpenAI-Compatible Base URL'}
                      </label>
                      <input
                        type="url"
                        value={config.baseUrl}
                        onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
                        placeholder={
                          config.provider === 'fastapi-backend'
                            ? 'https://your-rag-api.onrender.com'
                            : 'https://api.groq.com/openai/v1'
                        }
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400/60"
                      />
                    </div>
                  )}

                  {(config.provider === 'gemini' || config.provider === 'openai-compatible') && (
                    <>
                      <div>
                        <label className="mb-1 block text-slate-400">Model Name</label>
                        <input
                          type="text"
                          value={config.model}
                          onChange={(e) => setConfig({ ...config, model: e.target.value })}
                          placeholder={
                            config.provider === 'gemini'
                              ? 'gemini-2.5-flash'
                              : 'llama-3.3-70b-versatile'
                          }
                          className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400/60"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-slate-400">API Key</label>
                        <input
                          type="password"
                          value={config.apiKey}
                          onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                          placeholder="Paste your API key..."
                          className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400/60"
                        />
                      </div>
                    </>
                  )}

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSaveConfig(config)}
                      className="rounded-lg bg-cyan-400 px-3.5 py-1.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      Save Config
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Chat Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-wrap sm:text-sm ${
                      m.role === 'user'
                        ? 'bg-cyan-400 font-medium text-slate-950'
                        : 'border border-slate-800 bg-slate-900/90 text-slate-200'
                    }`}
                  >
                    {m.role === 'assistant' && (
                      <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-violet-300 uppercase">
                        <Bot className="h-3 w-3" />
                        <span>RAG Pipeline</span>
                      </div>
                    )}
                    {m.text}
                  </div>

                  {/* Retrieved Chunks Inspector */}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-1.5 w-full max-w-[90%]">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSourcesId(expandedSourcesId === m.id ? null : m.id)
                        }
                        className="font-mono-code flex items-center gap-1.5 text-[11px] text-cyan-400 transition hover:text-cyan-300"
                      >
                        <Database className="h-3 w-3" />
                        <span>Retrieved {m.sources.length} source chunks</span>
                        <ChevronDown
                          className={`h-3 w-3 transition-transform ${
                            expandedSourcesId === m.id ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {expandedSourcesId === m.id && (
                        <div className="mt-1.5 space-y-1.5 rounded-xl border border-slate-800/90 bg-[#060910] p-2.5">
                          {m.sources.map((s) => (
                            <div
                              key={s.chunk.id}
                              className="rounded-lg border border-slate-800/70 bg-slate-950/80 p-2 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-slate-200">
                                  {s.chunk.title}
                                </span>
                                <span className="font-mono-code text-[10px] text-emerald-400">
                                  score {s.score.toFixed(2)}
                                </span>
                              </div>
                              {s.matchedTerms.length > 0 && (
                                <div className="font-mono-code mt-1 text-[10px] text-slate-500">
                                  matched: {s.matchedTerms.join(', ')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Footer Input */}
            <div className="border-t border-slate-800/80 p-4">
              <div className="mb-3 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, research, architecture..."
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                />
                <button
                  type="submit"
                  disabled={loading}
                  aria-label="Send RAG query"
                  className="flex items-center justify-center rounded-xl bg-cyan-400 px-3.5 text-slate-950 transition hover:bg-cyan-300 disabled:opacity-50"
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
