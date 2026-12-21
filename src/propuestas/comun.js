import { useEffect, useState } from 'react'
import { cargarTodos } from '../datos.js'
import { ARTICULOS } from '../articulos.js'

// Datos compartidos por las tres propuestas de portada (los mismos que usa la portada actual).
export function useDatosPortada() {
  const [plenos, setPlenos] = useState(null)
  useEffect(() => {
    cargarTodos().then(setPlenos).catch(() => setPlenos([]))
  }, [])
  const ultimo = plenos?.[0]
  const puntos = ultimo?.puntos ?? []
  const votados = puntos.filter((p) => p.votacion)
  const unanimes = votados.filter((p) => p.votacion.tipo === 'unanimidad')
  return {
    ultimo,
    articulos: ARTICULOS,
    cifras: {
      puntos: puntos.length,
      votados: votados.length,
      unanimes: unanimes.length,
      preguntas: ultimo?.ruegos_y_preguntas?.length ?? 0,
    },
  }
}

export const NOMBRES_SECCION = { plenos: 'Plenos', explica: 'Entiende la política', actualidad: 'Actualidad' }

export function fechaCorta(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
  return `${d} ${meses[m - 1]} ${a}`
}

export function fechaLarga(date = new Date()) {
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function diaYMes(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })
}

// Carga las letras de cada propuesta solo cuando se abre esa propuesta.
export function useFuentes(familias) {
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?${familias}&display=swap`
    document.head.appendChild(link)
    return () => link.remove()
  }, [familias])
}
