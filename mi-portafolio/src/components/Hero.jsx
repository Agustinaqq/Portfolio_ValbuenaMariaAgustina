import React from 'react';
// Importamos tu foto real desde la carpeta assets
import fotoPerfil from '../assets/perfil.jpg'; 

export default function Hero() {
  const styles = {
    section: {
      padding: '60px 20px',
      textAlign: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '70vh'
    },
    avatar: {
      width: '140px',
      height: '140px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '3px solid #00f2fe',
      boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
      marginBottom: '20px'
    },
    title: {
      fontSize: '2.4rem',
      color: '#ffffff',
      margin: '10px 0',
      fontWeight: '700',
      lineHeight: '1.2'
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#00f2fe',
      margin: '0 0 20px 0',
      fontWeight: '500',
      letterSpacing: '1px'
    },
    text: {
      maxWidth: '600px',
      margin: '0 auto 30px auto',
      color: '#94a3b8',
      fontSize: '1.05rem',
      lineHeight: '1.6'
    },
    btn: {
      display: 'inline-block',
      border: '1px solid #00f2fe',
      color: '#00f2fe',
      padding: '10px 25px',
      textDecoration: 'none',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      fontSize: '0.9rem',
      borderRadius: '4px'
    }
  };

  return (
    <section id="inicio" style={styles.section}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img 
            src={fotoPerfil} /* <--- Cambiado para que use tu foto cargada */
            alt="Maria Agustina Valbuena" 
            style={styles.avatar}
          />
        </div>
        <h1 style={styles.title}>¡Hola! Soy Maria Agustina Valbuena</h1>
        <h2 style={styles.subtitle}>Desarrolladora de Sistemas & Frontend en formación</h2>
        <p style={styles.text}>
          Bienvenidos a mi primer portafolio en React. Me apasiona resolver 
          problemas lógicos, diseñar bases de datos y transformar ideas en experiencias web interactivas.
        </p>
        <a href="#contacto" style={styles.btn}>Escribime</a>
      </div>
    </section>
  );
}