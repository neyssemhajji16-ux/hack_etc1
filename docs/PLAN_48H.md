# 🗓️ TerraLex — Plan 48h Hackathon

## JOUR 1 — Vendredi 11 Avril

### 🕘 09:00 - 10:00 | Setup & Kick-off
- [ ] Cloner le repo, setup environnements
- [ ] Installer les dépendances backend (`pip install -r requirements.txt`)
- [ ] Installer les dépendances frontend (`npm install`)
- [ ] Tester la connexion Mistral API
- [ ] Vérifier que FastAPI tourne sur port 8000

### 🕙 10:00 - 13:00 | Backend Core (Toi)
- [ ] Comprendre et tester `agents/terralex_graph.py`
- [ ] Tester chaque agent individuellement avec Mistral
- [ ] Ajuster les system prompts pour de meilleurs résultats
- [ ] Tester le pipeline complet LangGraph end-to-end
- [ ] Vérifier le streaming SSE dans `routers/agents.py`

### 🕙 10:00 - 13:00 | Frontend Base (Codeur)
- [ ] Lancer le frontend React avec `npm run dev`
- [ ] Vérifier Dashboard, NewCase, CaseDetail
- [ ] Tester la connexion avec le backend
- [ ] Créer un premier cas de test

### 🕐 13:00 - 14:00 | Déjeuner + Review
- [ ] Demo interne : créer un cas, lancer les agents, voir les résultats
- [ ] Identifier les bugs critiques
- [ ] Prioriser les fixes

### 🕑 14:00 - 17:00 | Amélioration des Agents (Toi)
- [ ] Fine-tuner les prompts Sentinel pour plus de précision
- [ ] Améliorer le Scientifique : meilleure extraction du JSON dommages
- [ ] Enrichir le Juriste : ajouter plus d'articles de loi tunisiens
- [ ] Voix de la Nature : rendre la déclaration plus poétique/impactante
- [ ] Tester avec 3-4 cas différents (décharge, pollution eau, déforestation)

### 🕑 14:00 - 17:00 | PDF + UI Polish (Codeur)
- [ ] Tester la génération PDF avec `routers/reports.py`
- [ ] Améliorer l'affichage des résultats agents dans CaseDetail
- [ ] Ajouter des animations de loading pendant l'analyse
- [ ] Rendre le dashboard plus vivant avec les stats

### 🕔 17:00 - 19:00 | Intégration & Tests
- [ ] Test complet du flow : Signalement → Agents → PDF
- [ ] Tester les 5 types de violations
- [ ] Fix bugs d'intégration frontend/backend
- [ ] Préparer 2-3 cas de démo convaincants avec vraies données tunisiennes

### 🕖 19:00 - 21:00 | Pitch Prep (Équipe)
- [ ] Rédiger le pitch deck (6-8 slides max)
- [ ] Définir le scénario de démo live
- [ ] Répéter le pitch (2 min chrono)

---

## JOUR 2 — Samedi 12 Avril

### 🕘 09:00 - 11:00 | Polish Final
- [ ] Fix des derniers bugs UI
- [ ] Améliorer la "Voix de la Nature" — c'est votre WOW moment
- [ ] S'assurer que le PDF est beau et professionnel
- [ ] Tester la démo complète 3 fois de suite sans crash

### 🕙 11:00 - 13:00 | Contenu Démo
- [ ] Créer 3 cas pré-remplis avec vraies violations tunisiennes :
  1. Décharge Route GP1 Nabeul
  2. Pollution industrielle Sfax
  3. Déforestation Ain Draham
- [ ] Lancer les analyses, sauvegarder les résultats
- [ ] Télécharger les PDFs de démonstration

### 🕐 13:00 - 14:00 | Répétition Finale
- [ ] Pitch complet en 2 minutes (chrono strict)
- [ ] Démo live 3 minutes
- [ ] Q&A préparation (questions probables des juges)

### 🕑 14:00+ | Présentation
- [ ] **Commencer par la Voix de la Nature** — lisez la déclaration à voix haute
- [ ] Montrer le pipeline en live
- [ ] Afficher le PDF généré
- [ ] Conclure sur l'impact et la scalabilité

---

## 📋 Questions probables des juges

**"Pourquoi pas juste un formulaire classique ?"**
→ Un formulaire génère un ticket. TerraLex génère un dossier légal complet avec argumentation juridique, quantification scientifique et plainte formelle. C'est 10h de travail d'expert en 60 secondes.

**"Est-ce que les lois tunisiennes sont vraiment dans le modèle ?"**
→ Le juriste a les articles clés dans son system prompt. En production, on ajouterait un RAG sur le Journal Officiel Tunisien.

**"Qui utilise ça ?"**
→ ONG environnementales, citoyens, municipalités, journalistes d'investigation.

**"Comment vous scalez ?"**
→ API ouverte, intégration WhatsApp Bot pour signalement mobile, partenariat ANPE.

---

## 🎯 Structure du Pitch Deck

1. **Le Problème** — Photo choc d'une pollution tunisienne + chiffre
2. **La Solution** — "TerraLex donne un avocat à la nature"
3. **Demo Live** — Créer un cas en direct
4. **L'Architecture** — Les 4 agents en pipeline (30 secondes)
5. **Impact** — Chiffres, partenaires potentiels (ANPE, ONG)
6. **Équipe** — Vous 3
7. **Vision** — "Demain, chaque écosystème en Tunisie aura une voix légale"
