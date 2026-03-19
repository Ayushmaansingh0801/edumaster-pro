from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from typing import Optional

class Transaction(BaseModel):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    course_id: str
    amount: float
    currency: str = "INR"
    status: str # success, pending, failed
    payment_id: str # gateway payment id
    created_at: datetime = Field(default_factory=datetime.utcnow)
