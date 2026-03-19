from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from bson import ObjectId
from datetime import datetime

class LectureBase(BaseModel):
    title: str
    video_url: str # youtube link or file path
    course_id: str
    module: Optional[str] = "General"
    notes_url: Optional[str] = None
    duration: int = 0 # in minutes
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class LectureCreate(LectureBase):
    pass

class LectureInDB(LectureBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: str = Field(..., alias="_id")
    views: int = 0
