// Dibuja un hemiciclo (los asientos en semicírculo) con los escaños de cada grupo.
// grupos: [{ nombre, escanos }]. Los colores son neutros a propósito.
export const COLORES = ['#0e1514', '#0f766e', '#8a9a97', '#5eead4', '#3f5653', '#c3d3d0', '#0b3f3b', '#9fd9cf']

function posiciones(total) {
  const filas = Math.max(1, Math.round(Math.sqrt(total / 2.2)))
  const radios = Array.from({ length: filas }, (_, f) => 0.45 + (0.55 * (f + 0.5)) / filas)
  const sumaR = radios.reduce((a, b) => a + b, 0)
  let porFila = radios.map((r) => Math.max(1, Math.round((total * r) / sumaR)))
  let dif = total - porFila.reduce((a, b) => a + b, 0)
  porFila[porFila.length - 1] += dif
  const puntos = []
  radios.forEach((r, f) => {
    const n = porFila[f]
    for (let i = 0; i < n; i++) {
      const ang = n === 1 ? Math.PI / 2 : Math.PI - (Math.PI * i) / (n - 1)
      puntos.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), ang })
    }
  })
  puntos.sort((a, b) => b.ang - a.ang)
  return { puntos, filas }
}

export default function Hemiciclo({ grupos, total, marcaMayoria = true, leyenda = true }) {
  const asignados = grupos.reduce((s, g) => s + g.escanos, 0)
  const n = total ?? asignados
  const { puntos, filas } = posiciones(n)
  const colores = []
  grupos.forEach((g, i) => { for (let k = 0; k < g.escanos; k++) colores.push(COLORES[i % COLORES.length]) })
  const radioAsiento = Math.min(0.085, (0.55 / filas) * 0.42, (Math.PI * 0.5) / Math.max(1, n / filas) * 0.42)
  const mayoria = Math.floor(n / 2) + 1

  return (
    <figure className="hemiciclo">
      <svg viewBox="-1.1 -1.1 2.2 1.25" role="img" aria-label={`Hemiciclo de ${n} escaños`}>
        <g transform="scale(1,-1)">
          {puntos.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={radioAsiento} fill={colores[i] ?? 'var(--borde)'} />
          ))}
          {marcaMayoria && <line x1="0" y1="0.32" x2="0" y2="1.08" stroke="var(--texto-suave)" strokeWidth="0.008" strokeDasharray="0.03 0.025" />}
        </g>
        <text x="0" y="0.1" textAnchor="middle" className="hemiciclo-total">{n}</text>
      </svg>
      {marcaMayoria && <figcaption className="nota">La línea marca la mitad. Mayoría absoluta: <strong>{mayoria}</strong> de {n}.</figcaption>}
      {leyenda && grupos.some((g) => g.nombre) && (
        <ul className="leyenda">
          {grupos.map((g, i) => g.escanos > 0 && (
            <li key={i}><span style={{ background: COLORES[i % COLORES.length] }} />{g.nombre} · {g.escanos}</li>
          ))}
        </ul>
      )}
    </figure>
  )
}

// Pieza para el artículo del pleno: los 21 concejales de Don Benito.
export function HemicicloPleno() {
  return (
    <div className="grafico">
      <p className="grafico-titulo">El pleno de Don Benito: 21 concejales</p>
      <Hemiciclo grupos={[{ nombre: '', escanos: 21 }]} total={21} leyenda={false} />
    </div>
  )
}

// Resultado de las municipales de 2023 en Don Benito.
export function HemicicloDonBenito2023() {
  return (
    <div className="grafico">
      <p className="grafico-titulo">Así quedó el pleno tras las elecciones de 2023</p>
      <Hemiciclo
        total={21}
        grupos={[
          { nombre: 'PSOE', escanos: 9 },
          { nombre: 'Siempre Don Benito', escanos: 7 },
          { nombre: 'PP', escanos: 5 },
        ]}
      />
    </div>
  )
}

// El Congreso que salió de las generales del 29 de noviembre de 2026.
export function HemicicloCongreso2026() {
  return (
    <div className="grafico">
      <p className="grafico-titulo">Los 350 diputados del nuevo Congreso</p>
      <Hemiciclo
        total={350}
        grupos={[
          { nombre: 'PP (con UPN)', escanos: 134 },
          { nombre: 'PSOE', escanos: 117 },
          { nombre: 'Vox', escanos: 52 },
          { nombre: 'ERC', escanos: 11 },
          { nombre: 'Frente Amplio', escanos: 10 },
          { nombre: 'EH Bildu', escanos: 7 },
          { nombre: 'Otros', escanos: 19 },
        ]}
      />
      <p className="nota">Otros: Junts 5, Adelante Andalucía 4, Compromís 3, PNV 3, BNG 2 y Coalición Canaria 2. Los asientos van ordenados por número de escaños, no por dónde se sienta cada grupo.</p>
    </div>
  )
}
