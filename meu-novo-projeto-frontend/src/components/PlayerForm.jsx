import { useState } from 'react'
import { createPlayer } from '../services/api.js'

export default function PlayerForm({ onCreated }) {
  const [form, setForm] = useState({
    nome: '',
    idade: 18,
    posicao: 'Meio',
    altura: 180,
    peso: 75,
    peDominante: 'Direito',
    valorMercado: 1,
  })
  const [saving, setSaving] = useState(false)
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      // backend espera nome (herdado de Pessoa) e demais campos
      await createPlayer({
        nome: form.nome,
        idade: Number(form.idade),
        posicao: form.posicao,
        altura: Number(form.altura),
        peso: Number(form.peso),
        peDominante: form.peDominante,
        valorMercado: Number(form.valorMercado),
      })
      setForm({ ...form, nome: '' })
      onCreated && onCreated()
    } catch (err) {
      console.error(err)
      alert('Erro ao criar jogador: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <input
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
        required
      />
      <input name="idade" type="number" value={form.idade} onChange={handleChange} style={{ width: 80 }} />
      <input name="posicao" placeholder="Posição" value={form.posicao} onChange={handleChange} />
      <input name="altura" type="number" value={form.altura} onChange={handleChange} style={{ width: 100 }} />
      <input name="peso" type="number" value={form.peso} onChange={handleChange} style={{ width: 100 }} />
      <input name="peDominante" placeholder="Pé" value={form.peDominante} onChange={handleChange} />
      <input name="valorMercado" type="number" value={form.valorMercado} onChange={handleChange} style={{ width: 120 }} />
      <button type="submit" disabled={saving}>{saving ? 'Salvando...' : 'Criar jogador'}</button>
    </form>
  )
}
