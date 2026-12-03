import { SECCIONES } from './config.js'
import { formatearFecha } from './datos.js'

export default function TarjetaArticulo({ articulo }) {
  const seccion = SECCIONES.find((s) => s.id === articulo.seccion)
  return (
    <a href={`#/articulo/${articulo.slug}`} className="tarjeta tarjeta-enlace tarjeta-articulo">
      <div className="tarjeta-meta">
        <span className={`etiqueta etiqueta-${articulo.seccion}`}>{seccion?.corto ?? articulo.seccion}</span>
        <span>{articulo.minutos} min de lectura</span>
      </div>
      <h3>{articulo.titulo}</h3>
      <p className="tarjeta-resumen">{articulo.resumen}</p>
      {articulo.fecha && <p className="tarjeta-datos">{formatearFecha(articulo.fecha)}</p>}
    </a>
  )
}
