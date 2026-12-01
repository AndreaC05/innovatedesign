import { useEffect, useRef, useState } from "react";
import { preguntas, wa } from "../../data/contenido";

const hora = () => new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });

// Preguntas frecuentes como chat: tocas una pregunta y la respuesta llega como mensaje.
export default function Preguntas() {
  const [mensajes, setMensajes] = useState([{ yo: false, t: "¡Hola! 👋 Toca una pregunta de abajo y te respondo.", h: "ahora" }]);
  const [usadas, setUsadas] = useState([]);
  const [escribiendo, setEscribiendo] = useState(false);
  const log = useRef(null);

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [mensajes, escribiendo]);

  const preguntar = (i) => {
    const { q, r } = preguntas[i];
    setUsadas((u) => [...u, i]);
    setMensajes((m) => [...m, { yo: true, t: q, h: hora() }]);
    setEscribiendo(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => { setEscribiendo(false); setMensajes((m) => [...m, { yo: false, t: r, h: hora() }]); }, reduce ? 0 : 1100);
  };

  return (
    <section className="sec" id="preguntas" style={{ paddingTop: 10 }}>
      <div className="wrap faq-grid">
        <div className="izq">
          <span className="kicker rev">Preguntas frecuentes</span>
          <h2 className="h2 rev d1" style={{ marginTop: 16 }}>Pregúntame <span className="serif">lo que quieras</span></h2>
          <p className="rev d2">Toca una pregunta y te respondo al toque, como por WhatsApp. ¿No está la tuya? Escríbeme.</p>
          <a className="btn btn-oro rev d3" href={wa("Hola, tengo una pregunta")} target="_blank" rel="noopener">
            Preguntar por WhatsApp <span className="flecha">→</span>
          </a>
        </div>
        <div className="chatbox rev d1">
          <div className="wa-top"><img src="/assets/img/logo-id.png" alt="" width="38" height="38" /><div><b>Innovate Design</b><small>en línea</small></div></div>
          <div className="log" ref={log} aria-live="polite">
            {mensajes.map((m, i) => <div key={i} className={`msg${m.yo ? " yo" : ""}`}>{m.t}<time>{m.h}</time></div>)}
            {escribiendo && <div className="escribe vis" aria-hidden="true"><i></i><i></i><i></i></div>}
          </div>
          <div className="preguntas">
            <small>Preguntas frecuentes</small>
            {preguntas.map((p, i) => (
              <button key={p.q} className="q" disabled={usadas.includes(i)} onClick={() => preguntar(i)}>{p.q}</button>
            ))}
          </div>
        </div>
      </div>
      {/* Texto plano de las respuestas para Google y lectores de pantalla */}
      <div className="solo-lector">
        {preguntas.map((p) => <div key={p.q}><h3>{p.q}</h3><p>{p.r}</p></div>)}
      </div>
    </section>
  );
}
