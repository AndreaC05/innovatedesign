// Landing de una sola página · rediseño 2026 (maqueta 2 aprobada).
// La versión anterior (React Router + PrimeReact) sigue en la rama main y en src/pages/.
import "./styles/landing.css";

import Nav from "./components/landing/Nav";
import Hero from "./components/landing/Hero";
import Marquee from "./components/landing/Marquee";
import Servicios from "./components/landing/Servicios";
import Gigante from "./components/landing/Gigante";
import Portafolio from "./components/landing/Portafolio";
import Proceso from "./components/landing/Proceso";
import Precios from "./components/landing/Precios";
import Preguntas from "./components/landing/Preguntas";
import Cierre from "./components/landing/Cierre";
import { IconoWhatsApp } from "./components/landing/Iconos";
import useEfectosScroll from "./hooks/useEfectosScroll";
import { wa } from "./data/contenido";

const franja1 = [
  { t: "XV años" }, { t: "bodas", cursiva: true }, { t: "Cumpleaños" }, { t: "baby shower", cursiva: true },
  { t: "Bautizos" }, { t: "landing pages", cursiva: true }, { t: "Páginas web" },
];
const franja2 = [
  { t: "Diseño de autor" }, { t: "hecho en Lima", cursiva: true }, { t: "Invitaciones de cine" }, { t: "webs que venden", cursiva: true },
  { t: "Diseño de autor" }, { t: "hecho en Lima", cursiva: true }, { t: "Invitaciones de cine" }, { t: "webs que venden", cursiva: true },
];

export default function App() {
  useEfectosScroll();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee items={franja1} />
        <Servicios />
        <Gigante />
        <Portafolio />
        <Proceso />
        <Precios />
        <Preguntas />
        <Marquee items={franja2} inversa />
        <Cierre />
      </main>
      <a className="wsp" href={wa("Hola, vengo de tu página web")} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
        <IconoWhatsApp />
      </a>
    </>
  );
}
