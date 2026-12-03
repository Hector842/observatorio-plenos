// Funciones para leer los plenos y textos fijos de la web.
// Los datos están en /public/plenos/. El índice (index.json) es la lista de plenos que se publican.

export async function cargarIndice() {
  const res = await fetch('/plenos/index.json')
  if (!res.ok) throw new Error('No se pudo cargar el índice de plenos')
  return res.json()
}

export async function cargarPleno(id) {
  const res = await fetch(`/plenos/${id}.json`)
  const error = new Error(`No se encontró el pleno "${id}". Comprueba que el archivo existe y que el JSON está bien escrito.`)
  if (!res.ok) throw error
  try {
    return await res.json()
  } catch {
    throw error
  }
}

// Carga todos los plenos del índice, del más reciente al más antiguo.
export async function cargarTodos() {
  const ids = await cargarIndice()
  const plenos = await Promise.all(ids.map((id) => cargarPleno(id).catch(() => null)))
  return plenos.filter(Boolean).sort((a, b) => b.fecha.localeCompare(a.fecha))
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

export function formatearFecha(iso) {
  if (!iso) return ''
  const [a, m, d] = iso.split('-').map(Number)
  return `${d} de ${MESES[m - 1]} de ${a}`
}

export function mesYAnio(iso) {
  const [a, m] = iso.split('-').map(Number)
  return `${MESES[m - 1]} ${a}`
}

export const CATEGORIAS = {
  tramite: 'Trámite',
  informativo: 'Informativo',
  corporacion: 'Corporación',
  urbanismo: 'Urbanismo',
  hacienda: 'Hacienda',
  personal: 'Personal',
  seguridad: 'Seguridad',
  servicios_sociales: 'Servicios sociales',
  igualdad: 'Igualdad',
  comercio: 'Comercio',
  cultura: 'Cultura',
  deportes: 'Deportes',
  medio_ambiente: 'Medio ambiente',
  otros: 'Otros',
}

export const RESULTADOS = {
  aprobado: 'Aprobado',
  rechazado: 'Rechazado',
  retirado: 'Retirado',
  sobre_la_mesa: 'Sobre la mesa',
}

export const TIPOS_VOTO = {
  unanimidad: 'por unanimidad',
  mayoria: 'por mayoría',
  desconocido: '',
}

export function nombreSesion(tipo) {
  return tipo === 'extraordinario' ? 'Pleno extraordinario' : 'Pleno ordinario'
}
