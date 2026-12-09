# Portfolio Vector RAG Backend (FastAPI)

Dense vector-retrieval RAG server powered by `sentence-transformers` (`all-MiniLM-L6-v2`) and any OpenAI-compatible LLM endpoint (Groq, OpenAI, Together, etc.).

## Run Locally

```bash
cd rag-backend
pip install -r requirements.txt
export LLM_API_KEY="your-groq-or-openai-key"
uvicorn app:app --host 0.0.0.0 --port 8000
```

## Connect to Portfolio Frontend

In the portfolio's **RAG AI** drawer, click **Settings (⚙)** → choose **Custom FastAPI Vector RAG Backend** → enter `http://localhost:8000` (or your deployed Render/Railway URL).
