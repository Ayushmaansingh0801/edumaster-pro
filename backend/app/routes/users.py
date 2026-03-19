from fastapi import APIRouter, Depends, HTTPException
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.user import UserResponse
from typing import List
from bson import ObjectId

router = APIRouter()

@router.get("/", response_model=List[UserResponse])
async def get_users(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")
    
    users = await database.users.find().to_list(100)
    for user in users:
        user["_id"] = str(user["_id"])
    return users

@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: str, current_user: dict = Depends(get_current_user)):
    user = await database.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user["_id"] = str(user["_id"])
    return user

@router.post("/progress/{lecture_id}")
async def mark_lecture_complete(lecture_id: str, current_user: dict = Depends(get_current_user)):
    if lecture_id in current_user.get("completed_lectures", []):
        return {"message": "Already completed"}
        
    await database.users.update_one(
        {"_id": current_user["_id"]},
        {"$push": {"completed_lectures": lecture_id}}
    )
    return {"message": "Lecture marked as completed"}

@router.delete("/{user_id}")
async def delete_user(user_id: str, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")
    
    result = await database.users.delete_one({"_id": ObjectId(user_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}
