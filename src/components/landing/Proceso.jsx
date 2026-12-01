import { chatProceso, PASOS } from "../../data/contenido";

// El avance del chat lo controla useEfectosScroll según el scroll (clases .vis y .on).
export default function Proceso() {
  return (
    <section className="proceso" id="proceso">
      <div className="fijo">
        <div className="wrap pro-grid">
          <div>
            <span className="kicker">Proceso</span>
            <h2 className="h2" style={{ marginTop: 16 }}>Todo empieza con <span className="serif">un mensaje</span></h2>
            <p>Así trabajamos, por WhatsApp y sin complicaciones. Invitación en 1 día, landing en 3 días y web en 1 semana.</p>
            <ol className="pasos-l" id="pasos-l">
              {PASOS.map((p, i) => (
                <li key={p.t} className={i === 0 ? "on" : ""}>
                  <b className="n">{i + 1}</b><div><h3>{p.t}</h3><p>{p.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="wa-wrap">
            <span className="paso-chip" id="paso-chip">Paso 1 · {PASOS[0].t}</span>
            <div className="wa" aria-label="Conversación de ejemplo por WhatsApp">
              <div className="wa-in">
                <div className="wa-top"><img src="/assets/img/logo-id.png" alt="" width="38" height="38" /><div><b>Innovate Design</b><small>en línea</small></div></div>
                <div className="wa-chat" id="wa-chat">
                  {chatProceso.map((m, i) => (
                    <div key={i} className={`msg${m.yo ? " yo" : ""}${m.foto ? " foto" : ""}`} data-paso={m.paso}>
                      {m.foto && <img src={m.foto} alt="" loading="lazy" />}
                      {m.play && <b className="play">▶</b>}
                      {m.foto ? <span>{m.t}</span> : m.t}
                      <time>{m.h}</time>
                    </div>
                  ))}
                  <div className="escribe" id="escribe" aria-hidden="true"><i></i><i></i><i></i></div>
                </div>
                <div className="wa-bar" aria-hidden="true"><span>Escribe un mensaje</span><b>➤</b></div>
              </div>
            </div>
            <span className="ejemplo">Conversación de ejemplo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
