import { useEffect, useState } from 'react'
import { cargarTodos, formatearFecha } from './datos.js'
import { ARTICULOS } from './articulos.js'
import { SECCIONES, REDES } from './config.js'
import './portada.css'

// Las preguntas de la portada. Cada una lleva al artículo que la responde (el nombre del archivo .md).
const PREGUNTAS = [
  ['¿Quién gobierna Don Benito?', 'quien-gobierna-don-benito'],
  ['¿Cuánto cobran los concejales?', 'sueldos-concejales-don-benito'],
  ['¿Qué es un pleno?', 'que-es-un-pleno'],
  ['¿Qué me toca si tengo 18?', 'pleno-18-anos'],
]

// Número que sube desde 0 al entrar en la página, como en los vídeos.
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

const diaYMes = (iso) => formatearFecha(iso).replace(/ de \d{4}$/, '')
const nombreSeccion = (id) => SECCIONES.find((s) => s.id === id)?.titulo ?? id

export default function Portada() {
  const [plenos, setPlenos] = useState(null)
  useEffect(() => {
    cargarTodos().then(setPlenos).catch(() => setPlenos([]))
  }, [])

  const ultimo = plenos?.[0]
  const votados = ultimo?.puntos.filter((p) => p.votacion) ?? []
  const unanimes = votados.filter((p) => p.votacion.tipo === 'unanimidad').length
  const preguntas = ultimo?.ruegos_y_preguntas?.length ?? 0
  const pct = (unanimes / Math.max(1, votados.length)) * 100

  return (
    <div className="pd">
      <section className="pd-hero">
        <div className="contenedor pd-hero-rejilla">
          <div>
            <p className="pd-lugar">Don Benito</p>
            <h1>¿Qué se decide en tu pueblo y cómo te afecta?</h1>
            <p className="pd-sub">Los plenos del Ayuntamiento, explicados claro y sin tomar partido.</p>
            <ul className="pd-preguntas">
              {PREGUNTAS.map(([t, s]) => (
                <li key={s}><a href={`#/articulo/${s}`}>{t}<span aria-hidden="true">→</span></a></li>
              ))}
            </ul>
          </div>
          {ultimo && (
            <a href={`#/pleno/${ultimo.id}`} className="pd-panel">
              <p className="pd-panel-tit">Último pleno · {diaYMes(ultimo.fecha)}</p>
              {votados.length > 0 ? (
                <>
                  <div className="pd-grande"><Contador hasta={unanimes} /><small> de {votados.length}</small></div>
                  <p className="pd-grande-txt">votaciones salieron por unanimidad</p>
                  <div className="pd-barra"><span style={{ '--w': `${pct}%` }} /></div>
                </>
              ) : (
                <p className="pd-grande-txt">{ultimo.titular ?? ultimo.resumen_general}</p>
              )}
              <div className="pd-mini">
                <div><strong><Contador hasta={ultimo.puntos.length} /></strong>{ultimo.puntos.length === 1 ? 'punto' : 'puntos'}</div>
                {preguntas > 0 && <div><strong><Contador hasta={preguntas} /></strong>preguntas al gobierno</div>}
              </div>
              <span className="pd-panel-ir">{votados.length > 0 ? 'Ver qué se votó' : 'Ver qué se dijo'} →</span>
            </a>
          )}
        </div>
      </section>

      <div className="contenedor">
        <h2 className="pd-h2">Lo último, en un dato</h2>
        <div className="pd-rejilla">
          {ARTICULOS.slice(0, 6).map((a, i) => {
            const num = a.dato || `${a.minutos} min`
            const txt = a.dato ? a.datoTexto : 'de lectura'
            return (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className={`pd-tarjeta pd-t${i % 3}`}>
                <span className="pd-sec">{nombreSeccion(a.seccion)}</span>
                <span className={num.length > 5 ? 'pd-num pd-largo' : 'pd-num'}>{num}</span>
                <span className="pd-num-txt">{txt}</span>
                <h3>{a.titulo}</h3>
                <span className="pd-leer">Leer · {a.minutos} min</span>
              </a>
            )
          })}
        </div>
        <nav className="pd-secciones">
          {SECCIONES.map((s) => <a key={s.id} href={`#${s.ruta}`}>{s.titulo} →</a>)}
        </nav>
      </div>

      <section className="pd-redes">
        <div className="contenedor pd-redes-fila">
          <div>
            <h2>Cada pleno, en 30 segundos</h2>
            <p>Vídeos y carruseles en Instagram, TikTok y Facebook. Y aquí, el artículo completo.</p>
          </div>
          <div className="pd-redes-der">
            <p className="pd-usuario">Síguenos en redes</p>
            <div className="pd-botones-redes">
              {REDES.map((r) => <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
