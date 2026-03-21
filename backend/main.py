from fastapi import FastAPI, UploadFile
from ragPipeline import genEmbeddings, chunkingText, createIndex, search
from pdfParser import textExtraction
from pydantic import BaseModel
from dotenv import load_dotenv
import os
from groq import Groq

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class Query(BaseModel):
    question: str


app = FastAPI()
@app.get("/")
def health():
    return { "message": "Backend is running"}

store = {
    "index": None,
    "chunks": None
}

@app.post("/upload/")
async def uploadFile(file:UploadFile):

    content = await file.read()    
    text = textExtraction(content)
    chunks = chunkingText(text)
    embeddings = genEmbeddings(chunks)
    index = createIndex(embeddings)
    
    store["index"] = index
    store["chunks"] = chunks
    
    return {"message": "PDF processed", "chunks": len(chunks)}

@app.post("/ask/")
async def question(request: Query):

    query = request.question
    results = search(query, store["chunks"], store["index"])

    context = "\n\n".join(results)

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": """
Answer ONLY using the provided context.

Format your answer using:
- Markdown
- Use headings (##)
- Use bullet points when needed
- Use bold for key terms

If the answer is not in the context, say you don't know.
"""
                },
            {
                "role": "user",
                "content": f"Context:\n{context}\n\nQuestion:\n{query}"
            }
        ]
    )

    answer = response.choices[0].message.content

    return {
        "answer": answer,
        "sources": results
    }