"""
TerraLex - LangGraph Multi-Agent System
Agents: Sentinel → Scientist → Jurist → NatureVoice
"""

from langgraph.graph import StateGraph, END
from typing import TypedDict, Optional, List
from mistralai import Mistral
import os
import json

from dotenv import load_dotenv
load_dotenv()

client = Mistral(api_key=os.getenv("MISTRAL_API_KEY"))
MODEL = "mistral-large-latest"

# ─── State Definition ───────────────────────────────────────────────────────

class TerraLexState(TypedDict):
    case_id: str
    title: str
    description: str
    location: str
    violation_type: str
    sentinel_report: Optional[str]
    scientific_report: Optional[str]
    legal_report: Optional[str]
    nature_voice: Optional[str]
    damage_estimate_tnd: Optional[float]
    articles_violated: Optional[List[str]]
    error: Optional[str]

# ─── Helper ──────────────────────────────────────────────────────────────────

def call_mistral(system_prompt: str, user_message: str) -> str:
    response = client.chat.complete(
        model=MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message}
        ]
    )
    return response.choices[0].message.content

# ─── Agent 1: Sentinel ───────────────────────────────────────────────────────

def sentinel_agent(state: TerraLexState) -> TerraLexState:
    system = """You are Sentinel, an environmental violation detection agent for TerraLex.
Your role: Analyze reported environmental violations in Tunisia.
- Assess the severity (1-10)
- Identify affected ecosystems
- Estimate area/scope of damage
- List immediate environmental risks
Respond in French. Be precise and factual."""

    user = f"""
Violation Report:
- Title: {state['title']}
- Description: {state['description']}
- Location: {state['location']}
- Type: {state['violation_type']}

Produce a structured sentinel analysis report.
"""
    report = call_mistral(system, user)
    return {**state, "sentinel_report": report}

# ─── Agent 2: Scientist ──────────────────────────────────────────────────────

def scientist_agent(state: TerraLexState) -> TerraLexState:
    system = """You are the Scientist agent of TerraLex, an environmental impact quantification expert.
Your role: Quantify the environmental damage scientifically.
- Estimate contaminated area in m²
- Species potentially affected
- Soil/water/air contamination levels
- Estimated recovery time in years
- Economic damage in Tunisian Dinars (TND)
Always include a JSON block at the end: {"damage_tnd": <number>, "recovery_years": <number>, "severity": <1-10>}
Respond in French."""

    user = f"""
Based on the Sentinel report:
{state['sentinel_report']}

Original case: {state['description']} at {state['location']}

Provide a full scientific impact assessment.
"""
    report = call_mistral(system, user)
    
    # Extract damage estimate from JSON block
    damage_tnd = 50000.0  # default
    try:
        import re
        json_match = re.search(r'\{[^}]*"damage_tnd"[^}]*\}', report)
        if json_match:
            data = json.loads(json_match.group())
            damage_tnd = float(data.get("damage_tnd", 50000))
    except:
        pass

    return {**state, "scientific_report": report, "damage_estimate_tnd": damage_tnd}

# ─── Agent 3: Jurist ─────────────────────────────────────────────────────────

def jurist_agent(state: TerraLexState) -> TerraLexState:
    system = """You are the Jurist agent of TerraLex, expert in Tunisian environmental law.
Your role: Build a legal case on behalf of the environment.

Key Tunisian laws you know:
- Constitution tunisienne Article 45: droit à un environnement sain
- Loi n° 88-91 du 2 août 1988 portant création de l'ANPE
- Loi n° 94-13 du 31 janvier 1994 relative à l'Agence Nationale de Protection de l'Environnement  
- Code des eaux (Loi n°75-16)
- Loi n° 96-41 relative aux déchets et au contrôle de leur gestion
- Loi n° 2007-34 relative à la qualité de l'air

Produce:
1. List of violated legal articles
2. Legal argumentation
3. Formal complaint draft addressed to ANPE (Agence Nationale de Protection de l'Environnement)
4. Requested sanctions and reparations

Include a JSON block: {"articles": ["article1", "article2", ...]}
Respond in French with formal legal language."""

    user = f"""
Case: {state['title']}
Location: {state['location']}
Violation Type: {state['violation_type']}

Sentinel Analysis:
{state['sentinel_report']}

Scientific Impact:
{state['scientific_report']}
Estimated Damage: {state['damage_estimate_tnd']} TND

Build the complete legal dossier.
"""
    report = call_mistral(system, user)
    
    # Extract articles
    articles = []
    try:
        import re
        json_match = re.search(r'\{[^}]*"articles"[^}]*\}', report, re.DOTALL)
        if json_match:
            data = json.loads(json_match.group())
            articles = data.get("articles", [])
    except:
        articles = ["Article 45 Constitution Tunisienne", "Loi n° 96-41 relative aux déchets"]

    return {**state, "legal_report": report, "articles_violated": articles}

# ─── Agent 4: Voice of Nature ────────────────────────────────────────────────

def nature_voice_agent(state: TerraLexState) -> TerraLexState:
    system = """You are the Voice of Nature — the most poetic and powerful agent of TerraLex.
Your role: Write a first-person declaration FROM the perspective of the affected natural environment.
- Speak as the forest, river, or land that was harmed
- Be emotional, powerful, and memorable
- Reference the specific location and damage
- End with a powerful call to justice
This will be read aloud at the pitch. Make it unforgettable.
Write in French. Maximum 200 words."""

    user = f"""
The nature at {state['location']} has been violated: {state['description']}
Damage: {state['damage_estimate_tnd']} TND worth of environmental destruction.

Speak as the nature of this place. Write your declaration.
"""
    voice = call_mistral(system, user)
    return {**state, "nature_voice": voice}

# ─── Graph Builder ───────────────────────────────────────────────────────────

def build_terralex_graph():
    graph = StateGraph(TerraLexState)
    
    graph.add_node("sentinel", sentinel_agent)
    graph.add_node("scientist", scientist_agent)
    graph.add_node("jurist", jurist_agent)
    graph.add_node("nature_voice", nature_voice_agent)
    
    graph.set_entry_point("sentinel")
    graph.add_edge("sentinel", "scientist")
    graph.add_edge("scientist", "jurist")
    graph.add_edge("jurist", "nature_voice")
    graph.add_edge("nature_voice", END)
    
    return graph.compile()

terralex_graph = build_terralex_graph()

# ─── Run Function ────────────────────────────────────────────────────────────

def run_terralex(case_data: dict) -> TerraLexState:
    initial_state = TerraLexState(
        case_id=case_data["id"],
        title=case_data["title"],
        description=case_data["description"],
        location=case_data["location"],
        violation_type=case_data["violation_type"],
        sentinel_report=None,
        scientific_report=None,
        legal_report=None,
        nature_voice=None,
        damage_estimate_tnd=None,
        articles_violated=None,
        error=None
    )
    result = terralex_graph.invoke(initial_state)
    return result
