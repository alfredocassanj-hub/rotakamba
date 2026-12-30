import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, useMapEvents } from 'react-leaflet'
import PlaceInput from './PlaceInput'
import { api, configured, meters } from '../trip'

function MapControl({ center, onSelect }) {
  const map = useMap()
  useEffect(() => { if (center) map.setView(center, 16) }, [map, center?.[0], center?.[1]])
  useMapEvents({ click: (e) => onSelect?.([e.latlng.lat, e.latlng.lng]) })
  return null
}

export default function SharedTrip({ onBack }) {
  const linkId = new URLSearchParams(location.search).get('viagem')
  const [id, setId] = useState(linkId || localStorage.getItem('rotakamba-trip'))
  const guest = Boolean(linkId)
  const [name, setName] = useState('')
  const [reference, setReference] = useState('')
  const [dest, setDest] = useState(null)
  const [focus, setFocus] = useState(null)
  const [trip, setTrip] = useState(null)
  const [going, setGoing] = useState(false)
  const [message, setMessage] = useState('')
  const audio = useRef(null)
  const alerted = useRef(false)

  // o som só funciona se for activado num clique
  function enableSound() {
    audio.current ||= new (window.AudioContext || window.webkitAudioContext)()
    audio.current.resume()
  }

  function arrived() {
    if (alerted.current) return
    alerted.current = true
    navigator.vibrate?.([500, 200, 500, 200, 800])
    const ctx = audio.current
    if (ctx) {
      const osc = ctx.createOscillator()
      osc.frequency.value = 880
      osc.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 1.5)
    }
    setMessage('Chegada ao destino!')
  }

  // ler a viagem de 5 em 5 segundos
  useEffect(() => {
    if (!id || !configured) return
    const load = () => api(id).then((data) => {
      setTrip(data)
      if (!data) setMessage('Esta partilha terminou ou não existe.')
      else if (data.arrived) arrived()
    }).catch(() => setMessage('Sem ligação. A tentar de novo...'))
    load()
    const timer = setInterval(load, 5000)
    return () => clearInterval(timer)
  }, [id])

  // convidado: enviar a posição enquanto viaja
  useEffect(() => {
    if (!going || !trip?.dest) return
    let last = 0
    let lock
    navigator.wakeLock?.request('screen').then((l) => { lock = l }).catch(() => {})
    const watch = navigator.geolocation.watchPosition(({ coords }) => {
      const pos = [coords.latitude, coords.longitude]
      const done = coords.accuracy < 150 && meters(pos, trip.dest) < 100
      if (!done && Date.now() - last < 5000) return
      last = Date.now()
      api(id, 'PATCH', { pos, arrived: done, at: last }).catch(() => {})
      setFocus(pos)
      if (done) { arrived(); setGoing(false) }
    }, () => { setMessage('Activa a localização no telemóvel.'); setGoing(false) }, { enableHighAccuracy: true })
    return () => { navigator.geolocation.clearWatch(watch); lock?.release() }
  }, [going, trip?.dest?.[0], trip?.dest?.[1]])

  async function create() {
    if (!name.trim() || !dest) return setMessage('Escreve o destino e marca o ponto no mapa.')
    if (!configured) return setMessage('O acompanhamento ainda não está configurado (falta VITE_FIREBASE_URL).')
    enableSound()
    const newId = crypto.randomUUID()
    try {
      await api(newId, 'PUT', { name, reference, dest })
      localStorage.setItem('rotakamba-trip', newId)
      setId(newId)
      setMessage('Link criado. Envia-o a quem vai viajar.')
    } catch { setMessage('Não foi possível criar o link.') }
  }

  async function share() {
    const url = `${location.origin}/?viagem=${id}`
    const text = `Segue para ${trip?.name}${trip?.reference ? ' (' + trip.reference + ')' : ''}. Abre no RotaKamba:`
    try {
      if (navigator.share) await navigator.share({ text, url })
      else { await navigator.clipboard.writeText(`${text} ${url}`); setMessage('Link copiado.') }
    } catch { /* cancelado */ }
  }

  function end() {
    setGoing(false)
    if (id) api(id, 'DELETE').catch(() => {})
    localStorage.removeItem('rotakamba-trip')
    setId(null); setTrip(null); setDest(null); setMessage('Partilha terminada.')
    alerted.current = false
    if (guest) { history.replaceState(null, '', '/'); onBack() }
  }

  const target = trip?.dest || dest
  const person = trip?.pos
  const button = (text, onClick) => <button type="button" className="shared-trip-continue" onClick={onClick}>{text}</button>

  return (
    <main className="shared-trip-page">
      <header className="shared-trip-header">
        <button type="button" className="shared-trip-back" onClick={() => { if (guest) history.replaceState(null, '', '/'); onBack() }}>Voltar</button>
        <div><h1>{guest ? 'Viagem partilhada' : 'Partilhar viagem'}</h1></div>
      </header>

      <section className="shared-trip-content">
        <div className="shared-trip-form">
          {!id && (
            <>
              <PlaceInput label="Destino" value={name} onChange={setName} placeholder="Começa a escrever..."
                onPick={(p) => { setName(p.name); setDest(p.position); setFocus(p.position) }} />
              <PlaceInput label="Não aparece? Indica um ponto de referência" value={reference} onChange={setReference}
                placeholder="Ex.: perto do Kero do Golf 2"
                onPick={(p) => { setReference('Perto de ' + p.name); setDest(p.position); setFocus(p.position) }} />
              <p>Toca no mapa para marcar o ponto exacto.</p>
              {button('Criar link', create)}
            </>
          )}
          {trip && (
            <>
              <h2>{trip.name}</h2>
              <p>{trip.reference}</p>
              <p>{person ? `Faltam cerca de ${Math.round(meters(person, trip.dest))} m` : 'A viagem ainda não começou.'}</p>
              {person && <p>Última posição: {new Date(trip.at).toLocaleTimeString('pt-PT')}</p>}
              {guest ? (
                <>
                  <p>Ao começar, quem te enviou o link vê a tua localização. Mantém a app aberta.</p>
                  {!going && !trip.arrived && button('Começar viagem e partilhar', () => { enableSound(); setGoing(true) })}
                </>
              ) : button('Enviar link', share)}
              {button(guest ? 'Parar de partilhar' : 'Terminar partilha', end)}
            </>
          )}
          <p role="alert"><strong>{message}</strong></p>
        </div>

        <div className="shared-trip-map">
          <MapContainer center={[-8.839, 13.289]} zoom={12} className="shared-trip-leaflet">
            <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapControl center={person || focus || trip?.dest} onSelect={id ? undefined : setDest} />
            {target && <CircleMarker center={target} radius={11} pathOptions={{ color: '#d62828' }}><Popup>Destino</Popup></CircleMarker>}
            {person && <CircleMarker center={person} radius={9} pathOptions={{ color: '#1565c0', fillOpacity: 0.8 }}><Popup>Posição actual</Popup></CircleMarker>}
          </MapContainer>
        </div>
      </section>
    </main>
  )
}
