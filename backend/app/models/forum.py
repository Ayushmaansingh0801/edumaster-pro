from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime

class ForumComment(BaseModel):
    user_id: str
    user_name: str
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ForumPostBase(BaseModel):
    course_id: str
    user_id: str
    user_name: str
    title: str
    content: str
    tags: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ForumPostCreate(ForumPostBase):
    pass

class ForumPostInDB(ForumPostBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: str = Field(..., alias="_id")
    likes: List[str] = [] # list of user ids
    comments: List[ForumComment] = []
