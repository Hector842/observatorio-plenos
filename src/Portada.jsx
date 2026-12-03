import { useEffect, useState } from 'react'
import { cargarTodos, formatearFecha, nombreSesion } from './datos.js'
import { ARTICULOS } from './articulos.js'
import { LEMA, SECCIONES } from './config.js'
import TarjetaArticulo from './TarjetaArticulo.jsx'

const ICONOS = { plenos: '🏛️', explica: '💡', actualidad: '🗞️' }

export default function Portada() {
  const [plenos, setPlenos] = useState(null)

  useEffect(() => {
    cargarTodos().then(setPlenos).catch(() => setPlenos([]))
  }, [])

  const ultimo = plenos?.[0]
  const votados = ultimo?.puntos.filter((p) => p.votacion) ?? []

  return (
    <>
      <section className="portada-hero">
        <div className="contenedor">
          <p className="antetitulo">Don Benito · Extremadura · España</p>
          <h1>Lo que se decide te afecta. Aquí te lo contamos claro.</h1>
          <p className="hero-texto">{LEMA} Resúmenes de los plenos del Ayuntamiento, explicaciones de cómo funciona la política y claves de la actualidad, sin rollos y sin tomar partido.</p>
        </div>
      </section>

      <div className="contenedor">
        <section className="secciones-rejilla">
          {SECCIONES.map((s) => (
            <a key={s.id} href={`#${s.ruta}`} className="seccion-tarjeta">
              <span className="seccion-icono" aria-hidden="true">{ICONOS[s.id] ?? '•'}</span>
              <h2>{s.titulo}</h2>
              <p>{s.descripcion}</p>
              <span className="leer-mas">Entrar →</span>
            </a>
          ))}
        </section>

        {ultimo && (
          <section className="bloque">
            <div className="bloque-cabecera">
              <h2>Último pleno</h2>
              <a href="#/plenos">Ver todos</a>
            </div>
            <a href={`#/pleno/${ultimo.id}`} className="destacado">
              <div className="destacado-fecha">
                <span className="dia">{Number(ultimo.fecha.slice(8, 10))}</span>
                <span className="mes">{formatearFecha(ultimo.fecha).split(' de ').slice(1).join(' ')}</span>
              </div>
              <div className="destacado-cuerpo">
                <div className="tarjeta-meta">
                  <span>{nombreSesion(ultimo.tipo)}</span>
                  {ultimo.estado_revision === 'borrador' && <span className="etiqueta etiqueta-borrador">Borrador</span>}
                </div>
                <p className="destacado-resumen">{ultimo.resumen_general}</p>
                <ul className="mini-cifras">
                  <li><strong>{ultimo.puntos.length}</strong> puntos</li>
                  <li><strong>{votados.length}</strong> votaciones</li>
                  <li><strong>{ultimo.ruegos_y_preguntas?.length ?? 0}</strong> preguntas al gobierno</li>
                </ul>
              </div>
            </a>
          </section>
        )}

        {ARTICULOS.length > 0 && (
          <section className="bloque">
            <div className="bloque-cabecera">
              <h2>Para entenderlo</h2>
            </div>
            <div className="rejilla-articulos">
              {ARTICULOS.slice(0, 6).map((a) => (
                <TarjetaArticulo key={a.slug} articulo={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
