import { wa } from "../../data/contenido";
import { IconoCelular, IconoLupa, IconoWhatsApp } from "./Iconos";

export default function Servicios() {
  return (
    <section className="sec" id="servicios">
      <div className="wrap">
        <div className="cabeza">
          <div className="rev">
            <span className="kicker">Servicios</span>
            <h2 className="h2" style={{ marginTop: 16 }}>Para tu <span className="serif">evento</span><br />o tu <span className="serif">negocio</span></h2>
          </div>
          <p className="rev d1">Cada diseño se hace desde cero con tus datos, tus colores y tu estilo. Nada de plantillas repetidas.</p>
        </div>

        <div className="bento">
          <article className="t t-cine rev">
            <video src="/assets/video/bento-tiara.mp4" poster="/assets/img/bento-tiara.jpg" autoPlay muted loop playsInline aria-hidden="true" />
            <span className="tag">Premium</span>
            <h3>Invitación <span className="serif">de cine</span></h3>
            <p>Escenas creadas con IA solo para tu evento: el salón, el vestido, la tiara… y su nombre en oro.</p>
            <a className="btn btn-oro" href={wa("Hola, quiero la invitación de cine")} target="_blank" rel="noopener">La quiero <span className="flecha">→</span></a>
          </article>

          <article className="t t-anim rev d1">
            <span className="tag">Clásica</span>
            <div className="nombre-anim" aria-hidden="true">Isabella<small>Mis XV años</small></div>
            <div><h3>Invitación animada</h3><p>Tus fotos, letras animadas y música.</p></div>
          </article>

          <article className="t t-evt rev d2">
            <h3>Para cada fecha</h3>
            <div className="chips"><span>XV años</span><span>Bodas</span><span>Cumpleaños</span><span>Baby shower</span><span>Bautizos</span></div>
          </article>

          <article className="t t-wsp rev d3">
            <IconoWhatsApp />
            <div><h3>Lista para WhatsApp</h3><p>La compartes en un toque.</p></div>
          </article>

          <article className="t t-web rev">
            <span className="tag">Para negocios</span>
            <h3 style={{ marginTop: 14 }}>Páginas web y landing pages</h3>
            <p>Diseño web a medida para que te encuentren, te conozcan y te escriban.</p>
            <div className="chips"><span>Restaurantes</span><span>Gimnasios</span><span>Spa y estética</span><span>Tiendas</span></div>
            <div className="laptop"><img src="/assets/img/demopaginaestetica.jpg" alt="Página web de ejemplo para un centro de estética" loading="lazy" /></div>
          </article>

          <article className="t t-cel rev d1">
            <div className="ico"><IconoCelular /></div>
            <h3>Celular y compu</h3><p>Se ve perfecta en cualquier pantalla.</p>
          </article>

          <article className="t t-goo rev d2">
            <div className="ico"><IconoLupa /></div>
            <h3>Lista para Google</h3><p>Preparada para que te encuentren.</p>
          </article>

          <article className="t t-excl rev d3">
            <h3>Diseño <span className="serif">exclusivo</span>, nada de plantillas</h3>
            <p>Tus colores, tu estilo y tu nombre: nadie más tendrá una igual.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
