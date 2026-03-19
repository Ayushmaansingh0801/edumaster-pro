from fastapi import APIRouter, Depends, HTTPException, status
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.course import CourseCreate, CourseInDB
from backend.app.models.transaction import Transaction
from typing import List, Optional
from bson import ObjectId
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=CourseInDB)
async def create_course(course: CourseCreate, current_user: dict = Depends(get_current_user)):
    if current_user["role"] not in ["teacher", "admin"]:
        raise HTTPException(status_code=403, detail="Only teachers or admins can create courses")
    
    course_dict = course.model_dump()
    course_dict["teacher_id"] = str(current_user["_id"])
    course_dict["is_approved"] = False # Needs admin approval
    course_dict["enrollment_count"] = 0
    course_dict["rating"] = 0.0
    
    result = await database.courses.insert_one(course_dict)
    course_dict["_id"] = str(result.inserted_id)
    return course_dict

@router.get("/", response_model=List[CourseInDB])
async def get_courses(category: Optional[str] = None):
    query = {"is_published": True, "is_approved": True}
    if category:
        query["category"] = category
        
    courses = await database.courses.find(query).to_list(100)
    for course in courses:
        course["_id"] = str(course["_id"])
    return courses

@router.get("/my-courses", response_model=List[CourseInDB])
async def get_my_courses(current_user: dict = Depends(get_current_user)):
    if current_user["role"] == "teacher":
        courses = await database.courses.find({"teacher_id": str(current_user["_id"])}).to_list(100)
    else:
        # For students, find courses they are enrolled in
        enrolled_ids = current_user.get("enrolled_courses", [])
        object_ids = [ObjectId(id) for id in enrolled_ids if ObjectId.is_valid(id)]
        courses = await database.courses.find({"_id": {"$in": object_ids}}).to_list(100)
        
    for course in courses:
        course["_id"] = str(course["_id"])
    return courses

@router.post("/{course_id}/enroll")
async def enroll_course(course_id: str, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "student":
        raise HTTPException(status_code=403, detail="Only students can enroll in courses")
        
    course = await database.courses.find_one({"_id": ObjectId(course_id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if course_id in current_user.get("enrolled_courses", []):
        return {"message": "Already enrolled"}
        
    # Mock Transaction for paid courses
    if course["price"] > 0:
        transaction = Transaction(
            user_id=str(current_user["_id"]),
            course_id=course_id,
            amount=course["price"],
            status="success",
            payment_id="MOCK_PAYMENT_" + str(datetime.utcnow().timestamp())
        )
        await database.transactions.insert_one(transaction.model_dump(by_alias=True))

    # Update User enrollment
    await database.users.update_one(
        {"_id": current_user["_id"]},
        {"$push": {"enrolled_courses": course_id}}
    )
    
    # Update Course count
    await database.courses.update_one(
        {"_id": ObjectId(course_id)},
        {"$inc": {"enrollment_count": 1}}
    )
    
    return {"message": "Successfully enrolled"}

@router.get("/{course_id}", response_model=CourseInDB)
async def get_course(course_id: str):
    course = await database.courses.find_one({"_id": ObjectId(course_id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    course["_id"] = str(course["_id"])
    return course

@router.put("/{course_id}/approve")
async def approve_course(course_id: str, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Only admins can approve courses")
    
    await database.courses.update_one(
        {"_id": ObjectId(course_id)},
        {"$set": {"is_approved": True}}
    )
    return {"message": "Course approved"}
