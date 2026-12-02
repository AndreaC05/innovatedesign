import { wa } from "../../data/contenido";

const etiquetas = [
  { cls: "izq e1", ico: "✦", t: "Su nombre, detrás de ella", s: "efecto de cine" },
  { cls: "izq e2", ico: "♪", t: "Música de fondo", s: "la que tú elijas" },
  { cls: "der e3", ico: "18", t: "Fecha y lugar en oro", s: "hora, salón y vestimenta" },
  { cls: "der e4", ico: "➤", t: "Llega por WhatsApp", s: "se abre en cualquier celular" },
];

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="wrap">
        <span className="kicker rev">Invitaciones digitales · Páginas web</span>
        <h1 className="rev d1">
          <span className="l">Invitaciones</span>{" "}
          <span className="l"><span className="franja"><span className="serif">de cine</span></span> y webs</span>{" "}
          <span className="l sub serif">con diseño de autor</span>
        </h1>
        <p className="lead rev d2">
          Para tus XV años, tu boda o tu fiesta, y diseño web para que tu negocio se vea profesional en internet. Diseñado a tu medida, desde Lima.
        </p>
        <div className="ctas rev d3">
          <a className="btn btn-oro" href={wa("Hola, quiero información")} target="_blank" rel="noopener">
            Escríbeme por WhatsApp <span className="flecha">→</span>
          </a>
          <a className="btn btn-linea" href="#portafolio">Ver trabajos</a>
        </div>
      </div>
      <div className="escena" id="escena">
        <div className="telefono" id="telefono">
          <video src="/assets/video/hero-xv.mp4" poster="/assets/img/hero-xv-poster.jpg" autoPlay muted loop playsInline
            aria-label="Invitación digital de XV años de ejemplo en un celular" />
        </div>
        {etiquetas.map((e) => (
          <div key={e.t} className={`etq ${e.cls}`}><i>{e.ico}</i><div>{e.t}<small>{e.s}</small></div></div>
        ))}
      </div>
    </section>
  );
}
