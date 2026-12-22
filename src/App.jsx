import { useEffect, useState } from 'react'
import Portada from './Portada.jsx'
import Plenos from './Plenos.jsx'
import Pleno from './Pleno.jsx'
import Seccion from './Seccion.jsx'
import Articulo from './Articulo.jsx'
import AcercaDe from './AcercaDe.jsx'
import { NOMBRE, PIE, SECCIONES, CONTACTO, REDES } from './config.js'

// Navegación con "#": #/ portada, #/plenos, #/pleno/<id>, #/explica, #/actualidad, #/articulo/<nombre>, #/acerca
function leerRuta() {
  return window.location.hash.replace(/^#/, '') || '/'
}

export default function App() {
  const [ruta, setRuta] = useState(leerRuta())
  const [menuAbierto, setMenuAbierto] = useState(false)

  useEffect(() => {
    const alCambiar = () => {
      setRuta(leerRuta())
      setMenuAbierto(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  useEffect(() => {
    if (!ruta.startsWith('/pleno/') && !ruta.startsWith('/articulo/')) document.title = NOMBRE
  }, [ruta])

  let pagina
  const seccion = SECCIONES.find((s) => s.ruta === ruta && s.id !== 'plenos')
  if (ruta === '/plenos') pagina = <Plenos />
  else if (ruta.startsWith('/pleno/')) pagina = <Pleno id={decodeURIComponent(ruta.slice(7))} />
  else if (ruta.startsWith('/articulo/')) pagina = <Articulo slug={decodeURIComponent(ruta.slice(10))} />
  else if (seccion) pagina = <Seccion seccion={seccion} />
  else if (ruta === '/acerca' || ruta === '/acerca/colaborar') pagina = <AcercaDe ancla={ruta === '/acerca/colaborar' ? 'colaborar' : null} />
  else pagina = <Portada />

  const activa = (r) => (ruta === r || (r === '/plenos' && ruta.startsWith('/pleno/')) ? 'activo' : '')

  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-fila">
          <a href="#/" className="marca">
            <span className="marca-logo" aria-hidden="true" />
            <span className="marca-titulo">{NOMBRE}</span>
          </a>
          <button className="menu-boton" onClick={() => setMenuAbierto(!menuAbierto)} aria-label="Menú">
            {menuAbierto ? '✕' : '☰'}
          </button>
          <nav className={menuAbierto ? 'nav abierto' : 'nav'}>
            {SECCIONES.map((s) => (
              <a key={s.id} href={`#${s.ruta}`} className={activa(s.ruta)}>
                {s.corto}
              </a>
            ))}
            <a href="#/acerca" className={activa('/acerca')}>
              Sobre el proyecto
            </a>
          </nav>
        </div>
      </header>
      <main>{pagina}</main>
      <footer className="pie">
        <div className="contenedor pie-rejilla">
          <div>
            <p className="pie-marca">{NOMBRE}</p>
            <p>{PIE}</p>
            <p className="pie-redes">
              {REDES.map((r) => <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>)}
            </p>
            {CONTACTO && <p className="pie-contacto">¿Un error o una idea? Escríbeme a <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a></p>}
          </div>
          <nav className="pie-enlaces">
            {SECCIONES.map((s) => (
              <a key={s.id} href={`#${s.ruta}`}>{s.titulo}</a>
            ))}
            <a href="#/acerca">Sobre el proyecto</a>
            <a href="#/acerca/colaborar">Colaboraciones</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
