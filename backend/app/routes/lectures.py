from fastapi import APIRouter, Depends, HTTPException
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.lecture import LectureCreate, LectureInDB
from typing import List
from bson import ObjectId

router = APIRouter()

@router.post("/", response_model=LectureInDB)
async def create_lecture(lecture: LectureCreate, current_user: dict = Depends(get_current_user)):
    if current_user["role"] not in ["teacher", "admin"]:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    lecture_dict = lecture.dict()
    result = await database.lectures.insert_one(lecture_dict)
    lecture_dict["_id"] = str(result.inserted_id)
    return lecture_dict

@router.get("/detail/{lecture_id}", response_model=LectureInDB)
async def get_lecture(lecture_id: str):
    lecture = await database.lectures.find_one({"_id": ObjectId(lecture_id)})
    if not lecture:
        raise HTTPException(status_code=404, detail="Lecture not found")
    lecture["_id"] = str(lecture["_id"])
    return lecture

@router.get("/{course_id}", response_model=List[LectureInDB])
async def get_lectures(course_id: str):
    lectures = await database.lectures.find({"course_id": course_id}).to_list(100)
    for lecture in lectures:
        lecture["_id"] = str(lecture["_id"])
    return lectures

@router.delete("/{lecture_id}")
async def delete_lecture(lecture_id: str, current_user: dict = Depends(get_current_user)):
    if current_user["role"] not in ["teacher", "admin"]:
        raise HTTPException(status_code=403, detail="Forbidden")
    
    result = await database.lectures.delete_one({"_id": ObjectId(lecture_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lecture not found")
    return {"message": "Lecture deleted successfully"}
