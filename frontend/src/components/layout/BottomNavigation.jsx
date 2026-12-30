const navigationItems = [
  { id: 'inicio', label: 'Início', icon: '⌂' },
  { id: 'explorar', label: 'Explorar', icon: '⌖' },
  { id: 'rotas', label: 'Rotas', icon: '⇄' },
  { id: 'comunidade', label: 'Comunidade', icon: '♧' }
]

export default function BottomNavigation({ activeTab, onNavigate }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Navegação principal">
      {navigationItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={activeTab === item.id ? 'active' : ''}
          onClick={() => onNavigate(item.id)}
        >
          <span>{item.icon}</span>
          <small>{item.label}</small>
        </button>
      ))}
    </nav>
  )
}
