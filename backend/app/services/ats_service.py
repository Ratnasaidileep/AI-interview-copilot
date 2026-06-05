import re


def calculate_ats_score(resume_text, job_description):

    resume_text = resume_text.lower()
    job_description = job_description.lower()

    jd_words = set(
        re.findall(r'\b\w+\b', job_description)
    )

    matched_words = []

    for word in jd_words:
        if word in resume_text:
            matched_words.append(word)

    score = (
        len(matched_words) / len(jd_words)
    ) * 100 if jd_words else 0

    missing_words = list(
        jd_words - set(matched_words)
    )

    return {
        "ats_score": round(score, 2),
        "matched_keywords": matched_words,
        "missing_keywords": missing_words
    }