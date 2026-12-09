"""
Harshit Goswami — Portfolio Vector RAG Backend (FastAPI + SentenceTransformers)
"""
import os
from typing import List, Optional

import httpx
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer

PORTFOLIO_CHUNKS = [
    {
        "id": "profile",
        "title": "Harshit Goswami — Profile",
        "text": (
            "Harshit Goswami (HarshIIT01) is an AI/ML & Fullstack Engineer pursuing B.Tech CSE (AIML) "
            "at VIT Chennai (2023–2027). Location: Chennai, Tamil Nadu, India. "
            "Email: harshit.goswami.engg@gmail.com | GitHub: https://github.com/HarshIIT01"
        ),
    },
    {
        "id": "iitp-research",
        "title": "Research Intern @ IIT Patna",
        "text": (
            "Research Intern at Indian Institute of Technology (IIT), Patna under Dr. Somanath Pradhan "
            "on 'Anomaly Detection in Spacecraft Using Deep Learning'. GNN-VAE achieved F1 = 0.971 "
            "(matching STGLR ≈ 0.98), and multi-modal fusion reduced detection delay from 5.2 to 3.1 steps."
        ),
    },
    {
        "id": "aegis-aml",
        "title": "Aegis — AML Intelligence Platform",
        "text": (
            "Streamlit-based Anti-Money Laundering investigation dashboard for compliance analysts "
            "featuring natural language queries, transaction network graph visualization, and AI-assisted "
            "investigation workflows. Repo: https://github.com/HarshIIT01/AML-Intelligence-Platform-"
        ),
    },
    {
        "id": "yieldforge",
        "title": "YieldForge — Bond Pricing & Demand Engine",
        "text": (
            "Deterministic, high-throughput, auditable bond pricing engine and demand-elasticity analyzer "
            "built for the Yubi Engineering Campus Challenge with FastAPI /v1/* REST APIs, Decimal prec=40 "
            "reference pricing, vectorized NumPy fast path, ProcessPoolExecutor, and SHA-256 run manifests. "
            "Repo: https://github.com/HarshIIT01/YieldForge"
        ),
    },
    {
        "id": "secure-registry",
        "title": "Secure Registry — AI Model Supply Chain Security",
        "text": (
            "Secure ML model registry guaranteeing weight integrity, non-repudiation, backdoor/tamper "
            "detection, and copyright traceability across ML supply chains. "
            "Repo: https://github.com/HarshIIT01/Secure-Registry"
        ),
    },
    {
        "id": "yolov8-cv",
        "title": "Real-Time Object Detection & Classification System",
        "text": (
            "Dual-pipeline CV system using YOLOv8, EfficientNet, and MobileNetV2 with Mosaic/MixUp "
            "augmentation, cosine LR scheduling, and ONNX/TFLite export achieving 91% Top-5 accuracy at 30 FPS. "
            "Repo: https://github.com/HarshIIT01/Real-Time-Object-Detection-Classification-System"
        ),
    },
    {
        "id": "transliteration",
        "title": "Hinglish-to-Devanagari Transliteration Engine",
        "text": (
            "Hybrid neural transliteration pipeline using BiGRU Seq2Seq + Bahdanau Attention, BPE, "
            "3-stage curriculum learning on Aksharantar/Dakshina, and INT8 ONNX export achieving 88.1% accuracy. "
            "Repo: https://github.com/HarshIIT01/Transliteration-Engire"
        ),
    },
    {
        "id": "society-tracker",
        "title": "Society Maintenance Tracker (Fullstack)",
        "text": (
            "Fullstack apartment maintenance tracker built with React SPA, Node/Express, PostgreSQL, "
            "role-based auth, photo complaints, audit trails, and Docker Compose configs. "
            "Repo: https://github.com/HarshIIT01/Society-Maintenance-System"
        ),
    },
]

app = FastAPI(title="Harshit Portfolio RAG API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

embedder = SentenceTransformer(os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2"))
chunk_embeddings = embedder.encode(
    [c["text"] for c in PORTFOLIO_CHUNKS],
    normalize_embeddings=True,
)


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    query: str
    history: Optional[List[ChatMessage]] = None
    top_k: int = 4


@app.get("/health")
def health():
    return {"status": "ok", "chunks": len(PORTFOLIO_CHUNKS)}


@app.post("/api/chat")
async def chat(req: ChatRequest):
    q_vec = embedder.encode([req.query], normalize_embeddings=True)[0]
    scores = np.dot(chunk_embeddings, q_vec)
    top_indices = np.argsort(scores)[::-1][: max(1, min(req.top_k, len(PORTFOLIO_CHUNKS)))]

    retrieved = [
        {
            "id": PORTFOLIO_CHUNKS[i]["id"],
            "title": PORTFOLIO_CHUNKS[i]["title"],
            "score": float(scores[i]),
            "text": PORTFOLIO_CHUNKS[i]["text"],
        }
        for i in top_indices
    ]

    llm_api_key = os.getenv("LLM_API_KEY", "")
    llm_base_url = os.getenv("LLM_BASE_URL", "https://api.groq.com/openai/v1").rstrip("/")
    llm_model = os.getenv("LLM_MODEL", "llama-3.3-70b-versatile")

    if not llm_api_key:
        raise HTTPException(
            status_code=500,
            detail="Set LLM_API_KEY environment variable on the FastAPI server.",
        )

    context_block = "\n\n".join(
        f"[{r['title']} | sim={r['score']:.3f}]\n{r['text']}" for r in retrieved
    )
    system_prompt = (
        "You are Harshit Goswami's Portfolio RAG Assistant. Answer strictly from the retrieved context. "
        "Do not fabricate facts.\n\nRETRIEVED CONTEXT:\n" + context_block
    )

    messages = [{"role": "system", "content": system_prompt}]
    if req.history:
        for m in req.history[-6:]:
            messages.append({"role": m.role, "content": m.content})
    messages.append({"role": "user", "content": req.query})

    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(
            f"{llm_base_url}/chat/completions",
            headers={"Authorization": f"Bearer {llm_api_key}"},
            json={"model": llm_model, "messages": messages, "temperature": 0.3},
        )
        if resp.status_code >= 400:
            raise HTTPException(status_code=resp.status_code, detail=resp.text)
        data = resp.json()
        answer = data["choices"][0]["message"]["content"]

    return {"answer": answer, "sources": retrieved}
