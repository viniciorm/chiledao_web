"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

const journey = [
  {
    number: "01",
    place: "Atacama",
    action: "Explorar",
    title: "La innovación comienza con una pregunta.",
    text: "Exploramos nuevas tecnologías y desafíos reales para abrir posibilidades donde antes no las había.",
    image: "/assets/hero-atacama.png",
  },
  {
    number: "02",
    place: "Rapa Nui",
    action: "Compartir",
    title: "El conocimiento crece cuando se comparte.",
    text: "Construimos comunidad, identidad y colaboración respetuosa con los territorios.",
    image: "/assets/journey-rapa-nui.png",
  },
  {
    number: "03",
    place: "Zona central",
    action: "Conectar",
    title: "Las soluciones nacen cuando conectamos capacidades.",
    text: "Acercamos talento, universidades, pymes, instituciones y comunidades para crear valor en conjunto.",
    image: "/assets/journey-zona-central.png",
  },
  {
    number: "04",
    place: "Sur",
    action: "Crear",
    title: "Transformamos conocimiento en acción.",
    text: "Formación, experimentación y prototipos convierten las ideas en soluciones que se pueden probar.",
    image: "/assets/journey-sur.png",
  },
  {
    number: "05",
    place: "Patagonia",
    action: "Descentralizar",
    title: "El talento no depende de la distancia.",
    text: "Impulsamos oportunidades y redes más allá de los centros tradicionales de innovación.",
    image: "/assets/journey-patagonia.png",
  },
  {
    number: "06",
    place: "Antártica",
    action: "Proyectar",
    title: "Cooperamos para enfrentar los desafíos del futuro.",
    text: "Ciencia, sostenibilidad y tecnología orientadas a un futuro que se construye con mirada de largo plazo.",
    image: "/assets/journey-antartica.png",
  },
];

const workLines = [
  {
    number: "01",
    title: "Formación tecnológica",
    text: "Programas y experiencias para aprender haciendo en inteligencia artificial, software y tecnologías descentralizadas.",
  },
  {
    number: "02",
    title: "Innovación abierta",
    text: "Hackathons y desafíos que conectan capacidades diversas para prototipar respuestas a problemas reales.",
  },
  {
    number: "03",
    title: "Divulgación",
    text: "Conversaciones, contenidos y encuentros que vuelven accesible el conocimiento tecnológico.",
  },
  {
    number: "04",
    title: "Transferencia tecnológica",
    text: "Puentes entre comunidad, academia, organizaciones y empresas para llevar conocimiento a la práctica.",
  },
];

const trajectory = [
  {
    date: "SEP—OCT 2025",
    title: "Campus On Chain",
    text: "Ciclo formativo en Hub Providencia sobre contratos inteligentes, Solidity y Python.",
    proof: "Con el respaldo de Fundación Campus On Chain",
  },
  {
    date: "OCT 2025",
    title: "Hackathon Web3 Chile",
    text: "24 horas de colaboración y prototipado con apoyo operativo de la comunidad ChileDAO.",
    proof: "Encuentro de innovación abierta",
  },
  {
    date: "2025",
    title: "BlockCamp",
    text: "Tres días de construcción de proyectos junto al Centro de Innovación FING USACH.",
    proof: "Con el respaldo de Centro de Innovación FING USACH",
  },
  {
    date: "MAR 2026",
    title: "Vendimia Tech × ChileDAO",
    text: "Encuentro Chile–Argentina realizado en Open Beauchef para conectar comunidades y talento.",
    proof: "Con el respaldo de Vendimia Tech",
  },
  {
    date: "MAY 2026",
    title: "Dev3pack Global Hackathon Hub Chile",
    text: "Mentoría y prototipos con IA y blockchain junto a estudiantes y mujeres del ecosistema.",
    proof: "Con el respaldo de Dev3pack y MBA USACH",
  },
];

const roles = [
  {
    id: "persona",
    label: "Soy persona",
    title: "Aprende, crea y aporta desde tu experiencia.",
    text: "Súmate a la conversación, participa en encuentros y encuentra espacios para colaborar en proyectos.",
    cta: "Entrar a Discord",
    href: "https://discord.gg/sUpWey4U",
  },
  {
    id: "organizacion",
    label: "Represento una organización",
    title: "Conectemos capacidades para un desafío común.",
    text: "Podemos explorar formación, innovación abierta, transferencia tecnológica o colaboración institucional.",
    cta: "Conversemos",
    href: "https://linktr.ee/web3chile",
  },
  {
    id: "apoyo",
    label: "Quiero apoyar",
    title: "Ayuda a ampliar el alcance de la comunidad.",
    text: "Comparte redes, conocimiento, mentoría, espacios o recursos para habilitar nuevas oportunidades.",
    cta: "Unirme a WhatsApp",
    href: "https://chat.whatsapp.com/IU38ZwHD8MIFMrB11WbNxt",
  },
];

const faqs = [
  [
    "¿Qué es ChileDAO?",
    "Una comunidad tecnológica chilena que conecta personas, proyectos e instituciones para aprender, experimentar y construir soluciones colaborativas.",
  ],
  [
    "¿ChileDAO ya es una cooperativa?",
    "Estamos en proceso de conformación como cooperativa tecnológica. Esa forma organizacional busca sostener participación, colaboración y beneficios compartidos en el tiempo.",
  ],
  [
    "¿Necesito experiencia técnica para participar?",
    "No. Hay espacio para perfiles técnicos, creativos, educativos, institucionales, productivos y comunitarios. La diversidad de capacidades es parte del modelo.",
  ],
  [
    "¿El recorrido representa actividades realizadas en cada territorio?",
    "No. Es una narrativa conceptual que recorre la diversidad geográfica de Chile para expresar una forma de explorar, compartir, conectar, crear, descentralizar y proyectar.",
  ],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(roles[0]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="ChileDAO — Inicio">
          <span className="brand-crop brand-crop-dark">
            <img src="/assets/chiledao-logo-dark.png" alt="ChileDAO" />
          </span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
        <nav id="site-nav" className={menuOpen ? "nav is-open" : "nav"} aria-label="Navegación principal">
          <a href="#proposito" onClick={closeMenu}>Propósito</a>
          <a href="#recorrido" onClick={closeMenu}>Recorrido</a>
          <a href="#trayectoria" onClick={closeMenu}>Trayectoria</a>
          <a href="#cooperativa" onClick={closeMenu}>Cooperativa</a>
          <a className="nav-accent" href="#participa" onClick={closeMenu}>Participa</a>
        </nav>
      </header>

      <section id="inicio" className="hero" aria-labelledby="hero-title">
        <img className="hero-media" src="/assets/hero-atacama.png" alt="Paisaje nocturno conceptual del desierto de Atacama" />
        <div className="hero-shade" />
        <div className="hero-content shell">
          <p className="eyebrow">Comunidad tecnológica en proceso de conformación cooperativa</p>
          <h1 id="hero-title">Conectamos talento y tecnología para transformar Chile.</h1>
          <p className="hero-copy">
            Reunimos personas, proyectos e instituciones para impulsar formación, innovación abierta y soluciones colaborativas mediante inteligencia artificial, software y tecnologías descentralizadas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proposito">Conoce ChileDAO</a>
            <a className="text-link" href="#participa">Quiero participar</a>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">01</div>
        <div className="hero-footer shell" aria-hidden="true">
          <span>Tecnología · Cooperación · Impacto</span>
          <span>Desplaza para explorar</span>
        </div>
      </section>

      <section id="proposito" className="purpose section-light">
        <div className="shell two-column">
          <div>
            <p className="section-kicker">Qué es ChileDAO</p>
            <h2>Una red para convertir conocimiento en capacidad compartida.</h2>
          </div>
          <div className="purpose-copy">
            <p>
              ChileDAO conecta comunidad, academia, organizaciones y empresas para aprender, experimentar y construir soluciones tecnológicas con sentido público y productivo.
            </p>
            <p>
              Estamos avanzando hacia una cooperativa tecnológica: una estructura que permita organizar capacidades, sostener proyectos y distribuir valor de forma participativa.
            </p>
          </div>
        </div>
        <div className="shell work-grid">
          {workLines.map((line) => (
            <article className="work-item" key={line.number}>
              <span>{line.number}</span>
              <h3>{line.title}</h3>
              <p>{line.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="recorrido" className="journey-intro section-navy">
        <div className="shell">
          <p className="section-kicker red">Un recorrido conceptual</p>
          <h2>Chile es diverso, extenso y lleno de desafíos.</h2>
          <p>La tecnología puede conectarnos para construir soluciones en conjunto.</p>
        </div>
      </section>

      <section className="journey" aria-label="Recorrido conceptual por Chile">
        {journey.map((stop) => (
          <article className="journey-stop" key={stop.place}>
            <img src={stop.image} alt={`Paisaje conceptual de ${stop.place}`} />
            <div className="journey-shade" />
            <div className="journey-content shell">
              <div className="journey-meta">
                <span>{stop.number}</span>
                <p>{stop.place}</p>
              </div>
              <div className="journey-copy">
                <p className="eyebrow">{stop.action}</p>
                <h3>{stop.title}</h3>
                <p>{stop.text}</p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section id="trayectoria" className="trajectory section-light">
        <div className="shell section-heading">
          <p className="section-kicker">Trayectoria</p>
          <h2>Aprendizajes que ya están en movimiento.</h2>
          <p>Experiencias realizadas junto a comunidades, instituciones y equipos que han respaldado el trabajo de ChileDAO.</p>
        </div>
        <div className="shell timeline">
          {trajectory.map((item) => (
            <article key={item.title} className="timeline-item">
              <p className="timeline-date">{item.date}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <small>{item.proof}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="network section-white" aria-labelledby="network-title">
        <div className="shell network-grid">
          <div>
            <p className="section-kicker">Red de colaboración</p>
            <h2 id="network-title">Construir futuro es un trabajo colectivo.</h2>
          </div>
          <div className="support-list" aria-label="Organizaciones que han respaldado actividades de ChileDAO">
            <span>Centro de Innovación FING USACH</span>
            <span>MBA USACH</span>
            <span>Fundación Campus On Chain</span>
            <span>Dev3pack</span>
            <span>Vendimia Tech</span>
          </div>
        </div>
      </section>

      <section id="cooperativa" className="cooperative section-red">
        <div className="shell cooperative-grid">
          <div>
            <p className="section-kicker dark">Modelo cooperativo</p>
            <h2>Una organización para colaborar, decidir y crecer en conjunto.</h2>
          </div>
          <div>
            <p>
              La conformación cooperativa busca darle continuidad a la comunidad: articular servicios, proyectos y oportunidades con una gobernanza participativa y una mirada de largo plazo.
            </p>
            <div className="principles">
              <span>Participación</span>
              <span>Transparencia</span>
              <span>Valor compartido</span>
            </div>
          </div>
        </div>
      </section>

      <section id="participa" className="participate section-navy">
        <div className="shell section-heading inverse">
          <p className="section-kicker red">Participa</p>
          <h2>¿Cómo quieres conectar con ChileDAO?</h2>
          <p>Elige el punto de entrada que mejor representa lo que buscas hoy.</p>
        </div>
        <div className="shell participation-grid">
          <div className="role-tabs" role="tablist" aria-label="Formas de participar">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={activeRole.id === role.id}
                className={activeRole.id === role.id ? "role-tab is-active" : "role-tab"}
                onClick={() => setActiveRole(role)}
              >
                {role.label}
              </button>
            ))}
          </div>
          <div className="role-panel" role="tabpanel">
            <p className="eyebrow">Tu próximo paso</p>
            <h3>{activeRole.title}</h3>
            <p>{activeRole.text}</p>
            <a className="button button-primary" href={activeRole.href} target="_blank" rel="noreferrer">
              {activeRole.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="faq section-light" aria-labelledby="faq-title">
        <div className="shell faq-grid">
          <div>
            <p className="section-kicker">Preguntas frecuentes</p>
            <h2 id="faq-title">Lo esencial, sin vueltas.</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <span className="brand-crop brand-crop-dark">
              <img src="/assets/chiledao-logo-dark.png" alt="ChileDAO" />
            </span>
            <p>Tecnología, cooperación e impacto desde Chile.</p>
          </div>
          <div className="footer-links">
            <a href="https://discord.gg/sUpWey4U" target="_blank" rel="noreferrer">Discord</a>
            <a href="https://chat.whatsapp.com/IU38ZwHD8MIFMrB11WbNxt" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="https://linktr.ee/web3chile" target="_blank" rel="noreferrer">Todos los enlaces</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>ChileDAO · Comunidad tecnológica en proceso de conformación cooperativa</span>
          <span>Chile</span>
        </div>
      </footer>
    </main>
  );
}
