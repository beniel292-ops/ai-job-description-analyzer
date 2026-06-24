from fastapi import APIRouter
from pydantic import BaseModel
from openai import OpenAI
import json, os

router = APIRouter()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class QuestionsRequest(BaseModel):
    jd_analysis: dict
    resume: str = ""

@router.post("/api/gen-questions")
async def gen_questions(req: QuestionsRequest):
    d = req.jd_analysis
    resume_part = f"Candidate background:\n{req.resume}" if req.resume else "No resume provided."

    prompt = f"""Generate exactly 10 interview questions for this role.
Role: {d.get('role')} at {d.get('company')}
Required skills: {', '.join(d.get('required_skills', []))}
Nice to have: {', '.join(d.get('nice_to_have', []))}
{resume_part}

Return a JSON array of 10 objects:
[{{"type": "technical|behavioral|situational", "question": "...", "ideal_answer_framework": "..."}}]"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"}
    )

    data = json.loads(response.choices[0].message.content)
    # OpenAI wraps arrays in an object — handle both shapes
    return data if isinstance(data, list) else list(data.values())[0]
