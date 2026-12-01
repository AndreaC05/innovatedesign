import { useEffect, useRef, useState } from "react";
import { portafolio, wa } from "../../data/contenido";

// Carrusel 3D: la tarjeta activa al frente y las demás giradas hacia atrás.
// Se cambia con flechas, puntos, teclado, arrastrando o tocando una tarjeta lateral.
const items = [{ tipo: "inv" }, ...portafolio];

export default function Portafolio() {
  const [activo, setActivo] = useState(0);
  const [ancho, setAncho] = useState(1200);
  const arrastre = useRef(null);
  const n = items.length;
  const ir = (i) => setActivo(Math.max(0, Math.min(n - 1, i)));

  useEffect(() => {
    const medir = () => setAncho(window.innerWidth);
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  // Pausar el video si la tarjeta de la invitación deja de estar al frente
  useEffect(() => {
    if (activo !== 0) document.querySelectorAll("#portafolio video").forEach((v) => v.pause());
  }, [activo]);

  const movil = ancho <= 860;
  const paso = movil ? 0.86 : 0.58; // cuánto se separa cada tarjeta (en fracción de su ancho)
  const giro = movil ? 18 : 34;

  const estilo = (i) => {
    const d = i - activo, a = Math.abs(d);
    return {
      transform: `translateX(calc(-50% + ${d * paso * 100}%)) translateZ(${-a * 160}px) rotateY(${-Math.sign(d) * Math.min(a, 1) * giro}deg) scale(${1 - Math.min(a, 2) * 0.08})`,
      zIndex: 10 - a,
      opacity: a > 2 ? 0 : 1 - a * 0.22,
      pointerEvents: a > 2 ? "none" : "auto",
    };
  };

  const onDown = (e) => { arrastre.current = { x: e.clientX, movio: false }; };
  const onMove = (e) => { if (arrastre.current && Math.abs(e.clientX - arrastre.current.x) > 8) arrastre.current.movio = true; };
  const recienArrastro = useRef(false);
  const onUp = (e) => {
    const a = arrastre.current; arrastre.current = null;
    if (!a) return;
    const dx = e.clientX - a.x;
    if (a.movio) { recienArrastro.current = true; setTimeout(() => (recienArrastro.current = false), 0); }
    if (Math.abs(dx) > 50) ir(activo + (dx < 0 ? 1 : -1));
  };
  // Tocar una tarjeta lateral la trae al frente (sin abrir su enlace). Tras arrastrar, se ignora el clic.
  const tocar = (i, e) => {
    if (recienArrastro.current) { e.preventDefault(); e.stopPropagation(); return; }
    if (i !== activo) { e.preventDefault(); e.stopPropagation(); ir(i); }
  };

  return (
    <section className="portafolio oscuro" id="portafolio">
      <div className="wrap cabeza">
        <div>
          <span className="kicker">Portafolio</span>
          <h2 className="h2" style={{ marginTop: 16 }}>Mira lo que <span className="serif">puedo crear</span></h2>
        </div>
        <p>Diseños de ejemplo hechos por Innovate Design. Desliza o usa las flechas para recorrerlos.</p>
      </div>

      <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label="Portafolio"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") ir(activo + 1); if (e.key === "ArrowLeft") ir(activo - 1); }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={() => (arrastre.current = null)}>
        <div className="escenario">
          {items.map((it, i) => (
            <article key={i} className={`carta${i === activo ? " activa" : ""}`} style={estilo(i)}
              aria-hidden={i !== activo} onClickCapture={(e) => tocar(i, e)}>
              {it.tipo === "inv" ? (
                <div className="carta-inv">
                  <div className="mini-tel">
                    <video src="/assets/video/xv-isabella.mp4" poster="/assets/img/xv-poster.jpg" controls playsInline preload="none"
                      aria-label="Invitación XV de ejemplo, Isabella" />
                  </div>
                  <div className="carta-inv-txt">
                    <span className="num">Invitación XV</span>
                    <h4>“Isabella” — <span className="serif">noche de gala</span></h4>
                    <p>Un salón de palacio, la tiara, el vestido y su nombre en oro. Dale play con sonido.</p>
                    <a className="btn btn-oro" href={wa("Hola, quiero una invitación como la de Isabella")} target="_blank" rel="noopener" tabIndex={i === activo ? 0 : -1}>
                      Quiero una así <span className="flecha">→</span>
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="barra"><i></i><i></i><i></i><small>{it.url.replace("https://", "")}</small></div>
                  <div className="pant"><img src={it.img} alt={it.alt} loading="lazy" draggable="false" /></div>
                  <div className="info">
                    <div><h4>{it.nombre}</h4><small>{it.desc}</small></div>
                    <a href={it.url} target="_blank" rel="noopener" tabIndex={i === activo ? 0 : -1}>Ver demo ↗</a>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>

        <div className="controles">
          <button className="flechita" onClick={() => ir(activo - 1)} disabled={activo === 0} aria-label="Anterior">←</button>
          <div className="puntos">
            {items.map((_, i) => (
              <button key={i} className={i === activo ? "on" : ""} onClick={() => ir(i)} aria-label={`Ver trabajo ${i + 1}`} aria-current={i === activo} />
            ))}
          </div>
          <button className="flechita" onClick={() => ir(activo + 1)} disabled={activo === n - 1} aria-label="Siguiente">→</button>
        </div>
      </div>
    </section>
  );
}
