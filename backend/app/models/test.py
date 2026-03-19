from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List, Dict, Any
from bson import ObjectId
from datetime import datetime

class Question(BaseModel):
    id: str
    text: str
    options: List[str]
    correct_option: int # index of correct option
    explanation: Optional[str] = None

class TestBase(BaseModel):
    title: str
    course_id: str
    teacher_id: str
    questions: List[Question]
    duration: int # in minutes
    is_published: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class TestCreate(TestBase):
    pass

class TestAttempt(BaseModel):
    student_id: str
    test_id: str
    answers: Dict[str, int] # question_id -> selected_option_index
    score: float
    time_taken: int # in seconds
    submitted_at: datetime = Field(default_factory=datetime.utcnow)

class TestInDB(TestBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: str = Field(..., alias="_id")
    total_attempts: int = 0
    avg_score: float = 0.0

class LeaderboardEntry(BaseModel):
    student_name: str
    student_id: str
    score: float
    rank: int
    streak: int
