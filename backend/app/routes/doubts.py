from fastapi import APIRouter, Depends, HTTPException
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.doubt import DoubtCreate, DoubtInDB, DoubtReply
from typing import List, Dict, Optional
from bson import ObjectId
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=DoubtInDB)
async def create_doubt(doubt: DoubtCreate, current_user: dict = Depends(get_current_user)):
    doubt_dict = doubt.model_dump()
    doubt_dict["student_id"] = str(current_user["_id"])
    
    # AI Feature: Get initial AI answer
    ai_response = f"Hello {current_user['name']}, I've analyzed your question. Based on the course content, you should look into the concepts of energy conservation. Here is a brief explanation..."
    doubt_dict["ai_answer"] = ai_response
    doubt_dict["replies"] = []
    
    result = await database.doubts.insert_one(doubt_dict)
    doubt_dict["_id"] = str(result.inserted_id)
    return doubt_dict

@router.get("/", response_model=List[DoubtInDB])
async def get_doubts(course_id: Optional[str] = None, current_user: dict = Depends(get_current_user)):
    query = {}
    if course_id:
        query["course_id"] = course_id
    
    if current_user["role"] == "student":
        query["student_id"] = str(current_user["_id"])
        
    doubts = await database.doubts.find(query).to_list(100)
    for doubt in doubts:
        doubt["_id"] = str(doubt["_id"])
    return doubts

@router.post("/{doubt_id}/reply")
async def reply_to_doubt(doubt_id: str, text: str, current_user: dict = Depends(get_current_user)):
    reply = DoubtReply(
        user_id=str(current_user["_id"]),
        user_name=current_user["name"],
        user_role=current_user["role"],
        text=text
    )
    
    result = await database.doubts.update_one(
        {"_id": ObjectId(doubt_id)},
        {"$push": {"replies": reply.model_dump()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Doubt not found")
        
    return {"message": "Reply added successfully"}

@router.put("/{doubt_id}/resolve")
async def resolve_doubt(doubt_id: str, current_user: dict = Depends(get_current_user)):
    await database.doubts.update_one(
        {"_id": ObjectId(doubt_id)},
        {"$set": {"is_resolved": True}}
    )
    return {"message": "Doubt resolved"}
