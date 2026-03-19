from fastapi import APIRouter, Depends, HTTPException
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.test import TestCreate, TestInDB, TestAttempt, LeaderboardEntry
from typing import List, Dict, Optional
from bson import ObjectId
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=TestInDB)
async def create_test(test: TestCreate, current_user: dict = Depends(get_current_user)):
    if current_user["role"] not in ["teacher", "admin"]:
        raise HTTPException(status_code=403, detail="Only teachers or admins can create tests")
    
    test_dict = test.model_dump()
    test_dict["teacher_id"] = str(current_user["_id"])
    
    result = await database.tests.insert_one(test_dict)
    test_dict["_id"] = str(result.inserted_id)
    return test_dict

@router.get("/", response_model=List[TestInDB])
async def get_tests(course_id: Optional[str] = None):
    query = {"is_published": True}
    if course_id:
        query["course_id"] = course_id
        
    tests = await database.tests.find(query).to_list(100)
    for test in tests:
        test["_id"] = str(test["_id"])
    return tests

@router.get("/{test_id}", response_model=TestInDB)
async def get_test(test_id: str):
    test = await database.tests.find_one({"_id": ObjectId(test_id)})
    if not test:
        raise HTTPException(status_code=404, detail="Test not found")
    test["_id"] = str(test["_id"])
    return test

@router.post("/{test_id}/submit")
async def submit_test(test_id: str, attempt: TestAttempt, current_user: dict = Depends(get_current_user)):
    attempt_dict = attempt.model_dump()
    attempt_dict["student_id"] = str(current_user["_id"])
    attempt_dict["test_id"] = test_id
    
    # Save attempt
    await database.attempts.insert_one(attempt_dict)
    
    # Update User stats
    await database.users.update_one(
        {"_id": current_user["_id"]},
        {"$push": {"test_scores": {"test_id": test_id, "score": attempt.score, "date": datetime.utcnow()}}}
    )
    
    return {"message": "Test submitted successfully", "score": attempt.score}

@router.get("/leaderboard", response_model=List[LeaderboardEntry])
async def get_leaderboard():
    pipeline = [
        {"$match": {"test_scores": {"$exists": True, "$not": {"$size": 0}}}},
        {"$unwind": "$test_scores"},
        {"$group": {
            "_id": "$_id", 
            "name": {"$first": "$name"}, 
            "avg_score": {"$avg": "$test_scores.score"}, 
            "streak": {"$first": {"$ifNull": ["$streak", 0]}}
        }},
        {"$sort": {"avg_score": -1}},
        {"$limit": 10}
    ]
    results = await database.users.aggregate(pipeline).to_list(10)
    
    leaderboard = []
    for i, res in enumerate(results):
        leaderboard.append({
            "student_name": res["name"],
            "student_id": str(res["_id"]),
            "score": round(res["avg_score"], 2),
            "rank": i + 1,
            "streak": res.get("streak", 0)
        })
    return leaderboard
