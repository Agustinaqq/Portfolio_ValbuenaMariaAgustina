import React, { useState } from 'react';

export default function Contacto() {
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    alert(`¡Gracias! Simulación de envío con el correo: ${email}`);
    setEmail('');
    setMensaje('');
  };

  return (
    <section id="contacto" className="contacto-section">
      <h2>Contacto</h2>
      <p>¿Tenés alguna duda o propuesta? Dejame tu mensaje.</p>
      
      <form onSubmit={manejarEnvio} className="contacto-form">
        <input 
          type="email" 
          placeholder="Tu correo electrónico" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <textarea 
          placeholder="Escribí tu mensaje acá..." 
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          required
        ></textarea>
        <button type="submit">Enviar Mensaje</button>
      </form>
    </section>
  );
}