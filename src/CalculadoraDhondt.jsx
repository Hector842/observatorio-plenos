import { useState } from 'react'
import Hemiciclo, { COLORES } from './Hemiciclo.jsx'

// Calculadora de reparto de escaños con la ley D'Hondt. Los datos de ejemplo son inventados.
const EJEMPLO = [
  { nombre: 'Lista A', votos: 7200 },
  { nombre: 'Lista B', votos: 6100 },
  { nombre: 'Lista C', votos: 3900 },
  { nombre: 'Lista D', votos: 1300 },
  { nombre: 'Lista E', votos: 800 },
]

function repartir(listas, escanos, umbral) {
  const validos = listas.reduce((s, l) => s + (Number(l.votos) || 0), 0)
  const minimo = (validos * umbral) / 100
  const entran = listas.map((l) => (Number(l.votos) || 0) >= minimo && Number(l.votos) > 0)
  const cocientes = []
  listas.forEach((l, i) => {
    if (!entran[i]) return
    for (let d = 1; d <= escanos; d++) cocientes.push({ i, d, valor: Number(l.votos) / d })
  })
  cocientes.sort((a, b) => b.valor - a.valor || Number(listas[b.i].votos) - Number(listas[a.i].votos))
  const ganadores = cocientes.slice(0, escanos)
  const asientos = listas.map((_, i) => ganadores.filter((c) => c.i === i).length)
  const ultimo = ganadores[ganadores.length - 1]
  return { validos, minimo, entran, asientos, ganadores, ultimo }
}

const fmt = (n) => Math.round(n).toLocaleString('es-ES')

export default function CalculadoraDhondt() {
  const [listas, setListas] = useState(EJEMPLO)
  const [escanos, setEscanos] = useState(21)
  const [umbral, setUmbral] = useState(5)
  const [verTabla, setVerTabla] = useState(false)

  const r = repartir(listas, escanos, umbral)
  const max = Math.max(1, ...r.asientos)
  const cambiar = (i, campo, valor) => setListas(listas.map((l, j) => (j === i ? { ...l, [campo]: valor } : l)))
  const ganadorEn = (i, d) => r.ganadores.some((c) => c.i === i && c.d === d)
  const divisores = Array.from({ length: Math.min(escanos, 8) }, (_, k) => k + 1)

  return (
    <div className="calculadora">
      <p className="calculadora-titulo">🧮 Pruébalo tú: calculadora D'Hondt</p>
      <p className="nota">Cambia los votos, los escaños o el umbral y mira cómo cambia el reparto. Los datos de ejemplo son inventados.</p>

      <div className="calc-ajustes">
        <label>
          Escaños a repartir
          <input type="number" min="1" max="350" value={escanos} onChange={(e) => setEscanos(Math.max(1, Math.min(350, Number(e.target.value) || 1)))} />
        </label>
        <label>
          Umbral mínimo (%)
          <input type="number" min="0" max="20" step="0.5" value={umbral} onChange={(e) => setUmbral(Math.max(0, Number(e.target.value) || 0))} />
        </label>
      </div>

      <Hemiciclo grupos={listas.map((l, i) => ({ nombre: l.nombre, escanos: r.asientos[i] }))} total={escanos} leyenda={false} />

      <div className="calc-listas">
        {listas.map((l, i) => (
          <div key={i} className={r.entran[i] ? 'calc-fila' : 'calc-fila fuera'}>
            <span className="calc-color" style={{ background: COLORES[i % COLORES.length] }} />
            <input className="calc-nombre" value={l.nombre} onChange={(e) => cambiar(i, 'nombre', e.target.value)} aria-label="Nombre de la lista" />
            <input className="calc-votos" type="number" min="0" value={l.votos} onChange={(e) => cambiar(i, 'votos', e.target.value)} aria-label="Votos" />
            <div className="calc-barra-caja">
              <div className="calc-barra" style={{ width: `${(r.asientos[i] / max) * 100}%`, background: COLORES[i % COLORES.length] }} />
              <span className="calc-escanos">{r.entran[i] ? `${r.asientos[i]} esc.` : 'no llega al umbral'}</span>
            </div>
            <button className="calc-quitar" onClick={() => setListas(listas.filter((_, j) => j !== i))} aria-label="Quitar lista" disabled={listas.length <= 2}>×</button>
          </div>
        ))}
      </div>

      <div className="calc-pie">
        <button className="boton boton-secundario" onClick={() => setListas([...listas, { nombre: `Lista ${String.fromCharCode(65 + listas.length)}`, votos: 1000 }])}>
          + Añadir lista
        </button>
        <button className="boton boton-secundario" onClick={() => { setListas(EJEMPLO); setEscanos(21); setUmbral(5) }}>
          Volver al ejemplo
        </button>
      </div>

      <p className="calc-resumen">
        Votos válidos: <strong>{fmt(r.validos)}</strong>. Para entrar hace falta al menos <strong>{fmt(r.minimo)}</strong> votos ({umbral}%).
        {r.ultimo && <> El último escaño se lo lleva <strong>{listas[r.ultimo.i].nombre}</strong> con un cociente de {fmt(r.ultimo.valor)}.</>}
      </p>

      <button className="enlace-boton" onClick={() => setVerTabla(!verTabla)}>
        {verTabla ? 'Ocultar las cuentas' : 'Ver las cuentas paso a paso'}
      </button>
      {verTabla && (
        <div className="tabla-scroll">
          <table className="tabla-dhondt">
            <thead>
              <tr>
                <th>Lista</th>
                {divisores.map((d) => <th key={d}>÷{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {listas.map((l, i) => r.entran[i] && (
                <tr key={i}>
                  <td>{l.nombre}</td>
                  {divisores.map((d) => (
                    <td key={d} className={ganadorEn(i, d) ? 'gana' : ''}>{fmt(Number(l.votos) / d)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="nota">Las casillas marcadas son los {escanos} cocientes más altos: cada una es un escaño.{escanos > 8 && ' (Se muestran las 8 primeras divisiones).'}</p>
        </div>
      )}
    </div>
  )
}
