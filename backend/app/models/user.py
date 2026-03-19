from pydantic import BaseModel, EmailStr, Field, ConfigDict, GetCoreSchemaHandler
from pydantic_core import core_schema
from typing import Optional, List, Any, Dict
from bson import ObjectId
from datetime import datetime

class PyObjectId(str):
    @classmethod
    def __get_pydantic_core_schema__(
        cls, _source_type: Any, _handler: GetCoreSchemaHandler
    ) -> core_schema.CoreSchema:
        return core_schema.json_or_python_schema(
            json_schema=core_schema.str_schema(),
            python_schema=core_schema.union_schema([
                core_schema.is_instance_schema(ObjectId),
                core_schema.chain_schema([
                    core_schema.str_schema(),
                    core_schema.no_info_plain_validator_function(cls.validate),
                ]),
            ]),
            serialization=core_schema.plain_serializer_function_ser_schema(
                lambda v: str(v), when_used='always'
            ),
        )

    @classmethod
    def validate(cls, v: Any) -> ObjectId:
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: str # student, teacher, admin
    is_blocked: bool = False
    profile_pic: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(UserBase):
    password: str

class UserInDB(UserBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: Optional[str] = Field(None, alias="_id")
    hashed_password: str
    # Stats
    enrolled_courses: List[str] = [] # list of course ids
    completed_lectures: List[str] = [] # list of lecture ids
    test_scores: List[Dict[str, Any]] = [] # {test_id, score, date}
    badges: List[str] = []
    streak: int = 0

class UserResponse(UserBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: Optional[str] = Field(None, alias="_id")
