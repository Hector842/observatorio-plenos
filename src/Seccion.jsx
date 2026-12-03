import { articulosDe } from './articulos.js'
import TarjetaArticulo from './TarjetaArticulo.jsx'

export default function Seccion({ seccion }) {
  const lista = articulosDe(seccion.id)
  return (
    <div className="contenedor pagina">
      <header className="pagina-cabecera">
        <h1>{seccion.titulo}</h1>
        <p className="hero-texto">{seccion.descripcion}</p>
      </header>
      {lista.length === 0 ? (
        <p className="cargando">Pronto habrá artículos aquí.</p>
      ) : (
        <div className="rejilla-articulos">
          {lista.map((a) => (
            <TarjetaArticulo key={a.slug} articulo={a} />
          ))}
        </div>
      )}
    </div>
  )
}
