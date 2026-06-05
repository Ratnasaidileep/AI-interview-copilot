import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


def generate_interview_questions(
    resume_text,
    job_description
):

    prompt = f"""
    Resume:
    {resume_text}

    Job Description:
    {job_description}

    Generate:

    1. 5 HR Questions
    2. 10 Technical Questions
    3. 5 Project Based Questions

    Return in clean bullet format.
    """

    response = model.generate_content(
        prompt
    )

    return response.text