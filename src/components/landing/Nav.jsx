import { useState } from "react";
import { wa } from "../../data/contenido";

const enlaces = [
  ["#servicios", "Servicios"],
  ["#portafolio", "Portafolio"],
  ["#proceso", "Proceso"],
  ["#precios", "Precios"],
  ["#preguntas", "Preguntas"],
];

export default function Nav() {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="nav">
      <a href="#inicio" className="marca" aria-label="Innovate Design, inicio">
        <img src="/assets/img/logo-id.png" alt="Logo de Innovate Design" width="40" height="40" />
        Innovate Design
      </a>
      <nav className={`links${abierto ? " abierto" : ""}`} id="links">
        {enlaces.map(([href, txt]) => (
          <a key={href} href={href} onClick={() => setAbierto(false)}>{txt}</a>
        ))}
      </nav>
      <a className="btn btn-oro" href={wa("Hola, quiero cotizar")} target="_blank" rel="noopener">Cotizar</a>
      <button className="hamb" aria-label="Abrir menú" aria-expanded={abierto} aria-controls="links" onClick={() => setAbierto(!abierto)}>
        <span></span><span></span><span></span>
      </button>
    </header>
  );
}
