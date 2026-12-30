from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Literal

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
# Data received when updating task status
class TaskStatusUpdate(BaseModel):
    status: Literal[
        "pending",
        "in_progress",
        "completed",
        "failed"
    ]
# Agent Result schemas

class AgentResultCreate(BaseModel):
    task_id: int
    agent_name: str
    result: Optional[str] = None
    status: Literal[
        "pending",
        "in_progress",
        "completed",
        "failed"
    ] = "pending"


class AgentResultResponse(BaseModel):
    id: int
    task_id: int
    agent_name: str
    result: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True