from fastapi import FastAPI
from app.api.auto_ats import router as auto_ats_router
from app.api.interview import router as interview_router
from fastapi.middleware.cors import CORSMiddleware
from app.api.resume import router as resume_router
from app.api.ats import router as ats_router
from app.api.ai_interview import (
    router as ai_interview_router
)
app = FastAPI(
    title="AI Interview Copilot",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(ats_router)
app.include_router(auto_ats_router)
app.include_router(interview_router)
app.include_router(ai_interview_router)

@app.get("/")
def root():
    return {
        "message": "AI Interview Copilot Backend Running"
    }