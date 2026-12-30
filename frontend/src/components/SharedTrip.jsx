import { useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents
} from 'react-leaflet'
import L from 'leaflet'

function DestinationSelector({ position, onSelect }) {
  useMapEvents({
    click(event) {
      onSelect([
        event.latlng.lat,
        event.latlng.lng
      ])
    }
  })

  return position ? (
    <Marker position={position}>
      <Popup>Destino seleccionado</Popup>
    </Marker>
  ) : null
}

export default function SharedTrip({ onBack }) {
  const [placeName, setPlaceName] = useState('')
  const [reference, setReference] = useState('')
  const [position, setPosition] = useState(null)

  function continueTrip() {
    if (!placeName.trim()) {
      alert('Indica o nome do destino.')
      return
    }

    if (!position) {
      alert('Selecciona o destino no mapa.')
      return
    }

    alert(
      `Destino: ${placeName}\n` +
      `Referência: ${reference}\n` +
      `Latitude: ${position[0]}\n` +
      `Longitude: ${position[1]}`
    )
  }

  return (
    <main className="shared-trip-page">
      <header className="shared-trip-header">
        <button
          className="shared-trip-back"
          onClick={onBack}
        >
          ← Voltar
        </button>

        <div>
          <span className="eyebrow">ROTAKAMBA</span>
          <h1>Partilhar viagem</h1>
          <p>
            Ajuda alguém a encontrar o caminho até ao teu destino.
          </p>
        </div>
      </header>

      <section className="shared-trip-content">
        <div className="shared-trip-form">
          <div className="shared-trip-step">
            <span>1</span>
            <div>
              <h2>Onde fica o destino?</h2>
              <p>
                Identifica o local que pretendes partilhar.
              </p>
            </div>
          </div>

          <label>
            Nome do destino
            <input
              type="text"
              value={placeName}
              onChange={(event) => setPlaceName(event.target.value)}
              placeholder="Ex.: Minha casa, Igreja, Escritório..."
            />
          </label>

          <label>
            Referência do local
            <textarea
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              placeholder="Ex.: Golf 2, perto dos Bombeiros..."
              rows={3}
            />
          </label>

          <div className="destination-coordinate">
            <span>📍</span>
            <div>
              <strong>Localização no mapa</strong>
              <small>
                {position
                  ? `${position[0].toFixed(5)}, ${position[1].toFixed(5)}`
                  : 'Clica no mapa para marcar o destino.'}
              </small>
            </div>
          </div>

          <button
            className="shared-trip-continue"
            onClick={continueTrip}
          >
            Continuar para o convite →
          </button>
        </div>

        <div className="shared-trip-map">
          <div className="shared-trip-map-heading">
            <strong>Selecciona o destino</strong>
            <span>Luanda, Angola</span>
          </div>

          <MapContainer
            center={[-8.839, 13.289]}
            zoom={12}
            scrollWheelZoom={true}
            className="shared-trip-leaflet"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <DestinationSelector
              position={position}
              onSelect={setPosition}
            />
          </MapContainer>

          <div className="shared-trip-map-hint">
            Toca no mapa para escolher o ponto exacto.
          </div>
        </div>
      </section>
    </main>
  )
}
