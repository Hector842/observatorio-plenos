import { useEffect, useState } from 'react'
import { cargarTodos, formatearFecha, nombreSesion } from './datos.js'
import { SECCIONES } from './config.js'
import { articulosDe } from './articulos.js'
import TarjetaArticulo from './TarjetaArticulo.jsx'

export default function Plenos() {
  const [plenos, setPlenos] = useState(null)
  const [error, setError] = useState(null)
  const info = SECCIONES.find((s) => s.id === 'plenos')

  useEffect(() => {
    cargarTodos().then(setPlenos).catch((e) => setError(e.message))
  }, [])

  return (
    <div className="contenedor pagina">
      <header className="pagina-cabecera">
        <p className="antetitulo">Observatorio de plenos</p>
        <h1>{info.titulo}</h1>
        <p className="hero-texto">
          {info.descripcion} El pleno es la reunión de los 21 concejales del Ayuntamiento. Es donde se aprueban las normas,
          los presupuestos y las obras. <a href="#/articulo/que-es-un-pleno">¿Qué es un pleno?</a>
        </p>
      </header>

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

      {articulosDe('plenos').length > 0 && (
        <section className="bloque">
          <div className="bloque-cabecera"><h2>Lo más importante, explicado</h2></div>
          <div className="rejilla-articulos">
            {articulosDe('plenos').map((a) => <TarjetaArticulo key={a.slug} articulo={a} />)}
          </div>
        </section>
      )}
    </div>
  )
}
