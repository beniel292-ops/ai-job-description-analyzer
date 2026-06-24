from fastapi import APIRouter
from pydantic import BaseModel
from openai import OpenAI
import json, os

router = APIRouter()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class JDRequest(BaseModel):
    jd: str

@router.post("/api/analyze-jd")
async def analyze_jd(req: JDRequest):
    prompt = f"""Analyze this job description and return ONLY valid JSON:
{{
  "role": "job title",
  "company": "company name or Not specified",
  "required_skills": ["skill1"],
  "nice_to_have": ["skill1"],
  "red_flags": ["flag1"],
  "green_flags": ["flag1"],
  "salary_signals": "one sentence about compensation",
  "culture_clues": ["clue1"],
  "interview_style": "one sentence about their hiring process"
}}

Job description:
{req.jd}"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"}   # ← OpenAI JSON mode, more reliable than prompting
    )
    
    return json.loads(response.choices[0].message.content)
