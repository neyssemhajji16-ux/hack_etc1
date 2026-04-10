import { useState } from 'react'
import { api } from '../utils/api'

const VIOLATION_TYPES = [
  { value: 'illegal_dump', label: '🗑️ Décharge illégale' },
  { value: 'industrial_pollution', label: '🏭 Pollution industrielle' },
  { value: 'deforestation', label: '🌲 Déforestation' },
  { value: 'water_contamination', label: '💧 Contamination de l\'eau' },
  { value: 'air_pollution', label: '💨 Pollution de l\'air' },
]

export default function NewCase({ navigate }) {
  const [form, setForm] = useState({
    title: '', description: '', location: '',
    violation_type: 'illegal_dump', reported_by: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async () => {
    if (!form.title || !form.description || !form.location) {
      setError('Veuillez remplir tous les champs obligatoires')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const newCase = await api.createCase(form)
      navigate('case-detail', newCase.id)
    } catch (e) {
      setError('Erreur lors de la création du cas')
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '48px 32px' }}>
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontFamily: 'DM Mono', fontSize: '11px', color: 'var(--green-300)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '12px' }}>
          Nouveau signalement
        </div>
        <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '36px', color: 'var(--green-50)', letterSpacing: '-0.02em' }}>
          Donner une voix à la nature
        </h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Field label="Titre de la violation *" hint="Ex: Décharge sauvage à Sfax">
          <input
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Décrivez la violation en une phrase..."
            style={inputStyle}
          />
        </Field>

        <Field label="Type de violation *">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {VIOLATION_TYPES.map(t => (
              <button key={t.value} onClick={() => set('violation_type', t.value)} style={{
                padding: '10px 14px', borderRadius: '8px', cursor: 'pointer',
                fontFamily: 'Syne', fontWeight: 600, fontSize: '13px', textAlign: 'left',
                border: form.violation_type === t.value ? '1px solid var(--green-400)' : '1px solid var(--border)',
                background: form.violation_type === t.value ? 'var(--bg-600)' : 'var(--bg-700)',
                color: form.violation_type === t.value ? 'var(--green-200)' : 'var(--text-secondary)',
                transition: 'all 0.15s'
              }}>
                {t.label}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Localisation *" hint="Ex: Route GP1, Km 14, Nabeul">
          <input
            value={form.location}
            onChange={e => set('location', e.target.value)}
            placeholder="Adresse ou description du lieu..."
            style={inputStyle}
          />
        </Field>

        <Field label="Description détaillée *" hint="Plus vous donnez de détails, meilleur sera le dossier légal">
          <textarea
            value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Décrivez ce que vous avez observé : nature des déchets, étendue visible, odeurs, impacts sur la faune/flore locale..."
            rows={5}
            style={{ ...inputStyle, resize: 'vertical', height: 'auto' }}
          />
        </Field>

        <Field label="Signalé par" hint="Optionnel">
          <input
            value={form.reported_by}
            onChange={e => set('reported_by', e.target.value)}
            placeholder="Votre nom ou organisation (optionnel)"
            style={inputStyle}
          />
        </Field>

        {error && (
          <div style={{
            background: '#1a0a0a', border: '1px solid #4a1515',
            borderRadius: '8px', padding: '12px 16px',
            color: '#d44a4a', fontFamily: 'DM Mono', fontSize: '12px'
          }}>⚠️ {error}</div>
        )}

        <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
          <button onClick={() => navigate('dashboard')} style={{
            padding: '14px 24px', borderRadius: '10px', cursor: 'pointer',
            fontFamily: 'Syne', fontWeight: 600, fontSize: '14px',
            border: '1px solid var(--border)', background: 'transparent',
            color: 'var(--text-secondary)'
          }}>Annuler</button>

          <button onClick={handleSubmit} disabled={loading} style={{
            flex: 1, padding: '14px 24px', borderRadius: '10px', cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Syne', fontWeight: 700, fontSize: '14px',
            border: '1px solid var(--green-400)',
            background: loading ? 'var(--bg-600)' : 'var(--green-500)',
            color: 'var(--green-100)', opacity: loading ? 0.7 : 1,
            transition: 'all 0.2s'
          }}>
            {loading ? '⏳ Création...' : '🌿 Créer le cas & lancer l\'analyse'}
          </button>
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '8px',
  background: 'var(--bg-700)', border: '1px solid var(--border)',
  color: 'var(--text-primary)', fontFamily: 'Syne', fontSize: '14px',
  outline: 'none', transition: 'border-color 0.15s'
}

function Field({ label, hint, children }) {
  return (
    <div>
      <div style={{ marginBottom: '8px' }}>
        <label style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
          {label}
        </label>
        {hint && <div style={{ fontFamily: 'DM Mono', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{hint}</div>}
      </div>
      {children}
    </div>
  )
}
