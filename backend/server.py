from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pipeline import run_research_pipeline
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
import uvicorn

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Multimodal Research API")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

origins = [
    "https://multimodal-research.vercel.app",
    "https://multimodal-research-git-main-ishans-projects-58336128.vercel.app",
    "http://localhost:5173",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class ResearchRequest(BaseModel):
    topic: str

@app.post("/api/research")
@limiter.limit("2/minute")
def do_research(request: Request, body: ResearchRequest):
    # This might take a while, in a real production app we'd use websockets or background tasks
    # For now, keeping it simple as requested
    result = run_research_pipeline(body.topic)
    return result

@app.get("/api/health")
def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)
