from fastapi import APIRouter, UploadFile, File
from app.utils.pdf_parser import extract_text_from_pdf
from app.services import resume_store
import os

router = APIRouter()

UPLOAD_FOLDER = "uploads"


@router.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...)):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    extracted_text = extract_text_from_pdf(file_path)

    resume_store.latest_resume_text = extracted_text

    return {
        "filename": file.filename,
        "characters_extracted": len(extracted_text),
        "preview": extracted_text[:500]
    }