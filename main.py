from fastapi import FastAPI

app = FastAPI(title="AI Workflow Platform")

@app.get("/")
def root():
    return {"message": "Workflow API Running"}