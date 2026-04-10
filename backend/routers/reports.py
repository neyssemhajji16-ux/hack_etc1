from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from routers.cases import cases_db
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from io import BytesIO
from datetime import datetime

router = APIRouter()

def generate_pdf(case: dict) -> bytes:
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=2*cm,
        leftMargin=2*cm,
        topMargin=2*cm,
        bottomMargin=2*cm
    )

    styles = getSampleStyleSheet()
    GREEN = colors.HexColor("#1a5c34")
    LIGHT_GREEN = colors.HexColor("#e8f5ee")
    DARK = colors.HexColor("#0a0f0d")

    title_style = ParagraphStyle('Title', parent=styles['Title'],
        fontSize=22, textColor=GREEN, spaceAfter=6, alignment=TA_CENTER, fontName='Helvetica-Bold')
    subtitle_style = ParagraphStyle('Subtitle', parent=styles['Normal'],
        fontSize=11, textColor=DARK, spaceAfter=4, alignment=TA_CENTER)
    heading_style = ParagraphStyle('Heading', parent=styles['Heading2'],
        fontSize=13, textColor=GREEN, spaceBefore=16, spaceAfter=6, fontName='Helvetica-Bold')
    body_style = ParagraphStyle('Body', parent=styles['Normal'],
        fontSize=10, textColor=DARK, spaceAfter=8, leading=16, alignment=TA_JUSTIFY)
    nature_style = ParagraphStyle('Nature', parent=styles['Normal'],
        fontSize=11, textColor=GREEN, spaceAfter=8, leading=18,
        leftIndent=20, rightIndent=20, fontName='Helvetica-Oblique', alignment=TA_JUSTIFY)

    story = []

    # Header
    story.append(Paragraph("🌿 TERRALEX", title_style))
    story.append(Paragraph("Système de Justice Environnementale par Intelligence Artificielle", subtitle_style))
    story.append(Paragraph(f"Dossier N° {case['id']} — {datetime.now().strftime('%d/%m/%Y')}", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=2, color=GREEN, spaceAfter=16))

    # Case info table
    info_data = [
        ["Titre", case['title']],
        ["Localisation", case['location']],
        ["Type de violation", case['violation_type'].replace('_', ' ').title()],
        ["Signalé par", case.get('reported_by', 'Anonyme')],
        ["Statut", "Dossier Complet ✓"],
        ["Dommages estimés", f"{case.get('damage_estimate_tnd', 'N/A'):,.0f} TND" if case.get('damage_estimate_tnd') else "En cours d'évaluation"],
    ]
    t = Table(info_data, colWidths=[4.5*cm, 13*cm])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,-1), LIGHT_GREEN),
        ('TEXTCOLOR', (0,0), (0,-1), GREEN),
        ('FONTNAME', (0,0), (0,-1), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,-1), 9),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#1e3a2a")),
        ('ROWBACKGROUNDS', (1,0), (1,-1), [colors.white]),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t)
    story.append(Spacer(1, 16))

    # Articles violated
    if case.get('articles_violated'):
        story.append(Paragraph("Articles Légaux Violés", heading_style))
        for article in case['articles_violated']:
            story.append(Paragraph(f"• {article}", body_style))
        story.append(Spacer(1, 8))

    # Sentinel Report
    if case.get('sentinel_report'):
        story.append(HRFlowable(width="100%", thickness=0.5, color=GREEN))
        story.append(Paragraph("🔍 Rapport Sentinel — Analyse de la Violation", heading_style))
        story.append(Paragraph(case['sentinel_report'].replace('\n', '<br/>'), body_style))

    # Scientific Report
    if case.get('scientific_report'):
        story.append(HRFlowable(width="100%", thickness=0.5, color=GREEN))
        story.append(Paragraph("🔬 Rapport Scientifique — Évaluation des Dommages", heading_style))
        story.append(Paragraph(case['scientific_report'].replace('\n', '<br/>'), body_style))

    # Legal Report
    if case.get('legal_report'):
        story.append(HRFlowable(width="100%", thickness=0.5, color=GREEN))
        story.append(Paragraph("⚖️ Dossier Juridique — Plainte Formelle", heading_style))
        story.append(Paragraph(case['legal_report'].replace('\n', '<br/>'), body_style))

    # Nature Voice
    if case.get('nature_voice'):
        story.append(HRFlowable(width="100%", thickness=0.5, color=GREEN))
        story.append(Paragraph("🌿 La Voix de la Nature", heading_style))
        story.append(Paragraph(case['nature_voice'].replace('\n', '<br/>'), nature_style))

    # Footer
    story.append(Spacer(1, 24))
    story.append(HRFlowable(width="100%", thickness=1, color=GREEN))
    story.append(Paragraph(
        "TerraLex — Powered by Mistral AI & LangGraph | THE APEX Hackathon 2026 | ELACO Coworking × Nesslek",
        ParagraphStyle('Footer', parent=styles['Normal'], fontSize=8, textColor=colors.grey, alignment=TA_CENTER)
    ))

    doc.build(story)
    return buffer.getvalue()

@router.get("/{case_id}/pdf")
def download_pdf(case_id: str):
    case = cases_db.get(case_id)
    if not case:
        raise HTTPException(status_code=404, detail="Case not found")
    if case["status"] != "completed":
        raise HTTPException(status_code=400, detail="Case analysis not complete yet")

    pdf_bytes = generate_pdf(case)
    return StreamingResponse(
        iter([pdf_bytes]),
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=terralex_case_{case_id}.pdf"}
    )
