from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from models.schemas import AgentRunRequest, CaseStatus
from routers.cases import cases_db
from agents.terralex_graph import run_terralex
import json
import asyncio

router = APIRouter()

@router.post("/run")
async def run_agents(request: AgentRunRequest):
    case = cases_db.get(request.case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    
    cases_db[request.case_id]["status"] = CaseStatus.analyzing

    async def event_stream():
        try:
            # Stream agent progress
            agents_sequence = [
                ("sentinel", "🔍 Sentinel — Analyse de la violation..."),
                ("scientist", "🔬 Scientifique — Quantification des dégâts..."),
                ("jurist", "⚖️ Juriste — Construction du dossier légal..."),
                ("nature_voice", "🌿 Voix de la Nature — Rédaction de la déclaration..."),
            ]

            # Run the full graph (blocking, run in thread)
            loop = asyncio.get_event_loop()
            result = await loop.run_in_executor(None, run_terralex, case)

            # Stream step-by-step results
            for agent_key, agent_label in agents_sequence:
                await asyncio.sleep(0.1)
                report_key = f"{agent_key}_report" if agent_key != "nature_voice" else "nature_voice"
                yield f"data: {json.dumps({'agent': agent_key, 'label': agent_label, 'status': 'done', 'output': result.get(report_key, '')})}\n\n"

            # Update case in DB
            cases_db[request.case_id].update({
                "status": CaseStatus.completed,
                "sentinel_report": result.get("sentinel_report"),
                "scientific_report": result.get("scientific_report"),
                "legal_report": result.get("legal_report"),
                "nature_voice": result.get("nature_voice"),
                "damage_estimate_tnd": result.get("damage_estimate_tnd"),
                "articles_violated": result.get("articles_violated"),
            })

            yield f"data: {json.dumps({'agent': 'complete', 'label': '✅ Dossier complet', 'status': 'done', 'case': cases_db[request.case_id]})}\n\n"

        except Exception as e:
            cases_db[request.case_id]["status"] = CaseStatus.pending
            yield f"data: {json.dumps({'agent': 'error', 'label': str(e), 'status': 'error'})}\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")

@router.get("/status/{case_id}")
def get_agent_status(case_id: str):
    case = cases_db.get(case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    return {"case_id": case_id, "status": case["status"]}
