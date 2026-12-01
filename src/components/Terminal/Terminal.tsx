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
        </div>
      </div>
    </section>
  )
}

export default Terminal