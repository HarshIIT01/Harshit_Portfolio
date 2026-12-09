import { portfolioRetriever, type RetrievedChunk } from './retriever';

export type RagProvider = 'extractive' | 'gemini' | 'openai-compatible' | 'fastapi-backend';

export interface RagConfig {
  provider: RagProvider;
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

const DEFAULT_CONFIG: RagConfig = {
  provider: import.meta.env.VITE_RAG_API_URL ? 'fastapi-backend' : 'extractive',
  apiKey: '',
  baseUrl: import.meta.env.VITE_RAG_API_URL || 'https://api.groq.com/openai/v1',
  model: 'llama-3.3-70b-versatile',
};

const STORAGE_KEY = 'harshit_rag_config_v1';

export function loadRagConfig(): RagConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveRagConfig(cfg: RagConfig): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
}

function buildSystemPrompt(retrieved: RetrievedChunk[]): string {
  const contextBlock = retrieved
    .map(
      (r, idx) =>
        `[Source ${idx + 1}: ${r.chunk.title} (${r.chunk.section}) | BM25=${r.score.toFixed(2)}]\n${r.chunk.content}`
    )
    .join('\n\n---\n\n');

  return [
    'You are the official AI Portfolio Assistant for Harshit Goswami (AI/ML & Fullstack Engineer).',
    'Answer strictly using the retrieved context below. Do NOT fabricate metrics, projects, or facts.',
    'If the answer is not in the retrieved context, say so clearly and suggest contacting harshit.goswami.engg@gmail.com.',
    'Cite source titles naturally when referencing projects or research.',
    '',
    'RETRIEVED CONTEXT:',
    contextBlock || '(No matching chunks retrieved.)',
  ].join('\n');
}

function synthesizeExtractive(query: string, retrieved: RetrievedChunk[]): string {
  if (retrieved.length === 0) {
    return 'No matching records were found in the portfolio index for that query. Try asking about Harshit\'s IIT Patna research, Spacecraft Anomaly Detection, Aegis AML, YieldForge, Secure Registry, YOLOv8, or VIT Chennai education — or connect an LLM key / FastAPI backend in Settings (⚙) for full generative reasoning.';
  }

  const lines = retrieved.slice(0, 3).map((r) => {
    const snippet = r.chunk.content
      .split('\n')
      .slice(0, 3)
      .join(' · ');
    return `• **${r.chunk.title}** (${r.chunk.section}, score ${r.score.toFixed(2)}): ${snippet}`;
  });

  return [
    `Retrieved ${retrieved.length} relevant portfolio chunk(s) for "${query}":`,
    '',
    ...lines,
    '',
    '_Extractive RAG mode active. Click the Settings (⚙) icon above to connect Gemini, Groq/OpenAI, or your FastAPI RAG server for full LLM generation._',
  ].join('\n');
}

export async function runRagQuery(
  query: string,
  history: ChatTurn[],
  config: RagConfig,
  onToken: (partial: string) => void
): Promise<{ answer: string; sources: RetrievedChunk[] }> {
  const sources = portfolioRetriever.retrieve(query, 4);

  if (config.provider === 'extractive' || (!config.apiKey && config.provider !== 'fastapi-backend')) {
    const answer = synthesizeExtractive(query, sources);
    onToken(answer);
    return { answer, sources };
  }

  if (config.provider === 'fastapi-backend') {
    const endpoint = `${config.baseUrl.replace(/\/$/, '')}/api/chat`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, history: history.slice(-6), top_k: 4 }),
    });
    if (!res.ok) {
      throw new Error(`RAG backend error (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as { answer: string };
    onToken(data.answer);
    return { answer: data.answer, sources };
  }

  const systemPrompt = buildSystemPrompt(sources);

  if (config.provider === 'gemini') {
    const model = config.model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(config.apiKey)}`;

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      { role: 'user', parts: [{ text: query }] },
    ];

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.3, maxOutputTokens: 700 },
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini API error (${res.status}): ${await res.text()}`);
    }
    const json = await res.json();
    const text =
      json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') ||
      'Empty response from Gemini.';
    onToken(text);
    return { answer: text, sources };
  }

  // OpenAI-compatible (Groq, OpenAI, Together, Ollama, etc.) with streaming SSE
  const endpoint = `${config.baseUrl.replace(/\/$/, '')}/chat/completions`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model || 'llama-3.3-70b-versatile',
      stream: true,
      temperature: 0.3,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: query },
      ],
    }),
  });

  if (!res.ok || !res.body) {
    throw new Error(`LLM API error (${res.status}): ${await res.text()}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let accumulated = '';
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === '[DONE]') continue;
      try {
        const parsed = JSON.parse(payload);
        const delta = parsed?.choices?.[0]?.delta?.content;
        if (delta) {
          accumulated += delta;
          onToken(accumulated);
        }
      } catch {
        // ignore partial JSON frames
      }
    }
  }

  return { answer: accumulated || 'No output streamed.', sources };
}
