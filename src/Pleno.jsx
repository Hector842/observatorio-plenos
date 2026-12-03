import { useEffect, useState } from 'react'
import { cargarPleno, formatearFecha, nombreSesion, CATEGORIAS, RESULTADOS, TIPOS_VOTO } from './datos.js'
import { NOMBRE } from './config.js'

function Votacion({ votacion }) {
  if (!votacion) return <p className="voto voto-sin">Sin votación</p>
  const resultado = RESULTADOS[votacion.resultado] ?? votacion.resultado
  const tipo = TIPOS_VOTO[votacion.tipo] ?? ''
  return (
    <div className="voto">
      <p>
        <strong>{resultado}</strong> {tipo}
      </p>
      {votacion.detalle && <p className="voto-detalle">{votacion.detalle}</p>}
    </div>
  )
}

function Punto({ punto }) {
  return (
    <article className="tarjeta punto" id={`punto-${punto.n}`}>
      <div className="tarjeta-meta">
        <span className="punto-n">Punto {punto.n}</span>
        <span className="etiqueta">{CATEGORIAS[punto.categoria] ?? punto.categoria}</span>
      </div>
      <h3>{punto.titulo}</h3>
      <p>{punto.resumen}</p>
      <Votacion votacion={punto.votacion} />
      {punto.revisar?.length > 0 && (
        <p className="por-confirmar">Por confirmar: {punto.revisar.join(' · ')}</p>
      )}
    </article>
  )
}

export default function Pleno({ id }) {
  const [pleno, setPleno] = useState(null)
  const [error, setError] = useState(null)
  const [filtro, setFiltro] = useState('todas')

  useEffect(() => {
    setFiltro('todas')
    setPleno(null)
    setError(null)
    cargarPleno(id)
      .then((p) => {
        setPleno(p)
        document.title = `${nombreSesion(p.tipo)} del ${formatearFecha(p.fecha)} · ${NOMBRE}`
      })
      .catch((e) => setError(e.message))
  }, [id])

  if (error)
    return (
      <div className="contenedor pagina">
        <a href="#/plenos" className="volver">← Todos los plenos</a>
        <p className="aviso aviso-error">{error}</p>
      </div>
    )
  if (!pleno) return <div className="contenedor pagina"><p className="cargando">Cargando…</p></div>

  const votados = pleno.puntos.filter((p) => p.votacion)
  const unanimes = votados.filter((p) => p.votacion.tipo === 'unanimidad').length
  const categorias = [...new Set(pleno.puntos.map((p) => p.categoria))]
  const puntosVisibles = filtro === 'todas' ? pleno.puntos : pleno.puntos.filter((p) => p.categoria === filtro)

  return (
    <div className="contenedor pagina">
      <a href="#/plenos" className="volver">← Todos los plenos</a>

      <header className="pleno-cabecera">
        <p className="tarjeta-meta">{nombreSesion(pleno.tipo)} · {pleno.municipio}</p>
        <h1>{formatearFecha(pleno.fecha)}</h1>
        {pleno.video && (
          <a href={pleno.video} target="_blank" rel="noreferrer" className="boton">
            Ver el vídeo completo
          </a>
        )}
      </header>

      {pleno.estado_revision === 'borrador' && (
        <div className="aviso">
          <strong>Resumen en borrador.</strong> Está hecho a partir de la transcripción automática del vídeo y todavía no se
          ha revisado del todo. Puede contener errores en nombres o cifras. Las dudas pendientes están al final de la página.
        </div>
      )}

      <section>
        <h2 className="seccion-titulo">Resumen</h2>
        <p className="resumen-general">{pleno.resumen_general}</p>
        <ul className="cifras">
          <li><strong>{pleno.puntos.length}</strong> puntos</li>
          <li><strong>{votados.length}</strong> votaciones</li>
          <li><strong>{unanimes}</strong> por unanimidad</li>
          <li><strong>{pleno.ruegos_y_preguntas?.length ?? 0}</strong> ruegos y preguntas</li>
        </ul>
      </section>

      {votados.length > 0 && (
        <section>
          <h2 className="seccion-titulo">Votaciones de un vistazo</h2>
          <ul className="vistazo">
            {votados.map((p) => (
              <li key={p.n}>
                <a href={`#/pleno/${pleno.id}`} onClick={(e) => { e.preventDefault(); setFiltro('todas'); setTimeout(() => document.getElementById(`punto-${p.n}`)?.scrollIntoView({ behavior: 'smooth' }), 0) }}>
                  <span className="vistazo-titulo">{p.titulo}</span>
                  <span className={`resultado resultado-${p.votacion.resultado}`}>
                    {RESULTADOS[p.votacion.resultado] ?? p.votacion.resultado}
                    {p.votacion.tipo === 'unanimidad' ? ' · unanimidad' : p.votacion.tipo === 'mayoria' ? ' · mayoría' : ''}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="seccion-titulo">Orden del día, punto por punto</h2>
        <div className="filtros" role="group" aria-label="Filtrar por tema">
          <button className={filtro === 'todas' ? 'filtro activo' : 'filtro'} onClick={() => setFiltro('todas')}>Todos</button>
          {categorias.map((c) => (
            <button key={c} className={filtro === c ? 'filtro activo' : 'filtro'} onClick={() => setFiltro(c)}>
              {CATEGORIAS[c] ?? c}
            </button>
          ))}
        </div>
        {puntosVisibles.map((p) => (
          <Punto key={p.n} punto={p} />
        ))}
      </section>

      {pleno.ruegos_y_preguntas?.length > 0 && (
        <section>
          <h2 className="seccion-titulo">Ruegos y preguntas</h2>
          <p className="nota">Preguntas y peticiones de los concejales al gobierno municipal, con la respuesta cuando la hubo.</p>
          <ul className="ruegos">
            {pleno.ruegos_y_preguntas.map((r, i) => (
              <li key={i} className="tarjeta">
                <div className="tarjeta-meta">
                  <span className="ruego-quien">{r.quien}</span>
                  <span className="etiqueta">{r.tema}</span>
                </div>
                <p>{r.texto}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {pleno.momentos_destacados?.length > 0 && (
        <section>
          <h2 className="seccion-titulo">Momentos destacados</h2>
          <ul className="lista-simple">
            {pleno.momentos_destacados.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="fuente">
        <h2 className="seccion-titulo">Fuente</h2>
        <p>{pleno.fuente}.</p>
        {pleno.pendiente_revisar?.length > 0 && (
          <>
            <h3>Pendiente de revisar</h3>
            <ul className="lista-simple">
              {pleno.pendiente_revisar.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  )
}
