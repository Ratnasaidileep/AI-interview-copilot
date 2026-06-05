def generate_questions(resume_text, job_description):

    technical_questions = []

    skills = [
        "python",
        "sql",
        "machine learning",
        "hadoop",
        "spark",
        "mongodb",
        "fastapi",
        "react"
    ]

    combined_text = (
        resume_text + " " + job_description
    ).lower()

    for skill in skills:

        if skill in combined_text:

            technical_questions.append(
                f"Explain your experience with {skill}."
            )

            technical_questions.append(
                f"What are the advantages and limitations of {skill}?"
            )

    hr_questions = [
        "Tell me about yourself.",
        "Why should we hire you?",
        "What are your strengths?",
        "Where do you see yourself in 5 years?"
    ]

    project_questions = [
        "Explain your most challenging project.",
        "What problems did you face during implementation?",
        "How would you improve your project?"
    ]

    return {
        "hr_questions": hr_questions,
        "technical_questions": technical_questions,
        "project_questions": project_questions
    }