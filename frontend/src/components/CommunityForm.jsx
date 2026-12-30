import { useState } from 'react'
import { routes } from '../data/routes'

export default function CommunityForm({ type, title, onBack }) {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [details, setDetails] = useState('')
  const [message, setMessage] = useState('')

  function save(entry) {
    try {
      const list = JSON.parse(localStorage.getItem('rotakamba-community') || '[]')
      list.push({ type, ...entry, date: new Date().toISOString() })
      localStorage.setItem('rotakamba-community', JSON.stringify(list))
      setMessage('Guardado neste dispositivo.')
    } catch {
      setMessage('Não foi possível guardar.')
    }
  }

  function send() {
    if (!from.trim() || !to.trim()) {
      setMessage('Preenche a partida e o destino.')
      return
    }
    save({ from, to, details })
  }

  return (
    <main className="shared-trip-page">
      <header className="shared-trip-header">
        <button type="button" className="shared-trip-back" onClick={onBack}>Voltar</button>
        <div>
          <span className="eyebrow">ROTAKAMBA</span>
          <h1>{title}</h1>
        </div>
      </header>

      <section className="shared-trip-content">
        <div className="shared-trip-form">
          {type === 'validate' ? (
            routes.map((route) => (
              <div key={route.id}>
                <p><strong>{route.from} - {route.to}</strong> ({route.fare} Kz, {route.time} min)</p>
                <button type="button" className="shared-trip-continue" onClick={() => save({ routeId: route.id })}>
                  Confirmar rota
                </button>
              </div>
            ))
          ) : (
            <>
              <label>Partida<input value={from} onChange={(e) => setFrom(e.target.value)} /></label>
              <label>Destino<input value={to} onChange={(e) => setTo(e.target.value)} /></label>
              <label>Detalhes<textarea rows={3} value={details} onChange={(e) => setDetails(e.target.value)} /></label>
              <button type="button" className="shared-trip-continue" onClick={send}>Enviar</button>
            </>
          )}
          <p role="status">{message}</p>
        </div>
      </section>
    </main>
  )
}
