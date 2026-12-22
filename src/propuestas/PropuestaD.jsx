import { useEffect, useState } from 'react'
import './propuesta-d.css'
import { useDatosPortada, NOMBRES_SECCION, diaYMes, useFuentes, dato } from './comun.js'

// Propuesta D · "En vivo": los colores de las redes (B) + las preguntas como botones (C)
// + cifras que se mueven al entrar, como los vídeos animados.
const PREGUNTAS = [
  ['¿Quién gobierna Don Benito?', 'quien-gobierna-don-benito'],
  ['¿Cuánto cobran los concejales?', 'sueldos-concejales-don-benito'],
  ['¿Qué es un pleno?', 'que-es-un-pleno'],
  ['¿Qué me toca si tengo 18?', 'pleno-18-anos'],
]

function Contador({ hasta }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(hasta)
    let inicio
    let id
    const paso = (t) => {
      inicio ??= t
      const p = Math.min(1, (t - inicio) / 1100)
      setN(Math.round(hasta * (1 - (1 - p) ** 3)))
      if (p < 1) id = requestAnimationFrame(paso)
    }
    id = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(id)
  }, [hasta])
  return n
}

export default function PropuestaD() {
  useFuentes('family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700')
  const { ultimo, articulos, cifras } = useDatosPortada()
  const recientes = articulos.slice(0, 6)
  const pct = (cifras.unanimes / Math.max(1, cifras.votados)) * 100

  return (
    <div className="pd">
      <header className="pd-cab">
        <div className="pd-ancho pd-cab-fila">
          <a href="#/" className="pd-marca"><span />Política de cerca</a>
          <nav><a href="#/plenos">Plenos</a><a href="#/explica">Entiende</a><a href="#/actualidad">Actualidad</a></nav>
        </div>
      </header>

      <section className="pd-hero">
        <div className="pd-ancho pd-hero-rejilla">
          <div>
            <p className="pd-lugar">Don Benito</p>
            <h1>¿Qué se decide en tu pueblo y cómo te afecta?</h1>
            <p className="pd-sub">Los plenos del Ayuntamiento, explicados claro y sin tomar partido.</p>
            <ul className="pd-preguntas">
              {PREGUNTAS.map(([t, s]) => <li key={s}><a href={`#/articulo/${s}`}>{t}<span>→</span></a></li>)}
            </ul>
          </div>
          {ultimo && (
            <a href={`#/pleno/${ultimo.id}`} className="pd-panel">
              <p className="pd-panel-tit">Último pleno · {diaYMes(ultimo.fecha)}</p>
              <div className="pd-grande"><Contador hasta={cifras.unanimes} /><small> de {cifras.votados}</small></div>
              <p className="pd-grande-txt">votaciones salieron por unanimidad</p>
              <div className="pd-barra"><span style={{ '--w': `${pct}%` }} /></div>
              <div className="pd-mini">
                <div><strong><Contador hasta={cifras.puntos} /></strong>puntos</div>
                <div><strong><Contador hasta={cifras.preguntas} /></strong>preguntas al gobierno</div>
              </div>
              <span className="pd-panel-ir">Ver qué se votó →</span>
            </a>
          )}
        </div>
      </section>

      <main className="pd-ancho">
        <h2 className="pd-h2">Lo último, en un dato</h2>
        <div className="pd-rejilla">
          {recientes.map((a, i) => {
            const [num, txt] = dato(a)
            return (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className={`pd-tarjeta pd-t${i % 3}`}>
                <span className="pd-sec">{NOMBRES_SECCION[a.seccion]}</span>
                <span className={num.length > 5 ? 'pd-num pd-largo' : 'pd-num'}>{num}</span>
                <span className="pd-num-txt">{txt}</span>
                <h3>{a.titulo}</h3>
                <span className="pd-leer">Leer · {a.minutos} min</span>
              </a>
            )
          })}
        </div>
        <a href="#/explica" className="pd-todos">Ver todos los artículos →</a>
      </main>

      <section className="pd-redes">
        <div className="pd-ancho pd-redes-fila">
          <div>
            <h2>Cada pleno, en 30 segundos</h2>
            <p>Vídeos y carruseles en Instagram y TikTok. Y aquí, el artículo completo.</p>
          </div>
          <p className="pd-usuario">@politicadecerca.db</p>
        </div>
      </section>

      <footer className="pd-pie pd-ancho">
        <p>Proyecto personal e independiente hecho en Don Benito. Los resúmenes se contrastan con el acta oficial del Ayuntamiento.</p>
        <nav><a href="#/acerca">Sobre el proyecto</a><a href="#/plenos">Todos los plenos</a></nav>
      </footer>
    </div>
  )
}
