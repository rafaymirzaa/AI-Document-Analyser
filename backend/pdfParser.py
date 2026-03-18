import pymupdf

def textExtraction(content):
    texts = []     
    pdf = pymupdf.open(stream = content, filetype = "pdf")  
    for page in pdf:
         text = page.get_text()
         texts.append(text) 
    return " ".join(texts)
         