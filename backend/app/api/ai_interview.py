from fastapi import APIRouter
from app.models.job_description import JobDescriptionRequest
from app.services import resume_store
from app.services.gemini_service import (
    generate_interview_questions
)

router = APIRouter()


@router.post("/ai-generate-questions")
def ai_questions(
    data: JobDescriptionRequest
):

    if not resume_store.latest_resume_text:

        return {
            "error": "Upload resume first"
        }

    result = generate_interview_questions(
        resume_store.latest_resume_text,
        data.job_description
    )

    return {
        "questions": result
    }