# JD Analyzer: Project Overview & Implementation Plan

Welcome to the **JD Analyzer**! Since you're new to coding, this document is written specifically for you. It explains exactly what this project is, how it was built, how to run it, and how all the moving parts talk to each other.

---

## 1. The Entire Project Description
The **JD Analyzer** is an AI-powered web application that helps job seekers prepare for interviews. 
Instead of manually reading a long, boring Job Description (JD), a user simply pastes the text into the app. The app then uses Artificial Intelligence (OpenAI) to instantly read the text and extract:
- **Core Info:** The Job Role and Company Name.
- **Skills:** What skills you *must* have vs. what's just "nice to have".
- **Culture & Flags:** Red flags (warning signs), green flags (good signs), and culture clues.
- **Custom Interview Questions:** Tailored questions to help the user practice, based specifically on the job description and the user's resume.

## 2. How It Started
Every modern web app is split into two halves: the **Frontend** (what the user sees) and the **Backend** (the brain that does the heavy lifting).

We started by creating two separate folders for these halves:
1. **Frontend (Next.js / React):** We used a popular tool called `Next.js` to build the user interface. We also added TailwindCSS to make it look beautiful and modern (glassmorphism, animations, colors).
2. **Backend (Python / FastAPI):** We set up a Python server using `FastAPI`. Python is great for AI tasks. We installed the `openai` library so our Python server could talk to ChatGPT's brain.

## 3. How You Start It
To make the app work on your computer, both the Frontend and the Backend need to be turned on at the same time. Think of it like turning on your TV (Frontend) and your Cable Box (Backend).

Here is exactly how to start them (using two separate Terminal windows in the `project2` folder):

### Terminal 1: Start the Backend (The Brain)
```bash
cd day-02-jd-analyzer/backend
.venv\Scripts\activate
uvicorn main:app --reload --port 8000
```
*This turns on the Python server at `http://localhost:8000` so it can listen for questions.*

### Terminal 2: Start the Frontend (The Visuals)
```bash
cd day-02-jd-analyzer/frontend
npm run dev
```
*This turns on the Next.js website. You can now open your browser and go to `http://localhost:3000` to see the app!*

---

## 4. How We Work in the Code (Specific Code)
We break the code into small, manageable pieces. Here is what the specific pieces do:

### The Backend Code
- **`main.py`**: This is the front door to the backend. It loads your secret OpenAI API key and turns the server on.
- **`routers/analyze_jd.py`**: This file contains the instructions for the AI. It takes the messy job description, hands it to OpenAI, and says: *"Please read this and give me back a perfectly organized list of skills, red flags, and company info."*
- **`routers/gen_questions.py`**: Once the job is analyzed, this file asks OpenAI to generate 10 interview questions based on the job and your resume.

### The Frontend Code
- **`app/page.tsx`**: This is the main screen. It holds the title "Crack Your Next Dream Interview". It acts as the traffic cop, deciding whether to show the input box, the results, or the interview questions.
- **`components/JDInput.tsx`**: The big text box where you paste the job description.
- **`components/JDResults.tsx`**: The dashboard that beautifully displays the extracted skills and flags using nice icons and colors.
- **`components/InterviewQuestions.tsx`**: The screen that lists out your 10 custom interview questions.

---

## 5. How You Attach Every Code (The Connection)
How does clicking a button on the Frontend trigger Python on the Backend? Through **APIs (Application Programming Interfaces)**.

Here is the step-by-step journey of a single click:

1. **User Clicks a Button:** You paste a job description and click "Extract Insights" in the React frontend (`JDInput.tsx`).
2. **Frontend Sends a Message:** The frontend code (`app/api/analyze-jd/route.ts`) acts as a messenger. It packages your job description into a digital envelope and sends it over the internet (to `http://localhost:8000`).
3. **Backend Receives the Message:** The Python backend (`analyze_jd.py`) receives the envelope. 
4. **Backend Talks to OpenAI:** Python forwards the job description to OpenAI's supercomputers, using your secret API key as a VIP pass.
5. **OpenAI Answers:** OpenAI sends back a perfectly organized summary to Python.
6. **Backend Answers the Frontend:** Python sends the organized summary back to the Frontend messenger.
7. **Frontend Updates the Screen:** The React frontend receives the summary and instantly draws the beautiful `JDResults.tsx` dashboard for you to see.

It's a digital relay race! All of these components are neatly attached together to create one seamless experience for the user.
