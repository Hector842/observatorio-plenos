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

// El dato que resume cada artículo (sale grande en las propuestas D y E). Todos salen del propio artículo.
export const DATOS = {
  'quien-gobierna-don-benito': ['11', 'concejales hacen falta para gobernar'],
  'sueldos-concejales-don-benito': ['38.200 €', 'al año cobra la alcaldesa'],
  'pleno-18-anos': ['5', 'cosas que te tocan si tienes 18 años'],
  'tres-temas-pleno-noviembre': ['3', 'temas del pleno que más notarás'],
  'punto-limpio-don-benito': ['2', 'versiones, tal como se dijeron'],
  'festivos-comercio-2027': ['2', 'festivos con tiendas abiertas en 2027'],
  'proteccion-civil-reglamento': ['2004', 'era el año del reglamento anterior'],
  'entrevista-cope': ['COPE', 'me entrevistaron en la radio'],
  'que-es-un-pleno': ['21', 'concejales votan en cada pleno'],
  'como-se-reparten-los-escanos': ['3', 'pasos para repartir concejales'],
  'como-funciona-una-investidura': ['48 h', 'entre la 1ª y la 2ª votación'],
  'don-benito-2026-cinco-decisiones': ['5', 'decisiones que marcaron 2026'],
}
export const dato = (a) => DATOS[a.slug] ?? [String(a.minutos), 'minutos de lectura']
