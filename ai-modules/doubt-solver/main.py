from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="AI Doubt Solver")

class DoubtRequest(BaseModel):
    question: str

@app.post("/solve")
async def solve_doubt(request: DoubtRequest):
    # Mock AI logic
    # In a real-world scenario, you'd call an OpenAI API or use a local model here.
    # For now, we return a simulated answer.
    return {
        "question": request.question,
        "answer": f"Here is the AI solution for '{request.question}': Based on my internal database, this problem is best solved by applying Newton's second law. The acceleration is directly proportional to the net force and inversely proportional to the mass."
    }

class RoadmapRequest(BaseModel):
    topic: str

@app.post("/roadmap")
async def generate_roadmap(request: RoadmapRequest):
    # Mock AI Roadmap generation
    # Real logic would use an LLM to generate steps
    topic = request.topic
    return {
        "topic": topic,
        "roadmap": [
            { "title": f"Introduction to {topic}", "duration": "Week 1", "topics": ["Basics & History", "Core Concepts", "Setting up tools"] },
            { "title": "Fundamental Principles", "duration": "Week 2", "topics": ["Mathematical Foundations", "Standard Models", "Practical Work"] },
            { "title": "Intermediate Applications", "duration": "Week 3", "topics": ["Case Studies", "Optimization", "Troubleshooting"] },
            { "title": "Advanced Mastery", "duration": "Week 4", "topics": ["Expert Techniques", "Project Deployment", "Certification Prep"] }
        ]
    }

@app.get("/health")
async def health():
    return {"status": "ok"}
