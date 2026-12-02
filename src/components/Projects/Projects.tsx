
import './Projects.css'

function Projects() {
  return (
    <section className="projects-section">
      <div className="section-heading">
        <span className="section-label">02 / PROJECTS</span>
        <h2>Meus Projetos</h2>
        <p>
          Alguns projetos que desenvolvi durante minha jornada
          como desenvolvedor.
        </p>
      </div>

      <div className="projects-grid">
        <article className="project-card">
          <div className="project-main">
            <img src="/images/projects/java.png" alt="Java" />
            <div className="project-info">
              <span className="project-number">01</span>
              <h3>Sistema de Academia</h3>
            </div>
          </div>
          <p>
            API REST para gerenciamento de alunos, com validações,
            paginação e integração com PostgreSQL.
          </p>
          <div className="project-technologies">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>PostgreSQL</span>
          </div>
          <a
            className="project-link"
            href="https://github.com/thiago-deones/spring-boot-estudos/tree/master/02-sistemaAcademia"
            target="_blank"
            rel="noopener noreferrer"
          >
            SOURCE CODE ↗
          </a>
        </article>

        <article className="project-card">
          <div className="project-main">
            <img src="/images/projects/books.png" alt="Livros" />
            <div className="project-info">
              <span className="project-number">02</span>
              <h3>Sistema de Livraria</h3>
            </div>
          </div>
          <p>
            Projeto de gerenciamento de livros com foco em regras
            de negócio e testes automatizados.
          </p>
          <div className="project-technologies">
            <span>Java</span>
            <span>JUnit</span>
            <span>Mockito</span>
          </div>
                    <a
            className="project-link"
            href="https://github.com/thiago-deones/spring-boot-estudos/tree/master/03-livraria"
            target="_blank"
            rel="noopener noreferrer"
          >
            SOURCE CODE ↗
          </a>
        </article>

        <article className="project-card">
          <div className="project-main">
            <img src="/images/projects/carrinho.png" alt="Carrinho" />
            <div className="project-info">
              <span className="project-number">03</span>
              <h3>Sistema de Pedidos</h3>
            </div>
          </div>
          <p>
            Projeto de estudo para trabalhar com produtos, pedidos,
            itens e status de pedidos.
          </p>
          <div className="project-technologies">
            <span>Java</span>
            <span>Spring Boot</span>
          </div>
          <a
            className="project-link"
            href="https://github.com/thiago-deones/spring-boot-estudos/tree/master/04-pedidos"
            target="_blank"
            rel="noopener noreferrer"
          >
            SOURCE CODE ↗
          </a>
        </article>

        <article className="project-card">
          <div className="project-main">
            <img src="/images/projects/bread.png" alt="Pão" />
            <div className="project-info">
              <span className="project-number">04</span>
              <h3>Panificadora Canário</h3>
            </div>
          </div>
          <p>
            Aplicação web de pedidos online, desenvolvida para
            digitalizar o atendimento de uma padaria.
          </p>
          <div className="project-technologies">
            <span>React</span>
            <span>TypeScript</span>
            <span>Supabase</span>
          </div>
          <a
            className="project-link"
            href="https://github.com/thiago-deones/spring-boot-estudos/tree/master/04-pedidos"
            target="_blank"
            rel="noopener noreferrer"
          >
            SOURCE CODE ↗
          </a>
          <a
            className="project-link"
            href="https://padaria-canario.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LIVE DEMO ↗
          </a>
        </article>
      </div>
    </section>
  )
}

export default Projects
