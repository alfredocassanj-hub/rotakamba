export default function RouteCard({ route }) {
  return (
    <article className="route-card">
      <div className="route-card-header">
        <span className="route-mode">{route.mode}</span>
        <span className="route-status">{route.status}</span>
      </div>

      <div className="route-card-destinations">
        <div>
          <small>PARTIDA</small>
          <strong>{route.from}</strong>
        </div>

        <span className="route-arrow">→</span>

        <div>
          <small>DESTINO</small>
          <strong>{route.to}</strong>
        </div>
      </div>

      <div className="route-card-details">
        <p><strong>Letreiro:</strong> {route.sign}</p>
        <p><strong>Paragens:</strong> {route.stops.join(' · ')}</p>
      </div>

      <div className="route-card-footer">
        <span>{route.fare.toLocaleString('pt-PT')} Kz</span>
        <span>{route.time} min</span>
        <span>
          {route.transfers === 0
            ? 'Sem transbordo'
            : `${route.transfers} transbordo(s)`}
        </span>
      </div>
    </article>
  )
}
