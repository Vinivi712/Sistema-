const BASE = 'http://localhost:8081'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`${res.status} ${res.statusText} ${text}`)
  }
  // some endpoints return 204/no content
  if (res.status === 204) return null
  return res.json()
}

export const getPlayers = () => request('/api/jogadores')
export const createPlayer = (player) =>
  request('/api/jogadores', { method: 'POST', body: JSON.stringify(player) })
export const updatePlayer = (id, player) =>
  request(`/api/jogadores/${id}`, { method: 'PUT', body: JSON.stringify(player) })

export const gerarPropostas = (jogadorId) =>
  request(`/api/contratacoes/propostas/${jogadorId}`, { method: 'POST' })

export const aceitarProposta = (propostaId) =>
  request(`/api/contratacoes/aceitar/${propostaId}`, { method: 'POST' })
