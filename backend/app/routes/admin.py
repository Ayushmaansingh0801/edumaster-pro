from fastapi import APIRouter, Depends, HTTPException, status
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.user import UserResponse, UserCreate
from backend.app.core.security import get_password_hash
from typing import List, Dict, Optional
from bson import ObjectId
from datetime import datetime

router = APIRouter()

@router.post("/add-user", response_model=UserResponse)
async def add_user(user: UserCreate, current_user: dict = Depends(get_current_user)):
    # Role-based Authorization Logic
    if current_user["role"] == "admin":
        # Admin can add anyone (student or teacher)
        pass
    elif current_user["role"] == "teacher":
        # Teacher can only add students
        if user.role != "student":
            raise HTTPException(status_code=403, detail="Teachers can only add students")
    else:
        raise HTTPException(status_code=403, detail="Unauthorized to add users")

    existing_user = await database.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    user_dict = user.model_dump()
    user_dict["hashed_password"] = hashed_password
    del user_dict["password"]
    
    # Initialize default fields
    user_dict["enrolled_courses"] = []
    user_dict["completed_lectures"] = []
    user_dict["test_scores"] = []
    user_dict["badges"] = []
    user_dict["streak"] = 0
    user_dict["is_blocked"] = False
    user_dict["created_at"] = datetime.utcnow()
    
    result = await database.users.insert_one(user_dict)
    user_dict["_id"] = str(result.inserted_id)
    return user_dict

@router.get("/stats")
async def get_admin_stats(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    total_students = await database.users.count_documents({"role": "student"})
    total_teachers = await database.users.count_documents({"role": "teacher"})
    total_courses = await database.courses.count_documents({})
    
    # Calculate total revenue
    pipeline = [{"$group": {"_id": None, "total": {"$sum": "$amount"}}}]
    revenue_res = await database.transactions.aggregate(pipeline).to_list(1)
    total_revenue = revenue_res[0]["total"] if revenue_res else 0
    
    return {
        "total_students": total_students,
        "total_teachers": total_teachers,
        "total_courses": total_courses,
        "total_revenue": total_revenue,
        "active_users": 842 # Mocked real-time stat
    }

@router.get("/users", response_model=List[UserResponse])
async def list_users(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    users = await database.users.find().to_list(100)
    for user in users:
        user["_id"] = str(user["_id"])
    return users

@router.put("/users/{user_id}/block")
async def block_user(user_id: str, is_blocked: bool, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    await database.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"is_blocked": is_blocked}}
    )
    return {"message": "User status updated"}

@router.get("/pending-courses")
async def get_pending_courses(current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    courses = await database.courses.find({"is_approved": False}).to_list(100)
    for course in courses:
        course["_id"] = str(course["_id"])
    return courses
