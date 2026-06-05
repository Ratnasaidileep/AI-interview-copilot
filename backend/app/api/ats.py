from fastapi import APIRouter
from app.models.ats_request import ATSRequest
from app.services.ats_service import calculate_ats_score

router = APIRouter()


@router.post("/calculate-ats")
def calculate_ats(data: ATSRequest):

    result = calculate_ats_score(
        data.resume_text,
        data.job_description
    )

    return result