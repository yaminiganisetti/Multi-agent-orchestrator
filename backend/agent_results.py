from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Task, AgentResult
from schemas import AgentResultCreate, AgentResultResponse


router = APIRouter(
    prefix="/agent-results",
    tags=["Agent Results"]
)


# 1. API to save an agent result
@router.post("/", response_model=AgentResultResponse)
def create_agent_result(
    agent_result: AgentResultCreate,
    db: Session = Depends(get_db)
):
    # Check whether the task exists
    task = db.query(Task).filter(
        Task.id == agent_result.task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    try:
        new_result = AgentResult(
            task_id=agent_result.task_id,
            agent_name=agent_result.agent_name,
            result=agent_result.result,
            status=agent_result.status
        )

        db.add(new_result)
        db.commit()
        db.refresh(new_result)

        return new_result

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Failed to save agent result: {str(e)}"
        )


# 2. API to retrieve all agent results
@router.get("/", response_model=list[AgentResultResponse])
def get_all_agent_results(
    db: Session = Depends(get_db)
):
    results = db.query(AgentResult).order_by(
        AgentResult.created_at.desc()
    ).all()

    return results


# 3. API to retrieve agent results for a specific task
@router.get("/{task_id}", response_model=list[AgentResultResponse])
def get_agent_results_by_task(
    task_id: int,
    db: Session = Depends(get_db)
):
    # Check whether the task exists
    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    results = db.query(AgentResult).filter(
        AgentResult.task_id == task_id
    ).order_by(
        AgentResult.created_at.desc()
    ).all()

    return results