from sentence_transformers import SentenceTransformer
import numpy as np
import faiss

model = SentenceTransformer('all-MiniLM-L6-v2')

def chunkingText(text, chunkSize = 500, overlap = 50):
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunkSize - overlap ):
        chunk = ' '.join(words[i:i + chunkSize])
        chunks.append(chunk)
    
    return chunks

'''test = "word " * 1200
chunks = chunkingText(test)
print(len(chunks))       
print(len(chunks[0].split()))  
print(len(chunks[1].split())) '''

def genEmbeddings(chunks):
    embeddings = model.encode(chunks)
    embeddings = np.array(embeddings).astype('float32')
    return embeddings

def createIndex(embeddings):
    dimension = embeddings.shape[1]
    index = faiss.IndexFlatL2(dimension)
    index.add(embeddings)
    return index

def search(query, chunks, index, k=3):
    query_embedding = model.encode([query])
    query_embedding = np.array(query_embedding).astype('float32')

    distances, indices = index.search(query_embedding, k)

    results = []
    for i in indices[0]:
        results.append(chunks[i])

    return results
