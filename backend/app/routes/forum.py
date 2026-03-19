from fastapi import APIRouter, Depends, HTTPException, status
from backend.app.routes.auth import get_current_user
from backend.app.core.database import database
from backend.app.models.forum import ForumPostCreate, ForumPostInDB, ForumComment
from typing import List, Optional
from bson import ObjectId
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=ForumPostInDB)
async def create_post(post: ForumPostCreate, current_user: dict = Depends(get_current_user)):
    post_dict = post.model_dump()
    post_dict["user_id"] = str(current_user["_id"])
    post_dict["user_name"] = current_user["name"]
    post_dict["likes"] = []
    post_dict["comments"] = []
    
    result = await database.forum.insert_one(post_dict)
    post_dict["_id"] = str(result.inserted_id)
    return post_dict

@router.get("/{course_id}", response_model=List[ForumPostInDB])
async def get_posts(course_id: str):
    posts = await database.forum.find({"course_id": course_id}).to_list(100)
    for post in posts:
        post["_id"] = str(post["_id"])
    return posts

@router.post("/{post_id}/comment")
async def add_comment(post_id: str, content: str, current_user: dict = Depends(get_current_user)):
    comment = ForumComment(
        user_id=str(current_user["_id"]),
        user_name=current_user["name"],
        content=content,
        created_at=datetime.utcnow()
    )
    
    result = await database.forum.update_one(
        {"_id": ObjectId(post_id)},
        {"$push": {"comments": comment.model_dump()}}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    
    return {"message": "Comment added successfully"}

@router.post("/{post_id}/like")
async def like_post(post_id: str, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    post = await database.forum.find_one({"_id": ObjectId(post_id)})
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if user_id in post.get("likes", []):
        await database.forum.update_one(
            {"_id": ObjectId(post_id)},
            {"$pull": {"likes": user_id}}
        )
        return {"message": "Post unliked"}
    else:
        await database.forum.update_one(
            {"_id": ObjectId(post_id)},
            {"$push": {"likes": user_id}}
        )
        return {"message": "Post liked"}
