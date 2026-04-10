from pydantic import BaseModel
from typing import Optional, List
from enum import Enum

class ViolationType(str, Enum):
    illegal_dump = "illegal_dump"
    industrial_pollution = "industrial_pollution"
    deforestation = "deforestation"
    water_contamination = "water_contamination"
    air_pollution = "air_pollution"

class CaseStatus(str, Enum):
    pending = "pending"
    analyzing = "analyzing"
    completed = "completed"
    filed = "filed"

class CaseCreate(BaseModel):
    title: str
    description: str
    location: str
    violation_type: ViolationType
    reported_by: Optional[str] = "Anonymous"

class AgentStatus(BaseModel):
    name: str
    status: str  # idle | running | done | error
    output: Optional[str] = None

class CaseResponse(BaseModel):
    id: str
    title: str
    description: str
    location: str
    violation_type: ViolationType
    status: CaseStatus
    reported_by: str
    sentinel_report: Optional[str] = None
    scientific_report: Optional[str] = None
    legal_report: Optional[str] = None
    nature_voice: Optional[str] = None
    damage_estimate_tnd: Optional[float] = None
    articles_violated: Optional[List[str]] = None
    created_at: Optional[str] = None

class AgentRunRequest(BaseModel):
    case_id: str
