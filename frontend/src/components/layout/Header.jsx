export default function Header({ language, setLanguage, t, onLocate }) {
  return (
    <header className="topbar">
      <a className="brand" href="#explorar">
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
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t.language}
          >
            <option value="pt">PT</option>
            <option value="en">EN</option>
            <option value="fr">FR</option>
          </select>
        </label>

        <button type="button" className="location-button" onClick={onLocate}>
          📍 {t.location}
        </button>
      </div>
    </header>
  )
}
