import { useEffect, useState } from 'react'
import { getPlayers, gerarPropostas, aceitarProposta } from '../services/api.js'
import PlayerForm from './PlayerForm.jsx'

export default function Players() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(false)
  const [propostasMap, setPropostasMap] = useState({}) // { jogadorId: [propostas] }
  const [busyProposal, setBusyProposal] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const data = await getPlayers()
      setPlayers(data)
    } catch (err) {
      console.error(err)
      alert('Erro ao carregar jogadores: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleGerar = async (jogadorId) => {
    try {
      setBusyProposal(jogadorId)
      const propostas = await gerarPropostas(jogadorId)
      setPropostasMap((s) => ({ ...s, [jogadorId]: propostas }))
    } catch (err) {
      console.error(err)
      alert('Erro ao gerar propostas: ' + err.message)
    } finally {
      setBusyProposal(null)
    }
  }

  const handleAceitar = async (propostaId, jogadorId) => {
    if (!confirm('Aceitar proposta?')) return
    try {
      setBusyProposal(propostaId)
      const contrato = await aceitarProposta(propostaId)
      alert(`Proposta aceita. Contrato criado: salário ${contrato.salarioAnual} , ${contrato.duracaoAnos} anos`)
      // remover propostas do jogador (simples)
      setPropostasMap((s) => ({ ...s, [jogadorId]: [] }))
      // recarregar jogadores para refletir contratoAtual
      await load()
    } catch (err) {
      console.error(err)
      alert('Erro ao aceitar proposta: ' + err.message)
    } finally {
      setBusyProposal(null)
    }
  }

  return (
    <div>
      <h2>Jogadores</h2>
      <PlayerForm onCreated={load} />
      {loading ? (
        <div>Carregando...</div>
      ) : (
        <div>
          {players.length === 0 && <div>Nenhum jogador cadastrado</div>}
          <ul>
            {players.map((p) => (
              <li key={p.id} style={{ marginBottom: 8 }}>
                <strong>{p.nome}</strong> — {p.posicao} — {p.idade} anos — Valor: {p.valorMercado}M€
                {p.contratoAtual ? (
                  <div style={{ color: 'green' }}>
                    Contrato atual: {p.contratoAtual.time?.nome ?? '—'} Salário: {p.contratoAtual.salarioAnual}M€ ({p.contratoAtual.duracaoAnos} anos)
                  </div>
                ) : (
                  <div>
                    <button onClick={() => handleGerar(p.id)} disabled={busyProposal === p.id}>
                      {busyProposal === p.id ? 'Gerando...' : 'Gerar propostas'}
                    </button>
                  </div>
                )}

                {/* lista de propostas geradas para este jogador */}
                {propostasMap[p.id] && propostasMap[p.id].length > 0 && (
                  <div style={{ marginTop: 8, paddingLeft: 12 }}>
                    <strong>Propostas:</strong>
                    <ul>
                      {propostasMap[p.id].map((prop) => (
                        <li key={prop.id}>
                          Time: {prop.time?.nome ?? '—'} — Salário anual: {prop.salarioAnual.toFixed(2)}M€ — {prop.duracaoAnos} anos
                          <button onClick={() => handleAceitar(prop.id, p.id)} disabled={busyProposal === prop.id} style={{ marginLeft: 8 }}>
                            {busyProposal === prop.id ? 'Processando...' : 'Aceitar'}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
