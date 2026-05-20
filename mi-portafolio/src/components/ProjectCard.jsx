import React from 'react';

export default function ProjectCard({ titulo, descripcion, tecnologia, link }) {
  return (
    <div className="project-card">
      <div>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <span className="badge">{tecnologia}</span>
      </div>
      <a href={link} target="_blank" rel="noreferrer" className="project-link">
        Ver código →
      </a>
    </div>
  );
}