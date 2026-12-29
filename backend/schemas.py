
from pydantic import BaseModel
from datetime import datetime
from typing import Optional


# Data received from frontend
class TaskCreate(BaseModel):
    title: str
    description: str


# Data returned to frontend
class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
