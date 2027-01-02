import { useEffect } from 'react'
import { buscarArticulo, trocear, articulosDe } from './articulos.js'
import { NOMBRE, SECCIONES } from './config.js'
import { formatearFecha } from './datos.js'
import CalculadoraDhondt from './CalculadoraDhondt.jsx'
import { HemicicloPleno, HemicicloDonBenito2023, HemicicloCongreso2026 } from './Hemiciclo.jsx'
import { EsquemaInvestidura, EsquemaAlcalde, PasosPleno, FechasApertura, PasosReglamento, TresTemas, SueldosAlcaldia, TiposDedicacion, CincoCosas, PlenoLimpiezaCifras, PalomasProbado, Barredoras, VersionesLimpieza, AusenciasAgrimusa, VersionesAgrimusa, VotosPresidenciaCongreso, MesaCongreso2026, PasosTrasConstitucion, TicketExtremadura2027, VersionesExtremadura2027, QuienEligePresidente, AgendaConsultas2026, SegundasVotaciones, ProrrogaDonBenito, EsperaDonBenito, InversionesDeCada, VersionesPresupuestoDonBenito, PasosPresupuestoDonBenito, Agenda31Diciembre, PlenoPresupuestoCifras } from './Esquemas.jsx'
import TarjetaArticulo from './TarjetaArticulo.jsx'

// Piezas interactivas que se pueden meter en un artículo escribiendo [[nombre]] en una línea sola.
const PIEZAS = {
  'calculadora-dhondt': CalculadoraDhondt,
  'hemiciclo-pleno': HemicicloPleno,
  'esquema-investidura': EsquemaInvestidura,
  'esquema-alcalde': EsquemaAlcalde,
  'pasos-pleno': PasosPleno,
  'fechas-apertura': FechasApertura,
  'pasos-reglamento': PasosReglamento,
  'tres-temas': TresTemas,
  'sueldos-alcaldia': SueldosAlcaldia,
  'tipos-dedicacion': TiposDedicacion,
  'cinco-cosas': CincoCosas,
  'pleno-limpieza-cifras': PlenoLimpiezaCifras,
  'palomas-probado': PalomasProbado,
  barredoras: Barredoras,
  'versiones-limpieza': VersionesLimpieza,
  'ausencias-agrimusa': AusenciasAgrimusa,
  'versiones-agrimusa': VersionesAgrimusa,
  'hemiciclo-2023': HemicicloDonBenito2023,
  'hemiciclo-congreso-2026': HemicicloCongreso2026,
  'votos-presidencia-congreso': VotosPresidenciaCongreso,
  'mesa-congreso-2026': MesaCongreso2026,
  'pasos-tras-constitucion': PasosTrasConstitucion,
  'ticket-extremadura-2027': TicketExtremadura2027,
  'versiones-extremadura-2027': VersionesExtremadura2027,
  'quien-elige-presidente': QuienEligePresidente,
  'agenda-consultas-2026': AgendaConsultas2026,
  'segundas-votaciones': SegundasVotaciones,
  'prorroga-don-benito': ProrrogaDonBenito,
  'espera-don-benito': EsperaDonBenito,
  'inversiones-de-cada': InversionesDeCada,
  'versiones-presupuesto-don-benito': VersionesPresupuestoDonBenito,
  'agenda-31-diciembre': Agenda31Diciembre,
  'pleno-presupuesto-cifras': PlenoPresupuestoCifras,
  'pasos-presupuesto-don-benito': PasosPresupuestoDonBenito,
}

export default function Articulo({ slug }) {
  const articulo = buscarArticulo(slug)

  useEffect(() => {
    if (articulo) document.title = `${articulo.titulo} · ${NOMBRE}`
  }, [articulo])

  if (!articulo)
    return (
      <div className="contenedor pagina">
        <a href="#/" className="volver">← Inicio</a>
        <p className="aviso aviso-error">No existe ese artículo.</p>
      </div>
    )

  const seccion = SECCIONES.find((s) => s.id === articulo.seccion)
  const otros = articulosDe(articulo.seccion).filter((a) => a.slug !== slug).slice(0, 2)

  return (
    <div className="contenedor pagina">
      <article className="articulo">
        <a href={`#${seccion?.ruta ?? '/'}`} className="volver">← {seccion?.titulo ?? 'Inicio'}</a>
        <header>
          <h1>{articulo.titulo}</h1>
          {articulo.resumen && <p className="entradilla">{articulo.resumen}</p>}
          <p className="tarjeta-meta">
            {articulo.fecha && <span>{formatearFecha(articulo.fecha)}</span>}
            <span>· {articulo.minutos} min de lectura</span>
          </p>
        </header>
        <div className="texto">
          {trocear(articulo.cuerpo).map((t, i) => {
            if (t.html) return <div key={i} dangerouslySetInnerHTML={{ __html: t.html }} />
            const Pieza = PIEZAS[t.pieza]
            return Pieza ? <Pieza key={i} /> : null
          })}
        </div>
      </article>
      {otros.length > 0 && (
        <section className="bloque">
          <div className="bloque-cabecera"><h2>Sigue leyendo</h2></div>
          <div className="rejilla-articulos">
            {otros.map((a) => <TarjetaArticulo key={a.slug} articulo={a} />)}
          </div>
        </section>
      )}
    </div>
  )
}
