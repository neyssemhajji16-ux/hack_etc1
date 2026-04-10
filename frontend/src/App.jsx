import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import CaseDetail from './pages/CaseDetail'
import NewCase from './pages/NewCase'
import Navbar from './components/Navbar'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [selectedCaseId, setSelectedCaseId] = useState(null)

  const navigate = (to, caseId = null) => {
    setPage(to)
    if (caseId) setSelectedCaseId(caseId)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-900)' }}>
      <Navbar navigate={navigate} currentPage={page} />
      <main style={{ paddingTop: '72px' }}>
        {page === 'dashboard' && <Dashboard navigate={navigate} />}
        {page === 'new-case' && <NewCase navigate={navigate} />}
        {page === 'case-detail' && <CaseDetail caseId={selectedCaseId} navigate={navigate} />}
      </main>
    </div>
  )
}
