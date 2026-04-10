# 🌿 TerraLex — Environmental Justice AI

> *La Nature a enfin un avocat.*

TerraLex est un système multi-agents IA qui donne une voix légale à la nature.
Il analyse les violations environnementales, quantifie les dommages scientifiquement,
construit un dossier légal complet selon le droit tunisien, et laisse la nature parler elle-même.

**Stack :** React + FastAPI + LangGraph + Mistral AI

---

## 🏗️ Architecture

```
terralex/
├── backend/
│   ├── main.py                    # FastAPI entry point
│   ├── requirements.txt
│   ├── .env.example
│   ├── agents/
│   │   └── terralex_graph.py      # LangGraph multi-agent pipeline
│   ├── models/
│   │   └── schemas.py             # Pydantic models
│   └── routers/
│       ├── cases.py               # CRUD cases
│       ├── agents.py              # SSE streaming agent runner
│       └── reports.py             # PDF generation
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   └── Navbar.jsx
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── NewCase.jsx
        │   └── CaseDetail.jsx
        └── utils/
            └── api.js
```

---

## ⚙️ Setup — Backend

```bash
cd backend

# 1. Create virtual environment
python -m venv venv
source venv/bin/activate        # Linux/Mac
# venv\Scripts\activate         # Windows

# 2. Install dependencies
pip install -r requirements.txt

# 3. Set your Mistral API key
cp .env.example .env
# Edit .env and add your key:
# MISTRAL_API_KEY=your_key_here

# 4. Run the server
python main.py
# → API available at http://localhost:8000
# → Swagger docs at http://localhost:8000/docs
```

---

## ⚙️ Setup — Frontend

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → App available at http://localhost:5173
```

---

## 🤖 Les 4 Agents

### 🔍 Agent Sentinel
Analyse la violation signalée. Évalue la sévérité (1-10), identifie les écosystèmes affectés,
estime la portée des dommages et liste les risques environnementaux immédiats.

### 🔬 Agent Scientifique
Quantifie les dommages en chiffres réels : surface contaminée en m², espèces affectées,
temps de récupération estimé, et dommages économiques en Dinars Tunisiens (TND).

### ⚖️ Agent Juriste
Expert en droit environnemental tunisien. Identifie les articles violés (Constitution Art.45,
Loi 96-41, Code des eaux...), construit l'argumentation légale et rédige la plainte
formelle adressée à l'ANPE.

### 🌿 Voix de la Nature
L'agent le plus unique : rédige une déclaration à la première personne **de la part de
la nature elle-même**. Puissant pour le pitch et la communication publique.

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/cases/` | Créer un nouveau cas |
| GET | `/api/cases/` | Lister tous les cas |
| GET | `/api/cases/{id}` | Détail d'un cas |
| DELETE | `/api/cases/{id}` | Supprimer un cas |
| POST | `/api/agents/run` | Lancer le pipeline (SSE streaming) |
| GET | `/api/agents/status/{id}` | Statut du pipeline |
| GET | `/api/reports/{id}/pdf` | Télécharger le dossier PDF |

---

## 🎯 Pitch (30 secondes)

> *"Les villes tunisiennes n'ont pas les moyens de recruter des experts environnementaux.
> TerraLex est un système de 4 agents IA qui travaillent en pipeline —
> ils analysent, quantifient, plaident et donnent une voix à la nature elle-même.
> En 60 secondes, une décharge illégale devient un dossier légal complet,
> prêt à être soumis à l'ANPE. Premier système au monde à déposer des plaintes
> au nom de l'écosystème."*

---

## 🏆 THE APEX Hackathon 2026
ELACO Coworking Space × Nesslek | Thématique : Technologie Verte
