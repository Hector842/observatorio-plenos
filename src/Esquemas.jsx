// Esquemas paso a paso que se pueden meter en los artículos.
function Pasos({ titulo, pasos }) {
  return (
    <div className="grafico">
      <p className="grafico-titulo">{titulo}</p>
      <ol className="pasos">
        {pasos.map((p, i) => (
          <li key={i} className={p.final ? 'paso paso-final' : 'paso'}>
            <span className="paso-n">{p.icono ?? i + 1}</span>
            <div>
              <strong>{p.titulo}</strong>
              {p.texto && <p>{p.texto}</p>}
              {p.si && <p className="paso-rama">✔ {p.si}</p>}
              {p.no && <p className="paso-rama">✘ {p.no}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function EsquemaInvestidura() {
  return (
    <Pasos
      titulo="La investidura en el Congreso, de un vistazo"
      pasos={[
        { titulo: 'Consultas del Rey', texto: 'Habla con los partidos y propone un candidato.' },
        { titulo: 'Debate de investidura', texto: 'El candidato presenta su programa y los grupos responden.' },
        { titulo: '1.ª votación: mayoría absoluta', si: '176 síes o más: es presidente.', no: 'Si no los tiene, se vuelve a votar.' },
        { titulo: '48 horas después, 2.ª votación: mayoría simple', si: 'Más síes que noes: es presidente.', no: 'Si no, se puede proponer a otro candidato.' },
        { icono: '⏱', titulo: 'Dos meses desde la 1.ª votación', texto: 'Si en ese plazo nadie consigue la investidura, se disuelven las Cortes y se repiten las elecciones.', final: true },
      ]}
    />
  )
}

export function EsquemaAlcalde() {
  return (
    <Pasos
      titulo="Y en el Ayuntamiento"
      pasos={[
        { titulo: 'Se presentan los cabezas de lista', texto: 'En la sesión en que se constituye el Ayuntamiento.' },
        { titulo: 'Votan los concejales', si: 'Si uno tiene mayoría absoluta (11 de 21 en Don Benito), es alcalde.', no: 'Si nadie la tiene…' },
        { icono: '🏛️', titulo: 'Alcalde: el cabeza de la lista más votada', texto: 'Sin segunda vuelta ni repetición.', final: true },
      ]}
    />
  )
}

export function PasosPleno() {
  return (
    <Pasos
      titulo="Así va un pleno"
      pasos={[
        { icono: '📋', titulo: 'Orden del día', texto: 'Se publica antes: qué se va a tratar.' },
        { icono: '🗂️', titulo: 'Comisión informativa', texto: 'Los puntos se estudian antes, en grupos más pequeños.' },
        { icono: '🗳️', titulo: 'Debate y votación', texto: 'Punto por punto: a favor, en contra o abstención.' },
        { icono: '⚡', titulo: 'Mociones y urgencias', texto: 'Propuestas de los grupos y temas que no estaban previstos.' },
        { icono: '❓', titulo: 'Ruegos y preguntas', texto: 'La oposición pregunta y el gobierno responde.', final: true },
      ]}
    />
  )
}

// Las dos fechas de apertura comercial de 2027 en forma de hoja de calendario.
export function FechasApertura() {
  const dias = [
    { dia: 29, mes: 'Marzo', semana: 'Lunes', nombre: 'Lunes de Pascua', nota: '' },
    { dia: 26, mes: 'Diciembre', semana: 'Domingo', nombre: 'Tras la Navidad', nota: 'Domingo de compras navideñas' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Los comercios de Don Benito podrán abrir en 2027…</p>
      <div className="calendario">
        {dias.map((d) => (
          <div key={d.dia} className="hoja">
            <div className="hoja-mes">{d.mes} 2027</div>
            <div className="hoja-dia">{d.dia}</div>
            <div className="hoja-semana">{d.semana}</div>
            <div className="hoja-nombre">{d.nombre}</div>
          </div>
        ))}
      </div>
      <p className="nota" style={{ textAlign: 'center', marginTop: 12 }}>Aprobado por unanimidad en el pleno del 30 de noviembre de 2026.</p>
    </div>
  )
}

// Cómo se aprueba un reglamento municipal.
export function PasosReglamento() {
  return (
    <Pasos
      titulo="Cómo se aprueba un reglamento municipal"
      pasos={[
        { icono: '✅', titulo: 'Aprobación inicial en el pleno', texto: 'Es lo que pasó el 30 de noviembre.' },
        { icono: '📢', titulo: 'Información pública (mínimo 30 días)', texto: 'Se publica en el Boletín Oficial de la Provincia y cualquiera puede leerlo y presentar alegaciones.' },
        { icono: '⚖️', titulo: 'Aprobación definitiva', si: 'Si hay alegaciones, el pleno las estudia y vota la versión final.', no: 'Si no hay ninguna, la aprobación inicial pasa a ser definitiva sin otra votación.' },
        { icono: '📗', titulo: 'Publicación del texto completo y entrada en vigor', final: true },
      ]}
    />
  )
}

// Tarjetas numeradas para resúmenes tipo "los 3 temas".
export function TresTemas() {
  const temas = [
    { n: 1, icono: '🛍️', titulo: 'Festivos con tiendas abiertas', texto: 'El 29 de marzo y el 26 de diciembre de 2027.', estado: 'Aprobado', enlace: '#/articulo/festivos-comercio-2027' },
    { n: 2, icono: '♻️', titulo: 'El punto limpio cambia de manos', texto: 'Lo gestiona una empresa. El PSOE habla de "privatización"; el gobierno, de mejora.', estado: 'Debate', enlace: '#/articulo/punto-limpio-don-benito' },
    { n: 3, icono: '👕', titulo: 'Contenedores de ropa y aceite', texto: 'Retirados de la calle. La oposición pide reponerlos ya.', estado: 'Pendiente', enlace: '#/pleno/2026-11-30-ordinario' },
  ]
  return (
    <div className="tres-temas">
      {temas.map((t) => (
        <a key={t.n} href={t.enlace} className="tema">
          <span className="tema-n">{t.n}</span>
          <span className="tema-icono" aria-hidden="true">{t.icono}</span>
          <strong>{t.titulo}</strong>
          <span className="tema-texto">{t.texto}</span>
          <span className="etiqueta">{t.estado}</span>
        </a>
      ))}
    </div>
  )
}
