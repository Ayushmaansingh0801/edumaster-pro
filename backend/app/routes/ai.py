from fastapi import APIRouter, Depends, HTTPException
from backend.app.routes.auth import get_current_user
from typing import Dict

router = APIRouter()

@router.post("/solve-doubt")
async def solve_doubt(data: Dict[str, str], current_user: dict = Depends(get_current_user)):
    question = data.get("question")
    if not question:
        raise HTTPException(status_code=400, detail="Question is required")
    
    # Mock AI response
    # In a real app, this would call an LLM or a microservice
    answer = f"Based on my AI analysis of your question '{question}', here is a helpful explanation: The core concept involves understanding how the variables interact. You should focus on applying the fundamental principles we discussed in class."
    
    return {"question": question, "answer": answer}
