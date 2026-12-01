// Franja de texto en movimiento. Las palabras en "cursiva" van en Cormorant.
export default function Marquee({ items, inversa = false }) {
  const fila = [...items, ...items];
  return (
    <div className={`marquee${inversa ? " inversa" : ""}`} aria-hidden="true">
      <div className="pista">
        {fila.map((it, i) => (
          <span key={i}>{it.cursiva ? <em>{it.t}</em> : it.t}</span>
        ))}
      </div>
    </div>
  );
}
