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
