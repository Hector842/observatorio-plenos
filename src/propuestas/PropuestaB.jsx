import './propuesta-b.css'
import Hemiciclo from '../Hemiciclo.jsx'
import { useDatosPortada, NOMBRES_SECCION, fechaCorta, diaYMes, useFuentes } from './comun.js'

// Propuesta B · "En datos": misma identidad que Instagram y TikTok (verde azulado, negro y crema).
// Cifras grandes y gráficos en lugar de iconos.
export default function PropuestaB() {
  useFuentes('family=Archivo:wght@700;800&family=Inter:wght@400;600;700')
  const { ultimo, articulos, cifras } = useDatosPortada()
  const destacados = articulos.slice(0, 3)
  const mas = articulos.slice(3, 9)

  return (
    <div className="pb">
      <header className="pb-cabecera">
        <div className="pb-ancho pb-cabecera-fila">
          <a href="#/" className="pb-marca"><span className="pb-marca-punto" />Política de cerca</a>
          <nav className="pb-nav">
            <a href="#/plenos">Plenos</a>
            <a href="#/explica">Entiende</a>
            <a href="#/actualidad">Actualidad</a>
          </nav>
        </div>
      </header>

      <section className="pb-hero">
        <div className="pb-ancho pb-hero-rejilla">
          <div>
            <p className="pb-etiqueta">Don Benito · política municipal</p>
            <h1>Lo que se vota en tu ayuntamiento, <span>en cifras y sin rodeos.</span></h1>
            <p className="pb-hero-texto">Cada pleno, resumido y contrastado con el acta oficial. Sin tomar partido.</p>
            <div className="pb-botones">
              {ultimo && <a href={`#/pleno/${ultimo.id}`} className="pb-boton">Ver el último pleno</a>}
              <a href="#/articulo/quien-gobierna-don-benito" className="pb-boton pb-boton-sec">¿Quién gobierna?</a>
            </div>
          </div>
          <div className="pb-hemiciclo">
            <Hemiciclo grupos={[{ nombre: 'PSOE', escanos: 9 }, { nombre: 'Siempre Don Benito', escanos: 7 }, { nombre: 'PP', escanos: 5 }]} marcaMayoria={false} leyenda={false} />
            <p><strong>21</strong> concejales deciden por los vecinos de Don Benito</p>
          </div>
        </div>
      </section>

      {ultimo && (
        <section className="pb-pleno">
          <div className="pb-ancho">
            <div className="pb-pleno-cabecera">
              <h2>Pleno del {diaYMes(ultimo.fecha)}</h2>
              <a href={`#/pleno/${ultimo.id}`}>Resumen completo →</a>
            </div>
            <div className="pb-cifras">
              <div><strong>{cifras.puntos}</strong><span>puntos en el orden del día</span></div>
              <div><strong>{cifras.votados}</strong><span>votaciones</span></div>
              <div><strong>{cifras.unanimes}<small>/{cifras.votados}</small></strong><span>aprobadas por unanimidad</span></div>
              <div><strong>{cifras.preguntas}</strong><span>preguntas al gobierno</span></div>
            </div>
            <div className="pb-barra" aria-hidden="true">
              <span style={{ width: `${(cifras.unanimes / Math.max(1, cifras.votados)) * 100}%` }}>Unanimidad</span>
              <span>Mayoría</span>
            </div>
          </div>
        </section>
      )}

      <main className="pb-ancho">
        <section className="pb-bloque">
          <h2 className="pb-titulo-bloque">Lo último</h2>
          <div className="pb-destacados">
            {destacados.map((a, i) => (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className={`pb-tarjeta pb-tono-${i}`}>
                <span className="pb-tarjeta-sec">{NOMBRES_SECCION[a.seccion]}</span>
                <h3>{a.titulo}</h3>
                <p>{a.resumen}</p>
                <span className="pb-tarjeta-pie">{fechaCorta(a.fecha)} · {a.minutos} min</span>
              </a>
            ))}
          </div>
        </section>

        <section className="pb-bloque">
          <h2 className="pb-titulo-bloque">Más para entenderlo</h2>
          <ul className="pb-lista">
            {mas.map((a) => (
              <li key={a.slug}>
                <a href={`#/articulo/${a.slug}`}>
                  <span className="pb-lista-sec">{NOMBRES_SECCION[a.seccion]}</span>
                  <strong>{a.titulo}</strong>
                  <span className="pb-flecha">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="pb-pie">
        <div className="pb-ancho pb-pie-fila">
          <div>
            <p className="pb-marca"><span className="pb-marca-punto" />Política de cerca</p>
            <p>Proyecto independiente. Resúmenes contrastados con el acta oficial del Ayuntamiento de Don Benito.</p>
          </div>
          <p className="pb-redes">Síguelo en Instagram y TikTok<br /><strong>@politicadecerca.db</strong></p>
        </div>
      </footer>
    </div>
  )
}
