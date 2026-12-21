import './propuesta-a.css'
import { useDatosPortada, NOMBRES_SECCION, fechaCorta, fechaLarga, diaYMes, useFuentes } from './comun.js'

// Propuesta A · "El diario": portada de periódico local. Tipografía grande, filetes finos, sin iconos.
export default function PropuestaA() {
  useFuentes('family=Playfair+Display:wght@700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&family=Inter:wght@500;600;700;800')
  const { ultimo, articulos, cifras } = useDatosPortada()
  const [principal, ...resto] = articulos
  const secundarias = resto.slice(0, 2)
  const lista = resto.slice(2, 7)
  const vistos = new Set([principal, ...secundarias, ...lista].filter(Boolean).map((a) => a.slug))
  const porSeccion = ['plenos', 'explica', 'actualidad'].map((id) => ({ id, items: articulos.filter((a) => a.seccion === id && !vistos.has(a.slug)).slice(0, 3) }))

  return (
    <div className="pa">
      <header className="pa-cabecera">
        <div className="pa-ancho pa-franja">
          <span className="pa-fecha">{fechaLarga()}</span>
          <span>Don Benito · Extremadura</span>
        </div>
        <div className="pa-ancho">
          <a href="#/" className="pa-cabecera-nombre">Política de cerca</a>
          <p className="pa-lema">La política, explicada claro y desde Don Benito</p>
        </div>
        <nav className="pa-ancho pa-nav">
          <a href="#/plenos">Plenos</a>
          <a href="#/explica">Entiende la política</a>
          <a href="#/actualidad">Actualidad</a>
          <a href="#/acerca">Sobre el proyecto</a>
        </nav>
      </header>

      <main className="pa-ancho">
        <section className="pa-apertura">
          {principal && (
            <a href={`#/articulo/${principal.slug}`} className="pa-principal">
              <span className="pa-antetitulo">{NOMBRES_SECCION[principal.seccion]}</span>
              <h1>{principal.titulo}</h1>
              <p className="pa-entradilla">{principal.resumen}</p>
              <p className="pa-firma">Por Héctor Montero · {fechaCorta(principal.fecha)} · {principal.minutos} min</p>
            </a>
          )}
          <aside className="pa-lateral">
            {ultimo && (
              <a href={`#/pleno/${ultimo.id}`} className="pa-pleno">
                <span className="pa-antetitulo">Último pleno</span>
                <p className="pa-pleno-fecha">{diaYMes(ultimo.fecha)}</p>
                <div className="pa-pleno-cifras">
                  <div><strong>{cifras.votados}</strong><span>votaciones</span></div>
                  <div><strong>{cifras.unanimes}</strong><span>por unanimidad</span></div>
                  <div><strong>{cifras.preguntas}</strong><span>preguntas al gobierno</span></div>
                </div>
                <span className="pa-leer">Leer el resumen completo</span>
              </a>
            )}
            {secundarias.map((a) => (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className="pa-secundaria">
                <span className="pa-antetitulo">{NOMBRES_SECCION[a.seccion]}</span>
                <h2>{a.titulo}</h2>
              </a>
            ))}
          </aside>
        </section>

        <section className="pa-banda">
          <h2 className="pa-rotulo">También en Política de cerca</h2>
          <ol className="pa-lista">
            {lista.map((a, i) => (
              <li key={a.slug}>
                <a href={`#/articulo/${a.slug}`}>
                  <span className="pa-num">{i + 1}</span>
                  <span>
                    <strong>{a.titulo}</strong>
                    <em>{NOMBRES_SECCION[a.seccion]} · {a.minutos} min</em>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="pa-columnas">
          {porSeccion.filter((s) => s.items.length > 0).map((s) => (
            <div key={s.id} className="pa-columna">
              <h2 className="pa-rotulo"><a href={`#/${s.id}`}>{NOMBRES_SECCION[s.id]}</a></h2>
              {s.items.map((a) => (
                <a key={a.slug} href={`#/articulo/${a.slug}`} className="pa-titular">
                  <h3>{a.titulo}</h3>
                  <p>{a.resumen}</p>
                </a>
              ))}
            </div>
          ))}
        </section>
      </main>

      <footer className="pa-pie">
        <div className="pa-ancho">
          <p className="pa-pie-nombre">Política de cerca</p>
          <p>Proyecto personal e independiente. No milito en ningún partido. Los resúmenes de plenos se contrastan con el acta oficial del Ayuntamiento.</p>
          <p>Instagram y TikTok: <strong>@politicadecerca.db</strong></p>
        </div>
      </footer>
    </div>
  )
}
