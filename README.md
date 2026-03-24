# 🧠 AI Document Assistant (RAG-Based)

A full-stack AI application that allows users to upload documents and interact with them using natural language.
Built using a **Retrieval-Augmented Generation (RAG)** pipeline with semantic search and LLM-powered responses.

---

## 🚀 Features

* 📄 Upload PDF documents
* 🔍 Semantic search using vector embeddings (FAISS)
* 🤖 AI-powered answers grounded in document context
* 🧾 Source-aware responses (with references)
* 🧠 Markdown-formatted outputs (headings, bullets, code blocks)
* ⚡ Real-time chat interface (Claude-style UI)
* 🎯 Clean, minimal frontend with modern UX

---

## 🏗️ Architecture

```
User Query
   ↓
FastAPI Backend (/ask)
   ↓
FAISS Vector Search (Top-K Chunks)
   ↓
Context Injection
   ↓
LLM (Groq - LLaMA 3)
   ↓
Markdown Response → Frontend
```

---

## 🧠 How It Works

1. **Upload**

   * PDF is parsed into raw text
   * Text is split into overlapping chunks

2. **Embedding**

   * Each chunk is converted into a vector using Sentence Transformers

3. **Indexing**

   * Vectors are stored in a FAISS index for fast similarity search

4. **Query**

   * User question is embedded
   * Top-K relevant chunks are retrieved

5. **Generation**

   * Retrieved chunks are passed as context to the LLM
   * LLM generates a structured, Markdown-formatted answer

---

## 🛠️ Tech Stack

### Backend

* FastAPI
* FAISS (vector search)
* Sentence Transformers (`all-MiniLM-L6-v2`)
* Groq API (LLaMA 3 models)
* Python

### Frontend

* React (Vite)
* Tailwind CSS
* React Markdown
* Syntax Highlighting

---

## 📂 Project Structure

```
backend/
  main.py
  ragPipeline.py
  pdfParser.py

frontend/
  src/
    components/
    pages/
    services/
```

---

## ⚙️ Setup

### 1. Clone Repo

```bash
git clone https://github.com/yourusername/ai-doc-assistant.git
cd ai-doc-assistant
```

---

### 2. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create `.env`:

```
GROQ_API_KEY=your_api_key_here
```

Run server:

```bash
uvicorn main:app --reload
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints

### POST `/upload`

Upload a PDF file

**Response:**

```json
{
  "message": "PDF processed",
  "chunks": 42
}
```

---

### POST `/ask`

Ask a question about the document

**Request:**

```json
{
  "question": "What is the main idea?"
}
```

**Response:**

```json
{
  "answer": "...",
  "sources": [
    { "id": 0, "preview": "..." }
  ]
}
```

---

## 🎯 Key Design Decisions

* **RAG over fine-tuning**
  Enables dynamic querying without retraining models

* **FAISS for vector search**
  Fast, lightweight, and scalable for local inference

* **Markdown responses**
  Improves readability and UX

* **Context-limited prompting**
  Reduces hallucinations and ensures grounded answers

---

## ⚠️ Limitations

* Single-document context (no multi-doc support yet)
* No persistent vector storage (in-memory only)
* Dependent on chunk quality for answer accuracy

---

## 🚀 Future Improvements

* Multi-document support
* Persistent vector database (e.g., Pinecone / Weaviate)
* Streaming responses (real-time typing)
* Authentication & user sessions
* File management dashboard
* Better source attribution (page-level mapping)

---

## 🧠 What I Learned

* Implementing end-to-end RAG pipelines
* Working with vector databases (FAISS)
* Prompt engineering for structured outputs
* Building real-time AI interfaces
* Managing full-stack architecture for AI applications

---

## 📬 Contact

If you’re a recruiter or engineer interested in this project, feel free to reach out.

---

## ⭐ Acknowledgements

* Sentence Transformers
* FAISS by Meta
* Groq LLM API

---

## Author
-Rafay Mirza
