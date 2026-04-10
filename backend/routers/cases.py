from fastapi import APIRouter, HTTPException
from models.schemas import CaseCreate, CaseResponse, CaseStatus
from datetime import datetime
import uuid

router = APIRouter()

# In-memory store (replace with DB in production)
cases_db: dict = {}

@router.post("/", response_model=CaseResponse)
def create_case(case: CaseCreate):
    case_id = str(uuid.uuid4())[:8].upper()
    new_case = {
        "id": case_id,
        "title": case.title,
        "description": case.description,
        "location": case.location,
        "violation_type": case.violation_type,
        "status": CaseStatus.pending,
        "reported_by": case.reported_by or "Anonymous",
        "sentinel_report": None,
        "scientific_report": None,
        "legal_report": None,
        "nature_voice": None,
        "damage_estimate_tnd": None,
        "articles_violated": None,
        "created_at": datetime.now().isoformat(),
    }
    cases_db[case_id] = new_case
    return new_case

@router.get("/", response_model=list[CaseResponse])
def list_cases():
    return list(cases_db.values())

@router.get("/{case_id}", response_model=CaseResponse)
def get_case(case_id: str):
    case = cases_db.get(case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return case

@router.delete("/{case_id}")
def delete_case(case_id: str):
    if case_id not in cases_db:
        raise HTTPException(status_code=404, detail="Case not found")
    del cases_db[case_id]
    return {"message": f"Case {case_id} deleted"}
