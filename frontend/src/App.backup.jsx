import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import translations from './i18n/translations'
import SharedTrip from './components/SharedTrip'
import './styles/global.css'

export default function App() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [activeTab, setActiveTab] = useState('inicio')
  const [showSharedTrip, setShowSharedTrip] = useState(false)

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('rotakamba-language')
    return ['pt', 'en', 'fr'].includes(saved) ? saved : 'pt'
  })

  const t = translations[language]

  useEffect(() => {
    localStorage.setItem('rotakamba-language', language)
    document.documentElement.lang = language
  }, [language])

  function searchRoute() {
    if (!origin.trim() || !destination.trim()) {
      alert(t.missingPlaces)
      return
    }

    alert(t.routeComingSoon)
  }

  function navigateTo(tab, section) {
    setActiveTab(tab)
    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  function openCommunityAction(action) {
    if (action === t.shareTrip) {
      setShowSharedTrip(true)
      return
    }

    alert(
      language === 'pt'
        ? `A funcionalidade "${action}" será desenvolvida na próxima etapa.`
        : language === 'en'
          ? `"${action}" will be developed in the next stage.`
          : `"${action}" sera développé lors de la prochaine étape.`
    )
  }

  return (
    <main className="app">

      <header className="topbar">
        <a className="brand" href="#">
          <img
            className="brand-logo"
            src="/rotakamba-icon.png"
            alt="RotaKamba"
          />
          <span>Rota<span>Kamba</span></span>
        </a>

        <nav>
          <a href="#explorar">{t.explore}</a>
          <a href="#rotas">{t.routes}</a>
          <a href="#comunidade">{t.community}</a>
        </nav>

        <div className="header-actions">
          <label className="language-control">
            <span>🌐</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label={t.language}
            >
              <option value="pt">PT</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
            </select>
          </label>

          <button className="location-button">📍 {t.location}</button>
        </div>
      </header>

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
              <input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder={t.originPlaceholder}
              />
            </label>

            <div className="search-divider">↓</div>

            <label>
              <span>{t.destination}</span>
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder={t.destinationPlaceholder}
              />
            </label>

            <button className="search-button" onClick={searchRoute}>
              {t.findRoute} →
            </button>
          </div>

          <div className="hero-note">
            <span>✓</span> {t.discoverRoutes}
            <span>✓</span> {t.community}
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
          <MapContainer
            center={[-8.839, 13.289]}
            zoom={12}
            scrollWheelZoom={true}
            className="luanda-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[-8.839, 13.289]}>
              <Popup>{t.exploreLuanda}</Popup>
            </Marker>
          </MapContainer>

          <div className="map-overlay">
            <span className="map-overlay-icon">📍</span>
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
              <span className="panel-map-icon">⌖</span>
            </div>

            <div className="mobile-search-fields">
              <label className="mobile-input-row">
                <span className="origin-dot"></span>
                <input
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={t.whereAreYou}
                  aria-label={t.origin}
                />
              </label>

              <div className="mobile-input-connector"></div>

              <label className="mobile-input-row">
                <span className="destination-pin"></span>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={t.whereToGo}
                  aria-label={t.destination}
                />
              </label>
            </div>

            <button className="mobile-search-button" onClick={searchRoute}>
              <span>{t.findRoute}</span>
              <span>→</span>
            </button>

            <div className="mobile-panel-note">
              <span>🚌</span>
              <span>{t.transportMessage}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="sobre">
        <div className="feature-card">
          <span>🗺️</span>
          <h3>{t.discoverRoutes}</h3>
          <p>{t.discoverDescription}</p>
        </div>

        <div className="feature-card">
          <span>🚐</span>
          <h3>{t.vehicles}</h3>
          <p>{t.vehiclesDescription}</p>
        </div>

        <div className="feature-card">
          <span>👥</span>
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

          <button
            className="community-card"
            onClick={() => openCommunityAction(t.shareTrip)}
          >
            <span className="community-icon">📍</span>
            <h3>{t.shareTrip}</h3>
            <p>{t.shareTripDescription}</p>
            <span className="community-link">→</span>
          </button>

          <button
            className="community-card"
            onClick={() => openCommunityAction(t.contributeRoute)}
          >
            <span className="community-icon">🗺️</span>
            <h3>{t.contributeRoute}</h3>
            <p>{t.contributeDescription}</p>
            <span className="community-link">→</span>
          </button>

          <button
            className="community-card"
            onClick={() => openCommunityAction(t.requestRoute)}
          >
            <span className="community-icon">💬</span>
            <h3>{t.requestRoute}</h3>
            <p>{t.requestDescription}</p>
            <span className="community-link">→</span>
          </button>

          <button
            className="community-card"
            onClick={() => openCommunityAction(t.validateRoute)}
          >
            <span className="community-icon">✓</span>
            <h3>{t.validateRoute}</h3>
            <p>{t.validateDescription}</p>
            <span className="community-link">→</span>
          </button>

        </div>
      </section>

      <footer>
        <strong>RotaKamba</strong>
        <span>{t.tagline}</span>
        <small>© 2026 RotaKamba — {t.footer}</small>
      </footer>

      <nav className="mobile-bottom-nav" aria-label={t.community}>
        <a
          href="#explorar"
          className={activeTab === 'inicio' ? 'active' : ''}
          onClick={() => setActiveTab('inicio')}
        >
          <span>⌂</span>
          <small>{t.home}</small>
        </a>

        <a
          href="#rotas"
          className={activeTab === 'mapa' ? 'active' : ''}
          onClick={() => setActiveTab('mapa')}
        >
          <span>⌖</span>
          <small>{t.explore}</small>
        </a>

        <a
          href="#rotas"
          className={activeTab === 'rotas' ? 'active' : ''}
          onClick={() => setActiveTab('rotas')}
        >
          <span>⇄</span>
          <small>{t.routes}</small>
        </a>

        <a
          href="#comunidade"
          className={activeTab === 'comunidade' ? 'active' : ''}
          onClick={() => setActiveTab('comunidade')}
        >
          <span>♧</span>
          <small>{t.community}</small>
        </a>
      </nav>

    </main>
  )
}

