import { HORARIO, TIKTOK, wa } from "../../data/contenido";

export default function Cierre() {
  return (
    <section className="cierre oscuro">
      <div className="wrap">
        <span className="kicker rev">¿Empezamos?</span>
        <p className="pregunta rev d1">¿Tienes una <span className="serif">fecha especial</span> o un negocio que mostrar?</p>
        <a className="hablemos rev d2" href={wa("Hola, quiero cotizar")} target="_blank" rel="noopener" aria-label="Hablemos por WhatsApp">
          Hablemos<sup>↗</sup>
        </a>
        <p className="sub rev d3">Cuéntame tu idea por WhatsApp. Atiendo de {HORARIO.toLowerCase()}.</p>
        <div className="rev d3 botones-cierre">
          <a className="btn btn-oro" href={wa("Hola, quiero cotizar")} target="_blank" rel="noopener">Escríbeme por WhatsApp <span className="flecha">→</span></a>
          <a className="btn btn-linea" href={TIKTOK} target="_blank" rel="noopener">Ver mi TikTok</a>
        </div>
        <footer>
          <div className="pie-f">
            <a href="#inicio" className="marca"><img src="/assets/img/logo-id.png" alt="" width="36" height="36" />Innovate Design</a>
            <nav>
              <a href="#servicios">Servicios</a><a href="#portafolio">Portafolio</a><a href="#precios">Precios</a>
              <a href={TIKTOK} target="_blank" rel="noopener">TikTok @innovatedesign5</a>
            </nav>
            <span>Lima, Perú · © 2026</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
