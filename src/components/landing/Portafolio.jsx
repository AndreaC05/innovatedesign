import { portafolio } from "../../data/contenido";

export default function Portafolio() {
  return (
    <section className="portafolio oscuro" id="portafolio">
      <div className="pegado">
        <div className="wrap cabeza">
          <div>
            <span className="kicker">Portafolio</span>
            <h2 className="h2" style={{ marginTop: 16 }}>Mira lo que <span className="serif">puedo crear</span></h2>
          </div>
          <p>Diseños de ejemplo hechos por Innovate Design. Recórrelos uno por uno.</p>
        </div>
        <div className="tren" id="tren">
          <article className="vagon inv">
            <span className="num">Invitación XV</span>
            <video src="/assets/video/xv-isabella.mp4" poster="/assets/img/xv-poster.jpg" controls playsInline preload="none"
              aria-label="Invitación XV de ejemplo, Isabella" />
          </article>
          {portafolio.map((p) => (
            <article className="vagon web" key={p.url}>
              <div className="barra"><i></i><i></i><i></i><small>{p.url.replace("https://", "")}</small></div>
              <div className="pant"><img src={p.img} alt={p.alt} loading="lazy" /></div>
              <div className="info">
                <div><h4>{p.nombre}</h4><small>{p.desc}</small></div>
                <a href={p.url} target="_blank" rel="noopener">Ver demo ↗</a>
              </div>
            </article>
          ))}
        </div>
        <div className="barra-progreso"><i id="hprog"></i></div>
      </div>
    </section>
  );
}
