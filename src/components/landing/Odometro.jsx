import { useEffect, useRef } from "react";

const ALTO = 64; // alto de cada dígito en px (igual que .odo en el CSS)

// Número que rueda como un odómetro. Vuelve a rodar cada vez que cambia "vuelta".
export default function Odometro({ valor, vuelta = 0, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rodar = () => {
      [...el.querySelectorAll(".dig")].forEach((d, i) => {
        const fin = `translateY(${-(20 + Number(valor[i])) * ALTO}px)`;
        if (reduce) { d.style.transform = fin; return; }
        d.style.transition = "none";
        d.style.transform = "translateY(0)";
        void d.offsetHeight;
        d.style.transition = `transform 1.8s cubic-bezier(.2,.8,.2,1) ${i * 0.15}s`;
        d.style.transform = fin;
      });
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { rodar(); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [valor, vuelta]);

  return (
    <span className="odo" ref={ref} style={style} aria-label={valor}>
      {[...valor].map((n, i) => (
        <span className="dig" key={i} aria-hidden="true" style={{ transform: `translateY(${-(20 + Number(n)) * ALTO}px)` }}>
          {Array.from({ length: 30 }, (_, k) => <span key={k}>{k % 10}</span>)}
        </span>
      ))}
    </span>
  );
}
