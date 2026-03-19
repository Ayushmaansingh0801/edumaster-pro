from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from bson import ObjectId
from datetime import datetime

class CourseBase(BaseModel):
    title: str
    description: str
    teacher_id: str
    category: str
    price: float = 0.0
    thumbnail: Optional[str] = None
    is_published: bool = False
    is_approved: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class CourseCreate(CourseBase):
    pass

class CourseInDB(CourseBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: str = Field(..., alias="_id")
    enrollment_count: int = 0
    rating: float = 0.0
    modules: List[str] = [] # list of module names
