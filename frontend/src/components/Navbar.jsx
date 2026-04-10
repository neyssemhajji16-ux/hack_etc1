export default function Navbar({ navigate, currentPage }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(6,13,9,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      height: '72px', display: 'flex', alignItems: 'center',
      padding: '0 32px', justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
           onClick={() => navigate('dashboard')}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '8px',
          background: 'var(--green-500)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '18px'
        }}>🌿</div>
        <div>
          <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '18px', letterSpacing: '-0.02em', color: 'var(--green-100)' }}>
            TerraLex
          </div>
          <div style={{ fontFamily: 'DM Mono', fontSize: '9px', color: 'var(--green-300)', letterSpacing: '0.15em' }}>
            ENVIRONMENTAL JUSTICE AI
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <NavBtn label="Dashboard" page="dashboard" current={currentPage} navigate={navigate} />
        <NavBtn label="Nouveau Cas" page="new-case" current={currentPage} navigate={navigate} accent />
      </div>
    </nav>
  )
}

function NavBtn({ label, page, current, navigate, accent }) {
  const active = current === page
  return (
    <button onClick={() => navigate(page)} style={{
      padding: '8px 18px', borderRadius: '8px', cursor: 'pointer',
      fontFamily: 'Syne', fontWeight: 600, fontSize: '13px',
      border: accent ? '1px solid var(--green-400)' : '1px solid var(--border)',
      background: accent ? 'var(--green-500)' : active ? 'var(--bg-600)' : 'transparent',
      color: accent ? 'var(--green-100)' : active ? 'var(--text-primary)' : 'var(--text-secondary)',
      transition: 'all 0.2s'
    }}>{label}</button>
  )
}
