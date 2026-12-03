import { useEffect, useState } from 'react'
import Portada from './Portada.jsx'
import Pleno from './Pleno.jsx'
import AcercaDe from './AcercaDe.jsx'

// Navegación sencilla con "#": #/ es la portada, #/pleno/<id> es un pleno, #/acerca es "Sobre el proyecto".
function leerRuta() {
  return window.location.hash.replace(/^#/, '') || '/'
}

export default function App() {
  const [ruta, setRuta] = useState(leerRuta())

  useEffect(() => {
    const alCambiar = () => {
      setRuta(leerRuta())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  let pagina
  if (ruta.startsWith('/pleno/')) {
    pagina = <Pleno id={decodeURIComponent(ruta.slice('/pleno/'.length))} />
  } else if (ruta === '/acerca') {
    pagina = <AcercaDe />
  } else {
    pagina = <Portada />
  }

  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-fila">
          <a href="#/" className="marca">
            <span className="marca-titulo">Observatorio de plenos</span>
            <span className="marca-sub">Don Benito</span>
          </a>
          <nav>
            <a href="#/acerca">Sobre el proyecto</a>
          </nav>
        </div>
      </header>
      <main className="contenedor">{pagina}</main>
      <footer className="pie">
        <div className="contenedor">
          <p>
            Proyecto independiente y sin afiliación. Resúmenes elaborados a partir de los vídeos públicos de los plenos del
            Ayuntamiento de Don Benito. No sustituyen al acta oficial.
          </p>
        </div>
      </footer>
    </>
  )
}
