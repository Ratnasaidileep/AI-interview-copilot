from fastapi import APIRouter
from app.services.interview_service import generate_questions
from app.services import resume_store
from app.models.job_description import JobDescriptionRequest

router = APIRouter()


@router.post("/generate-questions")
def generate_interview_questions(
    data: JobDescriptionRequest
):

    if not resume_store.latest_resume_text:

        return {
            "error": "Upload resume first"
        }

    result = generate_questions(
        resume_store.latest_resume_text,
        data.job_description
    )

    return result