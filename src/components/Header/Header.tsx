import './Header.css'


function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-name">THIAGO.DEV</span>
        <span className="brand-version">v1.0.0</span>
      </div>

      <div className="system-status">
        <span className="status-indicator"></span>
        <span>SYSTEM ONLINE</span>
      </div>
    </header>
  )
}

export default Header