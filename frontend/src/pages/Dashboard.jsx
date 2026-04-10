import { useState, useEffect } from 'react'
import { api } from '../utils/api'

const VIOLATION_LABELS = {
  illegal_dump: 'Décharge illégale',
  industrial_pollution: 'Pollution industrielle',
  deforestation: 'Déforestation',
  water_contamination: 'Contamination eau',
  air_pollution: 'Pollution air'
}

const STATUS_COLORS = {
  pending: '#6a8a76',
  analyzing: '#3dba6e',
  completed: '#2a8a4a',
  filed: '#1e6e3a'
}

export default function Dashboard({ navigate }) {
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getCases().then(data => { setCases(data); setLoading(false) })
  }, [])

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 32px' }}>
      {/* Hero */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{
          fontFamily: 'DM Mono', fontSize: '11px', color: 'var(--green-300)',
          letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '12px'
        }}>
          Système de Justice Environnementale
        </div>
        <h1 style={{
          fontFamily: 'Syne', fontWeight: 800, fontSize: '48px',
          color: 'var(--green-50)', letterSpacing: '-0.03em', lineHeight: 1.1,
          marginBottom: '16px'
        }}>
          La Nature a<br />
          <span style={{ color: 'var(--green-300)' }}>enfin un avocat.</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '520px', lineHeight: 1.7 }}>
          TerraLex analyse les violations environnementales, quantifie les dommages
          et génère des dossiers légaux complets — automatiquement.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '48px' }}>
        {[
          { label: 'Cas signalés', value: cases.length },
          { label: 'Dossiers complétés', value: cases.filter(c => c.status === 'completed').length },
          { label: 'Dommages estimés', value: cases.reduce((s, c) => s + (c.damage_estimate_tnd || 0), 0).toLocaleString('fr-TN') + ' TND' }
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'var(--bg-700)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '20px 24px'
          }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
              {stat.label}
            </div>
            <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '28px', color: 'var(--green-200)' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Cases */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '20px', color: 'var(--text-primary)' }}>
          Cas actifs
        </h2>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <div className="pulse" style={{ fontSize: '32px', marginBottom: '12px' }}>🌿</div>
          <div style={{ fontFamily: 'DM Mono', fontSize: '12px' }}>Chargement...</div>
        </div>
      ) : cases.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '80px 40px',
          border: '1px dashed var(--border-bright)', borderRadius: '16px'
        }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>🌍</div>
          <div style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Aucun cas signalé
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
            Signalez une violation pour que TerraLex construise le dossier légal
          </div>
          <button onClick={() => navigate('new-case')} style={{
            background: 'var(--green-500)', color: 'var(--green-100)',
            border: '1px solid var(--green-400)', borderRadius: '10px',
            padding: '12px 28px', fontFamily: 'Syne', fontWeight: 600,
            fontSize: '14px', cursor: 'pointer'
          }}>
            Signaler une violation
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {cases.map((c, i) => (
            <div key={c.id} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <div
                onClick={() => navigate('case-detail', c.id)}
                style={{
                  background: 'var(--bg-700)', border: '1px solid var(--border)',
                  borderRadius: '12px', padding: '20px 24px', cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  transition: 'all 0.2s',
                  ':hover': { borderColor: 'var(--border-bright)' }
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-bright)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <span style={{
                      fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--green-300)',
                      background: 'var(--bg-600)', padding: '3px 8px', borderRadius: '4px',
                      border: '1px solid var(--border)'
                    }}>#{c.id}</span>
                    <span style={{
                      fontFamily: 'DM Mono', fontSize: '10px',
                      color: STATUS_COLORS[c.status] || 'var(--text-muted)',
                      textTransform: 'uppercase', letterSpacing: '0.1em'
                    }}>● {c.status}</span>
                  </div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {c.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    📍 {c.location} · {VIOLATION_LABELS[c.violation_type]}
                  </div>
                </div>
                <div style={{ textAlign: 'right', marginLeft: '24px' }}>
                  {c.damage_estimate_tnd && (
                    <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '20px', color: 'var(--green-300)' }}>
                      {c.damage_estimate_tnd.toLocaleString('fr-TN')}
                    </div>
                  )}
                  {c.damage_estimate_tnd && (
                    <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)' }}>TND estimés</div>
                  )}
                  <div style={{ marginTop: '8px', color: 'var(--green-300)', fontSize: '18px' }}>→</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
