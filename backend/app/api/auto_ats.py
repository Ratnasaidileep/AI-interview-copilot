from fastapi import APIRouter
from app.models.job_description import JobDescriptionRequest
from app.services.ats_service import calculate_ats_score
from app.services import resume_store

router = APIRouter()


@router.post("/analyze-resume")

def analyze_resume(data: JobDescriptionRequest):

    if not resume_store.latest_resume_text:

        return {
            "error": "Upload resume first"
        }

    result = calculate_ats_score(
        resume_store.latest_resume_text,
        data.job_description
    )

    return result