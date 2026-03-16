from fastapi import FastAPI, File, UploadFile
import pymupdf

app = FastAPI()
@app.get("/")
def health():
    return { "message": "Backend is running"}

@app.post("/upload/")
async def uploadFile(file:UploadFile):
    content = await file.read()
    texts=[]
    pdf = pymupdf.open(stream = content, filetype = "pdf")  
    for page in pdf:        
        text = page.get_text()
        texts.append(text)
        
        
    return {"text": " ".join(texts),
            "pages_extracted": len(pdf),
            "page_count": pdf.page_count}




