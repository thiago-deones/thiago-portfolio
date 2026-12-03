import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <p>THIAGO.DEV © 2026</p>

      <nav className="footer-links">
        <a
          href="https://github.com/thiago-deones"
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB ↗
        </a>

        <a
          href="https://www.linkedin.com/in/thiago-deones/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINKEDIN ↗
        </a>

        <a href="mailto:thiago.deones@gmail.com">
          E-MAIL ↗
        </a>
      </nav>

      <span>BUILT WITH CODE & COFFEE</span>
    </footer>
  )
}

export default Footer