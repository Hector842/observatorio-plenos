import './propuesta-c.css'
import { useDatosPortada, NOMBRES_SECCION, fechaCorta, diaYMes, useFuentes } from './comun.js'

// Propuesta C · "Pregúntame": la portada empieza por las preguntas que se hace la gente.
// Tono cercano y joven, letra grande, subrayado de rotulador amarillo mostaza.
const PREGUNTAS = [
  { texto: '¿Quién gobierna Don Benito y por qué?', slug: 'quien-gobierna-don-benito' },
  { texto: '¿Cuánto cobran la alcaldesa y los concejales?', slug: 'sueldos-concejales-don-benito' },
  { texto: '¿Qué es un pleno y por qué me importa?', slug: 'que-es-un-pleno' },
  { texto: '¿Cómo se reparten los concejales?', slug: 'como-se-reparten-los-escanos' },
]

export default function PropuestaC() {
  useFuentes('family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Inter:wght@400;600;700;800')
  const { ultimo, articulos, cifras } = useDatosPortada()
  const recientes = articulos.slice(0, 6)

  return (
    <div className="pc">
      <header className="pc-cabecera">
        <div className="pc-ancho pc-cabecera-fila">
          <a href="#/" className="pc-marca">política<br />de cerca<span>.</span></a>
          <nav className="pc-nav">
            <a href="#/plenos">Plenos</a>
            <a href="#/explica">Explicaciones</a>
            <a href="#/actualidad">Actualidad</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="pc-hero pc-ancho">
          <h1>¿Qué se decide en <mark>Don Benito</mark> y cómo te afecta?</h1>
          <p className="pc-hero-texto">Te lo explico claro, sin tecnicismos y sin tomar partido. Elige una pregunta y empieza por ahí.</p>
          <ul className="pc-preguntas">
            {PREGUNTAS.map((p) => (
              <li key={p.slug}><a href={`#/articulo/${p.slug}`}>{p.texto}<span>→</span></a></li>
            ))}
          </ul>
        </section>

        {ultimo && (
          <section className="pc-ancho">
            <a href={`#/pleno/${ultimo.id}`} className="pc-pleno">
              <div className="pc-pleno-texto">
                <span className="pc-chip">Último pleno · {diaYMes(ultimo.fecha)}</span>
                <h2>{cifras.unanimes} de {cifras.votados} votaciones salieron por unanimidad</h2>
                <p>Y hubo {cifras.preguntas} preguntas al gobierno. Te cuento qué se aprobó y qué se discutió, punto por punto.</p>
                <span className="pc-boton">Leer el resumen</span>
              </div>
              <div className="pc-puntos" aria-hidden="true">
                {Array.from({ length: cifras.votados }).map((_, i) => (
                  <span key={i} className={i < cifras.unanimes ? 'lleno' : ''} />
                ))}
              </div>
            </a>
          </section>
        )}

        <section className="pc-ancho pc-bloque">
          <div className="pc-bloque-cabecera">
            <h2>Lo último que he publicado</h2>
          </div>
          <div className="pc-rejilla">
            {recientes.map((a) => (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className={`pc-tarjeta pc-sec-${a.seccion}`}>
                <span className="pc-tarjeta-sec">{NOMBRES_SECCION[a.seccion]}</span>
                <h3>{a.titulo}</h3>
                <span className="pc-tarjeta-pie">{fechaCorta(a.fecha)} · {a.minutos} min</span>
              </a>
            ))}
          </div>
        </section>

        <section className="pc-ancho">
          <div className="pc-redes">
            <div>
              <h2>Un minuto al día en tu móvil</h2>
              <p>Lo más importante de cada pleno, en vídeos y carruseles cortos.</p>
            </div>
            <p className="pc-usuario">@politicadecerca.db<span>Instagram · TikTok</span></p>
          </div>
        </section>
      </main>

      <footer className="pc-pie pc-ancho">
        <p>Política de cerca es un proyecto personal e independiente hecho en Don Benito. Los resúmenes se contrastan con el acta oficial del Ayuntamiento.</p>
        <nav><a href="#/acerca">Sobre el proyecto</a><a href="#/plenos">Todos los plenos</a></nav>
      </footer>
    </div>
  )
}
