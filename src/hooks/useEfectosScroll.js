import { useEffect } from "react";
import { PASOS } from "../data/contenido";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Efectos de la landing: aparición al bajar, celular que gira, quinceañera que sube,
// portafolio horizontal y chat del proceso. Respeta "reducir movimiento" del sistema.
export default function useEfectosScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("ver"); io.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".rev").forEach((el) => io.observe(el));

    const $ = (id) => document.getElementById(id);
    const tel = $("telefono"), escena = $("escena"), gig = $("gigante");
    const quince = gig?.querySelector(".quince");
    const port = $("portafolio"), tren = $("tren"), hprog = $("hprog");
    const pro = $("proceso"), escribe = $("escribe"), chip = $("paso-chip");
    const msgs = [...document.querySelectorAll("#wa-chat .msg")];
    const pasosL = document.querySelectorAll("#pasos-l li");

    const chat = (p) => {
      const k = Math.floor(p * (msgs.length + 1));
      msgs.forEach((m, i) => m.classList.toggle("vis", i < k));
      const sig = msgs[k];
      escribe?.classList.toggle("vis", !!sig && !sig.classList.contains("yo") && p > 0);
      const paso = k > 0 ? Number(msgs[Math.min(k, msgs.length) - 1].dataset.paso) : 1;
      pasosL.forEach((li, i) => li.classList.toggle("on", i === paso - 1));
      if (chip) chip.textContent = `Paso ${paso} · ${PASOS[paso - 1].t}`;
    };

    const frame = () => {
      const vh = window.innerHeight;
      if (tel && escena) {
        const r = escena.getBoundingClientRect();
        tel.style.setProperty("--p", clamp(1 - (r.top + r.height * 0.5) / vh).toFixed(3));
      }
      if (quince) {
        const g = gig.getBoundingClientRect();
        quince.style.setProperty("--q", clamp((g.top + g.height) / (vh + g.height)).toFixed(3));
      }
      if (port && tren && window.innerWidth > 860) {
        const pr = port.getBoundingClientRect();
        const h = clamp(-pr.top / (pr.height - vh));
        tren.style.transform = `translateX(${-h * Math.max(0, tren.scrollWidth - window.innerWidth + 40)}px)`;
        hprog?.style.setProperty("--h", h.toFixed(3));
      }
      if (pro) {
        const c = pro.getBoundingClientRect();
        chat(clamp((-c.top + vh * 0.15) / (c.height - vh * 0.85)));
      }
    };

    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };

    if (reduce) {
      chat(1);
      escribe?.classList.remove("vis");
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", frame);
      frame();
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", frame);
      cancelAnimationFrame(raf);
    };
  }, []);
}
