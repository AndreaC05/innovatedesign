import { useEffect, useRef, useState } from "react";
import { precios, wa } from "../../data/contenido";
import Odometro from "./Odometro";

const pestañas = [
  { id: "invitaciones", txt: "Invitaciones" },
  { id: "webs", txt: "Páginas web" },
];

export default function Precios() {
  const [activa, setActiva] = useState("invitaciones");
  const [vuelta, setVuelta] = useState(0);
  const botones = useRef({});
  const bola = useRef(null);

  // La píldora café se mueve debajo del botón activo
  useEffect(() => {
    const mover = () => {
      const b = botones.current[activa];
      if (b && bola.current) {
        bola.current.style.width = `${b.offsetWidth}px`;
        bola.current.style.transform = `translateX(${b.offsetLeft - 6}px)`;
      }
    };
    mover();
    window.addEventListener("resize", mover);
    return () => window.removeEventListener("resize", mover);
  }, [activa]);

  const cambiar = (id) => { setActiva(id); setVuelta((v) => v + 1); };

  return (
    <section className="sec" id="precios">
      <div className="wrap centro">
        <span className="kicker rev">Precios</span>
        <h2 className="h2 rev d1">Elige lo que <span className="serif">necesitas</span></h2>
        <p className="rev d2">Pago único. Te envío la cotización exacta por WhatsApp.</p>

        <div className="switch rev d3" role="tablist" aria-label="Tipo de servicio">
          <span className="bola" ref={bola}></span>
          {pestañas.map((p) => (
            <button key={p.id} role="tab" id={`s-${p.id}`} aria-selected={activa === p.id} aria-controls={`g-${p.id}`}
              ref={(el) => (botones.current[p.id] = el)} onClick={() => cambiar(p.id)}>
              {p.txt}
            </button>
          ))}
        </div>

        {pestañas.map((p) => (
          <div key={p.id} className={`grupo${activa === p.id ? " on" : ""}`} id={`g-${p.id}`} role="tabpanel" aria-labelledby={`s-${p.id}`}>
            {precios[p.id].map((plan) => (
              <article className={`plan${plan.top ? " top" : ""}`} key={plan.titulo}>
                <span className="tag">{plan.tag}</span>
                <h3>{plan.titulo}</h3>
                <p>{plan.sub}</p>
                <div className="monto">
                  <span className="desde">desde</span><span className="moneda">S/</span>
                  {activa === p.id && <Odometro valor={plan.precio} vuelta={vuelta} style={plan.top ? { color: "var(--oro-claro)" } : undefined} />}
                </div>
                <ul>{plan.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <a className={`btn${plan.top ? " btn-oro" : ""}`} href={wa(plan.msg)} target="_blank" rel="noopener">{plan.cta}</a>
              </article>
            ))}
          </div>
        ))}

        <p className="precio-nota aviso">
          Precios desde. Pago: 50% de adelanto y 50% al entregar.{activa === "webs" && " Dominio y hosting aparte."}
        </p>
      </div>
    </section>
  );
}
