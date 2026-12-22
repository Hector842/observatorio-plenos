import { useState } from 'react'
import './propuesta-e.css'
import foto from './foto-perfil.png'
import { useDatosPortada, NOMBRES_SECCION, diaYMes, useFuentes, dato } from './comun.js'

// Propuesta E · "Tu perfil": la portada se parece a un perfil de Instagram, para que quien llega
// desde las redes se sienta en casa. Cada artículo es una casilla con su dato más llamativo.
const FILTROS = [['todo', 'Todo'], ['plenos', 'Plenos'], ['explica', 'Entiende'], ['actualidad', 'Actualidad']]

export default function PropuestaE() {
  useFuentes('family=Archivo:wght@700;800;900&family=Inter:wght@400;500;600;700')
  const { ultimo, articulos, cifras } = useDatosPortada()
  const [filtro, setFiltro] = useState('todo')
  const lista = filtro === 'todo' ? articulos : articulos.filter((a) => a.seccion === filtro)

  return (
    <div className="pe">
      <header className="pe-cab">
        <div className="pe-ancho pe-cab-fila">
          <a href="#/" className="pe-marca">Política de cerca</a>
          <a href="#/acerca" className="pe-cab-enlace">Sobre el proyecto</a>
        </div>
      </header>

      <main className="pe-ancho">
        <section className="pe-perfil">
          <img src={foto} alt="" className="pe-foto" />
          <div className="pe-datos">
            <h1>Política de cerca</h1>
            <ul className="pe-cifras">
              <li><strong>{articulos.length}</strong> artículos</li>
              <li><strong>{cifras.puntos}</strong> puntos del último pleno</li>
              <li><strong>21</strong> concejales</li>
            </ul>
            <p className="pe-bio">La política de Don Benito, explicada claro y sin tomar partido. Cada pleno, resumido y contrastado con el acta oficial.</p>
            <div className="pe-botones">
              {ultimo && <a href={`#/pleno/${ultimo.id}`} className="pe-boton pe-boton-pri">Ver el último pleno</a>}
              <a href="#/articulo/quien-gobierna-don-benito" className="pe-boton">Empieza por aquí</a>
            </div>
          </div>
        </section>

        <ul className="pe-destacadas" aria-label="Destacadas">
          {[['Plenos', '#/plenos', 'Nov'], ['Quién gobierna', '#/articulo/quien-gobierna-don-benito', '21'], ['Sueldos', '#/articulo/sueldos-concejales-don-benito', '€'], ['18 años', '#/articulo/pleno-18-anos', '18'], ['D\'Hondt', '#/articulo/como-se-reparten-los-escanos', '÷']].map(([t, h, s]) => (
            <li key={t}><a href={h}><span>{s}</span>{t}</a></li>
          ))}
        </ul>

        <nav className="pe-pestanas" aria-label="Filtrar">
          {FILTROS.map(([id, t]) => (
            <button key={id} className={filtro === id ? 'activa' : ''} onClick={() => setFiltro(id)}>{t}</button>
          ))}
        </nav>

        <div className="pe-rejilla">
          {lista.map((a, i) => {
            const [num, txt] = dato(a)
            return (
              <a key={a.slug} href={`#/articulo/${a.slug}`} className={`pe-casilla pe-c${i % 4}`}>
                <span className="pe-sec">{NOMBRES_SECCION[a.seccion]}</span>
                <span className={num.length > 5 ? 'pe-num pe-largo' : 'pe-num'}>{num}</span>
                <span className="pe-txt">{txt}</span>
                <span className="pe-tit">{a.titulo}</span>
              </a>
            )
          })}
        </div>
      </main>

      <footer className="pe-pie">
        <div className="pe-ancho">
          <p><strong>@politicadecerca.db</strong> en Instagram y TikTok</p>
          <p>Proyecto personal e independiente hecho en Don Benito.</p>
        </div>
      </footer>
    </div>
  )
}
