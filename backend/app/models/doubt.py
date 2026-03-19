from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List, Dict, Any
from bson import ObjectId
from datetime import datetime

class DoubtReply(BaseModel):
    user_id: str
    user_name: str
    user_role: str
    text: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    upvotes: int = 0

class DoubtBase(BaseModel):
    question: str
    student_id: str
    course_id: str
    image_url: Optional[str] = None
    is_resolved: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class DoubtCreate(DoubtBase):
    pass

class DoubtInDB(DoubtBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: str = Field(..., alias="_id")
    replies: List[DoubtReply] = []
    ai_answer: Optional[str] = None
