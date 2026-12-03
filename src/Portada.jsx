import { useEffect, useState } from 'react'
import { cargarTodos, formatearFecha, nombreSesion } from './datos.js'

export default function Portada() {
  const [plenos, setPlenos] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    cargarTodos().then(setPlenos).catch((e) => setError(e.message))
  }, [])

  return (
    <>
      <section className="intro">
        <h1>Qué se decide en el Ayuntamiento de Don Benito</h1>
        <p>
          Cada mes, el pleno municipal vota normas, gastos y obras que afectan a la ciudad. Aquí tienes un resumen claro de
          cada sesión: qué se votó, cómo salió y qué se preguntó al gobierno.
        </p>
      </section>

      <h2 className="seccion-titulo">Plenos</h2>
      {error && <p className="aviso aviso-error">{error}</p>}
      {!plenos && !error && <p className="cargando">Cargando…</p>}
      {plenos && plenos.length === 0 && <p>Todavía no hay plenos publicados.</p>}

      <ul className="lista-plenos">
        {plenos?.map((p) => {
          const votados = p.puntos.filter((pt) => pt.votacion).length
          return (
            <li key={p.id}>
              <a href={`#/pleno/${p.id}`} className="tarjeta tarjeta-enlace">
                <div className="tarjeta-meta">
                  <span>{nombreSesion(p.tipo)}</span>
                  {p.estado_revision === 'borrador' && <span className="etiqueta etiqueta-borrador">Borrador</span>}
                </div>
                <h3>{formatearFecha(p.fecha)}</h3>
                <p className="tarjeta-resumen">{p.resumen_general}</p>
                <p className="tarjeta-datos">
                  {p.puntos.length} puntos · {votados} votaciones · {p.ruegos_y_preguntas?.length ?? 0} ruegos y preguntas
                </p>
              </a>
            </li>
          )
        })}
      </ul>
    </>
  )
}
