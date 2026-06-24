import os
from dotenv import load_dotenv
load_dotenv(os.path.join(os.path.dirname(__file__), '../../.env.local'))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze_jd, gen_questions

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_jd.router)
app.include_router(gen_questions.router)
