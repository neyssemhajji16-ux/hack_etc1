const BASE = 'http://localhost:8000/api'

export const api = {
  async createCase(data) {
    const res = await fetch(`${BASE}/cases/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async getCases() {
    const res = await fetch(`${BASE}/cases/`)
    return res.json()
  },

  async getCase(id) {
    const res = await fetch(`${BASE}/cases/${id}`)
    return res.json()
  },

  async deleteCase(id) {
    await fetch(`${BASE}/cases/${id}`, { method: 'DELETE' })
  },

  streamAgents(caseId, onMessage) {
    const es = new EventSource(`${BASE}/agents/run?case_id=${caseId}`)
    // Use POST with fetch for SSE streaming
    return fetch(`${BASE}/agents/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ case_id: caseId })
    }).then(async (res) => {
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const text = decoder.decode(value)
        const lines = text.split('\n').filter(l => l.startsWith('data: '))
        for (const line of lines) {
          try {
            const data = JSON.parse(line.replace('data: ', ''))
            onMessage(data)
          } catch {}
        }
      }
    })
  },

  getPdfUrl(caseId) {
    return `${BASE}/reports/${caseId}/pdf`
  }
}
