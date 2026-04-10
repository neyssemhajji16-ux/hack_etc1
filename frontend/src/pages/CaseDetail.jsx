import { useState, useEffect, useRef } from 'react'
import { api } from '../utils/api'

const AGENTS = [
  { key: 'sentinel', icon: '🔍', label: 'Sentinel', desc: 'Analyse de la violation' },
  { key: 'scientist', icon: '🔬', label: 'Scientifique', desc: 'Quantification des dommages' },
  { key: 'jurist', icon: '⚖️', label: 'Juriste', desc: 'Construction du dossier légal' },
  { key: 'nature_voice', icon: '🌿', label: 'Voix de la Nature', desc: 'Déclaration de l\'écosystème' },
]

export default function CaseDetail({ caseId, navigate }) {
  const [caseData, setCaseData] = useState(null)
  const [agentStatuses, setAgentStatuses] = useState({})
  const [agentOutputs, setAgentOutputs] = useState({})
  const [running, setRunning] = useState(false)
  const [activeTab, setActiveTab] = useState('sentinel')
  const [loading, setLoading] = useState(true)
  const streamRef = useRef(null)

  useEffect(() => {
    api.getCase(caseId).then(data => { setCaseData(data); setLoading(false) })
  }, [caseId])

  const runAgents = async () => {
    setRunning(true)
    setAgentStatuses({})
    setAgentOutputs({})

    try {
      await api.streamAgents(caseId, (data) => {
        if (data.agent === 'complete') {
          setCaseData(data.case)
          setRunning(false)
          return
        }
        if (data.agent === 'error') {
          setRunning(false)
          return
        }
        setAgentStatuses(prev => ({ ...prev, [data.agent]: data.status }))
        if (data.output) {
          setAgentOutputs(prev => ({ ...prev, [data.agent]: data.output }))
          setActiveTab(data.agent === 'nature_voice' ? 'nature_voice' : data.agent)
        }
      })
    } catch (e) {
      setRunning(false)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: 'var(--text-muted)' }}>
      <div className="pulse" style={{ fontSize: '40px' }}>🌿</div>
    </div>
  )

  const completed = caseData?.status === 'completed'
  const outputs = completed ? {
    sentinel: caseData.sentinel_report,
    scientist: caseData.scientific_report,
    jurist: caseData.legal_report,
    nature_voice: caseData.nature_voice,
  } : agentOutputs

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>
      {/* Back */}
      <button onClick={() => navigate('dashboard')} style={{
        background: 'transparent', border: 'none', color: 'var(--text-muted)',
        fontFamily: 'DM Mono', fontSize: '12px', cursor: 'pointer',
        marginBottom: '24px', padding: 0, letterSpacing: '0.05em'
      }}>← Retour au dashboard</button>

      {/* Case Header */}
      <div style={{
        background: 'var(--bg-700)', border: '1px solid var(--border)',
        borderRadius: '16px', padding: '28px 32px', marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{
                fontFamily: 'DM Mono', fontSize: '11px', color: 'var(--green-300)',
                background: 'var(--bg-600)', padding: '4px 10px', borderRadius: '6px',
                border: '1px solid var(--border)'
              }}>Cas #{caseData.id}</span>
              <span style={{
                fontFamily: 'DM Mono', fontSize: '10px', textTransform: 'uppercase',
                letterSpacing: '0.12em', color: completed ? 'var(--green-300)' : 'var(--text-muted)'
              }}>● {caseData.status}</span>
            </div>
            <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '28px', color: 'var(--green-50)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
              {caseData.title}
            </h1>
            <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>
              📍 {caseData.location} · Signalé par {caseData.reported_by}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, maxWidth: '600px' }}>
              {caseData.description}
            </p>
          </div>
          <div style={{ textAlign: 'right', minWidth: '160px' }}>
            {caseData.damage_estimate_tnd && (
              <>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '32px', color: 'var(--green-300)' }}>
                  {caseData.damage_estimate_tnd.toLocaleString('fr-TN')}
                </div>
                <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                  TND ESTIMÉS
                </div>
              </>
            )}
            {completed && (
              <a href={api.getPdfUrl(caseId)} target="_blank" rel="noreferrer">
                <button style={{
                  marginTop: '16px', padding: '10px 18px', borderRadius: '8px',
                  background: 'var(--green-500)', border: '1px solid var(--green-400)',
                  color: 'var(--green-100)', fontFamily: 'Syne', fontWeight: 600,
                  fontSize: '13px', cursor: 'pointer', width: '100%'
                }}>📄 Télécharger PDF</button>
              </a>
            )}
          </div>
        </div>

        {/* Articles violated */}
        {caseData.articles_violated?.length > 0 && (
          <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {caseData.articles_violated.map(a => (
              <span key={a} style={{
                fontFamily: 'DM Mono', fontSize: '11px', padding: '4px 10px',
                background: 'var(--bg-600)', border: '1px solid var(--border-bright)',
                borderRadius: '4px', color: 'var(--green-200)'
              }}>⚖️ {a}</span>
            ))}
          </div>
        )}
      </div>

      {/* Agent Pipeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '20px' }}>
        {/* Left: agents */}
        <div>
          <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            Pipeline d'agents
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {AGENTS.map((agent, i) => {
              const status = completed ? 'done' : (agentStatuses[agent.key] || 'idle')
              const hasOutput = !!(outputs[agent.key])
              return (
                <div key={agent.key}
                  onClick={() => hasOutput && setActiveTab(agent.key)}
                  style={{
                    padding: '14px 16px', borderRadius: '10px',
                    border: activeTab === agent.key ? '1px solid var(--green-400)' : '1px solid var(--border)',
                    background: activeTab === agent.key ? 'var(--bg-600)' : 'var(--bg-700)',
                    cursor: hasOutput ? 'pointer' : 'default',
                    transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: '12px'
                  }}>
                  <span style={{ fontSize: '20px' }}>{agent.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '13px', color: 'var(--text-primary)' }}>
                      {agent.label}
                    </div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {agent.desc}
                    </div>
                  </div>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: status === 'done' ? 'var(--green-300)' : status === 'running' ? '#f0a030' : 'var(--text-muted)',
                    ...(status === 'running' ? { animation: 'pulse 1s infinite' } : {})
                  }} />
                </div>
              )
            })}
          </div>

          {!completed && !running && (
            <button onClick={runAgents} style={{
              width: '100%', padding: '14px', borderRadius: '10px',
              background: 'var(--green-500)', border: '1px solid var(--green-400)',
              color: 'var(--green-100)', fontFamily: 'Syne', fontWeight: 700,
              fontSize: '14px', cursor: 'pointer'
            }}>
              🚀 Lancer l'analyse
            </button>
          )}
          {running && (
            <div style={{
              width: '100%', padding: '14px', borderRadius: '10px',
              background: 'var(--bg-600)', border: '1px solid var(--border)',
              color: 'var(--green-300)', fontFamily: 'DM Mono', fontSize: '12px',
              textAlign: 'center'
            }} className="pulse">
              ⚙️ Agents en cours...
            </div>
          )}
        </div>

        {/* Right: output */}
        <div>
          <div style={{ fontFamily: 'DM Mono', fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
            {AGENTS.find(a => a.key === activeTab)?.icon} {AGENTS.find(a => a.key === activeTab)?.label}
          </div>
          <div style={{
            background: 'var(--bg-700)', border: '1px solid var(--border)',
            borderRadius: '12px', padding: '24px', minHeight: '400px'
          }}>
            {outputs[activeTab] ? (
              <div style={{
                fontFamily: activeTab === 'nature_voice' ? 'Lora' : 'inherit',
                fontStyle: activeTab === 'nature_voice' ? 'italic' : 'normal',
                fontSize: activeTab === 'nature_voice' ? '16px' : '14px',
                color: activeTab === 'nature_voice' ? 'var(--green-200)' : 'var(--text-secondary)',
                lineHeight: 1.8, whiteSpace: 'pre-wrap'
              }}>
                {outputs[activeTab]}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                {running ? (
                  <div className="pulse">
                    <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚙️</div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: '12px' }}>Agents en cours d'analyse...</div>
                  </div>
                ) : (
                  <>
                    <div style={{ fontSize: '32px', marginBottom: '12px' }}>🌿</div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: '12px' }}>
                      Lancez l'analyse pour voir les résultats
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
