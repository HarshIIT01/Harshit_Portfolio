import { buildPortfolioCorpus, type RagChunk } from './corpus';

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'how', 'in', 'is', 'it', 'me', 'of', 'on', 'or', 'that', 'the', 'their', 'this',
  'to', 'was', 'what', 'when', 'where', 'which', 'who', 'with', 'you', 'your',
  'about', 'tell', 'can', 'does', 'do', 'his', 'her', 'harshit',
]);

export interface RetrievedChunk {
  chunk: RagChunk;
  score: number;
  matchedTerms: string[];
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

export class BM25Retriever {
  private chunks: RagChunk[];
  private docTokens: string[][];
  private titleTokens: string[][];
  private idf: Map<string, number>;
  private avgdl: number;

  constructor(chunks: RagChunk[] = buildPortfolioCorpus()) {
    this.chunks = chunks;
    this.docTokens = chunks.map((c) => tokenize(`${c.title} ${c.section} ${c.content}`));
    this.titleTokens = chunks.map((c) => tokenize(`${c.title} ${c.section}`));
    const totalLen = this.docTokens.reduce((acc, d) => acc + d.length, 0);
    this.avgdl = totalLen / Math.max(1, chunks.length);

    const df = new Map<string, number>();
    for (const tokens of this.docTokens) {
      for (const term of new Set(tokens)) {
        df.set(term, (df.get(term) ?? 0) + 1);
      }
    }

    const N = chunks.length;
    this.idf = new Map<string, number>();
    for (const [term, freq] of df.entries()) {
      this.idf.set(term, Math.log(1 + (N - freq + 0.5) / (freq + 0.5)));
    }
  }

  retrieve(query: string, topK = 4): RetrievedChunk[] {
    const qTerms = Array.from(new Set(tokenize(query)));
    if (qTerms.length === 0) {
      return this.chunks.slice(0, topK).map((chunk) => ({
        chunk,
        score: 0.5,
        matchedTerms: [],
      }));
    }

    const k1 = 1.5;
    const b = 0.75;

    const scored: RetrievedChunk[] = this.chunks.map((chunk, idx) => {
      const tokens = this.docTokens[idx];
      const titleSet = new Set(this.titleTokens[idx]);
      const dl = tokens.length;
      const tf = new Map<string, number>();
      for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);

      let score = 0;
      const matchedTerms: string[] = [];

      for (const term of qTerms) {
        const freq = tf.get(term) ?? 0;
        if (freq > 0) {
          matchedTerms.push(term);
          const idf = this.idf.get(term) ?? 0.1;
          const denom = freq + k1 * (1 - b + (b * dl) / this.avgdl);
          score += idf * ((freq * (k1 + 1)) / denom);
          if (titleSet.has(term)) score += 0.65;
        }
      }

      return { chunk, score, matchedTerms };
    });

    return scored
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

export const portfolioRetriever = new BM25Retriever();
