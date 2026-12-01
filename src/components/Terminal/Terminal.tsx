import './Terminal.css';

function Terminal() {
  return (
    <section className="terminal-window">
      <div className="terminal-header">
        <div className="terminal-controls">
          <span className="contro red"></span>
          <span className="contro yellow"></span>
          <span className="contro green"></span>
        </div>

        <div className="terminal-content">
          <p className="terminal-welcome">
            BOOTING PERSONAL PORTFOLIO...
          </p>

          <p className="terminal-success">
            SYSTEM READY
          </p>

          <div className="terminal-prompt">
            <span className="prompt-symbol">&gt;</span>
            <span className="prompt-command">whoami</span>
            <span className="cursor"></span>
          </div>

          <div className="terminal-output">
            <h1>Olá, eu sou Thiago!</h1>

            <p>
              Desenvolvedor em formação, focado em Backend Java
              e construção de soluções através da programação.
            </p>

            <p>
              Explorando tecnologias, desenvolvendo projetos
              e evoluindo um código de cada vez.
            </p>
          </div>
          </div>
      </div>
    </section>
  )
}

export default Terminal