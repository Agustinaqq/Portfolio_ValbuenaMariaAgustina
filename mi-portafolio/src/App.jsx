import React from 'react';
import Hero from './components/Hero';
import './App.css';

function App() {
  const misProyectos = [
    {
      id: 1,
      titulo: "API Backend & Documentación: Turnos Médicos",
      descripcion: "Desarrollo del backend para un sistema de gestión de turnos médicos, enfocado en el diseño de la API y su correcta documentación para la integración con el frontend.",
      tecnologia: "Node.js / Express",
      link: "https://github.com/Agustinaqq/backend_api_y_doc_turnosmedicos"
    },
    {
      id: 2,
      titulo: "Sistema de Base de Datos: Fábrica de Maniquíes",
      descripcion: "Diseño lógico y físico de una base de datos relacional para controlar el inventario, producción y ventas de una fábrica de maniquíes.",
      tecnologia: "SQL / Relational DB",
      link: "https://github.com/Agustinaqq/Fabrica_de_Maniquies-BD"
    },
    {
      id: 3,
      titulo: "Sistema de Gestión Web (MVC)",
      descripcion: "Colaboración en el desarrollo de una plataforma web de gestión aplicando Programación Orientada a Objetos y el patrón arquitectónico Modelo-Vista-Controlador (MVC).",
      tecnologia: "POO / Web / MVC",
      link: "https://github.com/danpinn24/Sistema_Gestionweb"
    }
  ];

  const manejarEnvio = (e) => {
    e.preventDefault();
    alert("¡Mensaje enviado con éxito! (Simulación)");
  };

  // OBJETO DE ESTILOS BLINDADOS (Estilo IA integrado)
  const s = {
    layout: {
      backgroundColor: '#060608',
      color: '#f4f4f5',
      fontFamily: 'system-ui, sans-serif',
      minHeight: '100vh',
      // Cuadrícula digital de IA directa en el fondo
      backgroundImage: 'linear-gradient(rgba(0, 242, 254, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.03) 1px, transparent 1px)',
      backgroundSize: '30px 30px',
    },
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      background: 'rgba(6, 6, 8, 0.95)',
      borderBottom: '1px solid rgba(0, 242, 254, 0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    },
    logo: { color: '#00f2fe', fontWeight: 'bold', fontSize: '1.2rem', letterSpacing: '2px' },
    navLinks: { display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0 },
    link: { color: '#94a3b8', textDecoration: 'none', fontSize: '0.95rem' },
    section: { padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' },
    title: { textAlign: 'center', color: '#ffffff', fontSize: '1.8rem', marginBottom: '30px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' },
    card: {
      background: 'rgba(22, 22, 29, 0.7)',
      border: '1px solid rgba(0, 242, 254, 0.15)',
      padding: '25px',
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    },
    cardTitle: { color: '#ffffff', margin: '0 0 10px 0', fontSize: '1.2rem' },
    cardDesc: { color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '15px' },
    tech: { color: '#00f2fe', fontSize: '0.8rem', background: 'rgba(0, 242, 254, 0.1)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '15px' },
    pLink: { color: '#ffffff', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' },
    categoryTitle: { color: '#00f2fe', margin: '0 0 15px 0', fontSize: '1.2rem', borderBottom: '1px solid rgba(0, 242, 254, 0.15)', paddingBottom: '5px' },
    tags: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
    tag: { background: 'rgba(0, 242, 254, 0.06)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem' },
    form: { background: 'rgba(22, 22, 29, 0.7)', border: '1px solid rgba(0, 242, 254, 0.15)', padding: '35px', borderRadius: '12px', maxWidth: '500px', margin: '0 auto' },
    fg: { marginBottom: '25px', display: 'flex', flexDirection: 'column' },
    label: { color: '#00f2fe', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' },
    input: { background: 'transparent', border: 'none', borderBottom: '2px solid rgba(0, 242, 254, 0.2)', color: '#f4f4f5', padding: '8px 5px', outline: 'none', fontFamily: 'monospace', fontSize: '1rem' },
    fBtn: { width: '100%', background: 'transparent', border: '1px solid #00f2fe', color: '#00f2fe', padding: '12px', fontWeight: 'bold', textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '1px' },
    footer: { textAlign: 'center', padding: '30px', borderTop: '1px solid rgba(0, 242, 254, 0.15)', marginTop: '40px', color: '#94a3b8', fontSize: '0.85rem' }
  };

  return (
    <div style={s.layout}>
      {/* Navbar */}
      <nav style={s.nav}>
        <div style={s.logo}>MAV</div>
        <ul style={s.navLinks}>
          <li><a href="#inicio" style={s.link}>Inicio</a></li>
          <li><a href="#habilidades" style={s.link}>Habilidades</a></li>
          <li><a href="#proyectos" style={s.link}>Proyectos</a></li>
          <li><a href="#contacto" style={s.link}>Contacto</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <Hero />

      {/* Habilidades */}
      <section id="habilidades" style={s.section}>
        <h2 style={s.title}>Habilidades Técnicas</h2>
        <div style={s.grid}>
          <div style={s.card}>
            <h3 style={s.categoryTitle}>Backend & BD</h3>
            <div style={s.tags}>
              <span style={s.tag}>Node.js</span>
              <span style={s.tag}>Express</span>
              <span style={s.tag}>SQL</span>
              <span style={s.tag}>Bases de Datos</span>
            </div>
          </div>
          <div style={s.card}>
            <h3 style={s.categoryTitle}>Frontend</h3>
            <div style={s.tags}>
              <span style={s.tag}>React</span>
              <span style={s.tag}>JavaScript</span>
              <span style={s.tag}>HTML5 / CSS3</span>
            </div>
          </div>
          <div style={s.card}>
            <h3 style={s.categoryTitle}>Herramientas</h3>
            <div style={s.tags}>
              <span style={s.tag}>Git / GitHub</span>
              <span style={s.tag}>POO / MVC</span>
              <span style={s.tag}>WSL (Linux)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" style={s.section}>
        <h2 style={s.title}>Proyectos Destacados</h2>
        <div style={s.grid}>
          {misProyectos.map((p) => (
            <div key={p.id} style={s.card}>
              <div>
                <h3 style={s.cardTitle}>{p.titulo}</h3>
                <p style={s.cardDesc}>{p.descripcion}</p>
              </div>
              <div>
                <span style={s.tech}>{p.tecnologia}</span>
                <a href={p.link} target="_blank" rel="noopener noreferrer" style={s.pLink}>Ver en GitHub →</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contacto Consola */}
      <section id="contacto" style={s.section}>
        <h2 style={s.title}>Contacto</h2>
        <form onSubmit={manejarEnvio} style={s.form}>
          <div style={s.fg}>
            <label style={s.label}>Nombre</label>
            <input type="text" required placeholder="Tu nombre" style={s.input} />
          </div>
          <div style={s.fg}>
            <label style={s.label}>Correo</label>
            <input type="email" required placeholder="tu@correo.com" style={s.input} />
          </div>
          <div style={s.fg}>
            <label style={s.label}>Mensaje</label>
            <input type="text" required placeholder="¿En qué puedo ayudarte?" style={s.input} />
          </div>
          <button type="submit" style={s.fBtn}>Enviar Mensaje</button>
        </form>
      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <p>© 2026 Maria Agustina Valbuena. Hecho con React.</p>
      </footer>
    </div>
  );
}

export default App;