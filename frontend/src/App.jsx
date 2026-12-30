import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import translations from './i18n/translations'
import SharedTrip from './components/SharedTrip'
import Header from './components/layout/Header'
import BottomNavigation from './components/layout/BottomNavigation'
import { routes } from './data/routes'
import RouteCard from './components/routes/RouteCard'
import CommunityForm from './components/CommunityForm'
import './styles/global.css'

function FlyTo({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) map.flyTo(position, 15)
  }, [map, position])
  return position ? <Marker position={position} /> : null
}

export default function App() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [foundRoutes, setFoundRoutes] = useState([])
  const [activeTab, setActiveTab] = useState('inicio')
  const [showSharedTrip, setShowSharedTrip] = useState(() => new URLSearchParams(location.search).has('viagem'))
  const [userPosition, setUserPosition] = useState(null)
  const [communityScreen, setCommunityScreen] = useState(null)

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('rotakamba-language')
    return ['pt', 'en', 'fr'].includes(saved) ? saved : 'pt'
  })

  const t = translations[language]

  useEffect(() => {
    localStorage.setItem('rotakamba-language', language)
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    if (foundRoutes.length > 0) {
      document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [foundRoutes])

  function locateMe() {
    if (!navigator.geolocation) {
      alert('Este navegador não suporta localização.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserPosition([coords.latitude, coords.longitude])
        document.getElementById('rotas')?.scrollIntoView({ behavior: 'smooth' })
      },
      () => alert('Não foi possível obter a tua localização.')
    )
  }

  function showAllRoutes() {
    setFoundRoutes([...routes])
  }

  function searchRoute() {
    if (!origin.trim() && !destination.trim()) {
      showAllRoutes()
      return
    }

    const normalize = (value) =>
      value.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

    // aceita qualquer paragem, pela ordem do percurso
    const results = routes.filter((route) => {
      const stops = route.stops.map(normalize)
      const start = origin.trim() ? stops.findIndex((x) => x.includes(normalize(origin))) : 0
      return start >= 0 && stops.some((x, i) => i >= start && x.includes(normalize(destination)))
    })

    setFoundRoutes(results)

    if (results.length === 0) {
      alert(
        language === 'pt'
          ? 'Não encontrámos um percurso correspondente.'
          : language === 'en'
            ? 'No matching route was found.'
            : 'Aucun itinéraire correspondant trouvé.'
      )
    }
  }

  function navigateTo(tab, section) {
    setActiveTab(tab)
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
  }

  function openCommunityAction(action) {
    window.scrollTo(0, 0)
    if (action === t.shareTrip) {
      setShowSharedTrip(true)
      return
    }
    const type = action === t.validateRoute ? 'validate' : action === t.requestRoute ? 'request' : 'contribute'
    setCommunityScreen({ type, title: action })
  }

  if (communityScreen) {
    return <CommunityForm {...communityScreen} onBack={() => setCommunityScreen(null)} />
  }

  if (showSharedTrip) {
    return <SharedTrip onBack={() => setShowSharedTrip(false)} />
  }

  return (
    <main className="app">
      <datalist id="locais">
        {[...new Set(routes.flatMap((r) => r.stops))].map((stop) => <option key={stop} value={stop} />)}
      </datalist>
      <Header language={language} setLanguage={setLanguage} t={t} onLocate={locateMe} />

      <section className="hero" id="explorar">
        <div className="hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>
            {t.heroTitle}<br />
            <span>{t.heroSubtitle}</span>
          </h1>
          <p>{t.heroDescription}</p>

          <div className="search-panel desktop-search">
            <label>
              <span>{t.origin}</span>
              <input list="locais" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder={t.originPlaceholder} />
            </label>
            <div className="search-divider">&#8595;</div>
            <label>
              <span>{t.destination}</span>
              <input list="locais" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder={t.destinationPlaceholder} />
            </label>
            <button className="search-button" onClick={searchRoute}>
              {t.findRoute} &#8594;
            </button>

            <button type="button" className="search-button" onClick={showAllRoutes}>
              <span>Ver todas as rotas</span>
            </button>
          </div>

          {foundRoutes.length > 0 && (
            <section className="route-results" id="resultados">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">ROTAS DISPONÍVEIS</span>
                  <h2>Percursos encontrados</h2>
                  <p>Informações disponíveis na comunidade RotaKamba.</p>
                </div>
                <span className="map-status">{foundRoutes.length} percurso(s)</span>
              </div>
              <div className="route-results-list">
                {foundRoutes.map((route) => (
                  <RouteCard key={route.id} route={route} />
                ))}
              </div>
            </section>
          )}

          <div className="hero-note">
            <span>&#10003;</span> {t.discoverRoutes}
            <span>&#10003;</span> {t.community}
          </div>
        </div>
      </section>

      <section className="map-section" id="rotas">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.exploreCity}</span>
            <h2>{t.luandaMap}</h2>
            <p>{t.mapDescription}</p>
          </div>
          <span className="map-status">{t.mapInteractive}</span>
        </div>

        <div className="map-container">
          <MapContainer center={[-8.839, 13.289]} zoom={12} scrollWheelZoom={true} className="luanda-map">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FlyTo position={userPosition} />
            <Marker position={[-8.839, 13.289]}>
              <Popup>{t.exploreLuanda}</Popup>
            </Marker>
          </MapContainer>

          <div className="map-overlay">
            <span className="map-overlay-icon">&#128205;</span>
            <div>
              <strong>{t.exploreLuanda}</strong>
              <small>{t.mapBase}</small>
            </div>
          </div>

          <div className="mobile-route-panel">
            <div className="panel-handle"></div>
            <div className="mobile-panel-heading">
              <div>
                <span className="eyebrow">{t.planJourney}</span>
                <h2>{t.whereTo}</h2>
              </div>
              <span className="panel-map-icon">&#8982;</span>
            </div>

            <div className="mobile-search-fields">
              <label className="mobile-input-row">
                <span className="origin-dot"></span>
                <input list="locais" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder={t.whereAreYou} aria-label={t.origin} />
              </label>
              <div className="mobile-input-connector"></div>
              <label className="mobile-input-row">
                <span className="destination-pin"></span>
                <input list="locais" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder={t.whereToGo} aria-label={t.destination} />
              </label>
            </div>

            <button className="mobile-search-button" onClick={searchRoute}>
              <span>{t.findRoute}</span>
              <span>&#8594;</span>
            </button>

            <button type="button" className="mobile-search-button" onClick={showAllRoutes}>
              <span>Ver todas as rotas</span>
            </button>

            <div className="mobile-panel-note">
              <span>&#128652;</span>
              <span>{t.transportMessage}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="sobre">
        <div className="feature-card" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => document.getElementById('explorar')?.scrollIntoView({ behavior: 'smooth' })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}>
          <span>&#128506;&#65039;</span>
          <h3>{t.discoverRoutes}</h3>
          <p>{t.discoverDescription}</p>
        </div>
        <div className="feature-card" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => document.getElementById('rotas')?.scrollIntoView({ behavior: 'smooth' })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}>
          <span>&#128656;</span>
          <h3>{t.vehicles}</h3>
          <p>{t.vehiclesDescription}</p>
        </div>
        <div className="feature-card" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => document.getElementById('comunidade')?.scrollIntoView({ behavior: 'smooth' })} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}>
          <span>&#128101;</span>
          <h3>{t.community}</h3>
          <p>{t.communityDescription}</p>
        </div>
      </section>

      <section className="community-section" id="comunidade">
        <div className="community-heading">
          <span className="eyebrow">{t.community}</span>
          <h2>{t.communityTitle}</h2>
          <p>{t.communitySubtitle}</p>
        </div>

        <div className="community-grid">
          <button className="community-card" onClick={() => openCommunityAction(t.shareTrip)}>
            <span className="community-icon">&#128205;</span>
            <h3>{t.shareTrip}</h3>
            <p>{t.shareTripDescription}</p>
            <span className="community-link">&#8594;</span>
          </button>
          <button className="community-card" onClick={() => openCommunityAction(t.contributeRoute)}>
            <span className="community-icon">&#128506;&#65039;</span>
            <h3>{t.contributeRoute}</h3>
            <p>{t.contributeDescription}</p>
            <span className="community-link">&#8594;</span>
          </button>
          <button className="community-card" onClick={() => openCommunityAction(t.requestRoute)}>
            <span className="community-icon">&#128172;</span>
            <h3>{t.requestRoute}</h3>
            <p>{t.requestDescription}</p>
            <span className="community-link">&#8594;</span>
          </button>
          <button className="community-card" onClick={() => openCommunityAction(t.validateRoute)}>
            <span className="community-icon">&#10003;</span>
            <h3>{t.validateRoute}</h3>
            <p>{t.validateDescription}</p>
            <span className="community-link">&#8594;</span>
          </button>
        </div>
      </section>

      <footer>
        <strong>RotaKamba</strong>
        <span>{t.tagline}</span>
        <small>&copy; 2026 RotaKamba — {t.footer}</small>
      </footer>

      <BottomNavigation
        activeTab={activeTab}
        onNavigate={(tab) => {
          const sections = {
            inicio: 'explorar',
            explorar: 'rotas',
            rotas: foundRoutes.length > 0 ? 'resultados' : 'rotas',
            comunidade: 'comunidade'
          }
          if (tab === 'rotas' && foundRoutes.length === 0) showAllRoutes()
          navigateTo(tab, sections[tab])
        }}
      />
    </main>
  )
}


