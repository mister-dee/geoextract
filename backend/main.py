from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Geotech Graph Extractor API is running"}

@app.post("/extract")
async def extract_graph(file: UploadFile = File(...)):
    from .core import GraphExtractor
    import shutil
    import os

    temp_file = f"temp_{file.filename}"
    with open(temp_file, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        extractor = GraphExtractor(temp_file)
        # For now, just return detected axes as a start
        data = extractor.detect_axes() 
        
        # Cleanup
        if os.path.exists(temp_file):
            os.remove(temp_file)
            
        return {"status": "success", "data": data}
    except Exception as e:
        if os.path.exists(temp_file):
            os.remove(temp_file)
        raise HTTPException(status_code=500, detail=str(e))
