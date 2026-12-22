import { marked } from 'marked'

// Lee todos los archivos .md de src/articulos. Para publicar un artículo nuevo basta con crear un .md ahí.
const archivos = import.meta.glob('./articulos/*.md', { query: '?raw', import: 'default', eager: true })

// La cabecera de cada artículo va entre dos líneas "---", con líneas del tipo "clave: valor".
function leerCabecera(texto) {
  const m = texto.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
  if (!m) return { datos: {}, cuerpo: texto }
  const datos = {}
  for (const linea of m[1].split('\n')) {
    const i = linea.indexOf(':')
    if (i > 0) datos[linea.slice(0, i).trim()] = linea.slice(i + 1).trim().replace(/^["']|["']$/g, '')
  }
  return { datos, cuerpo: m[2] }
}

function hoy() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const ARTICULOS = Object.entries(archivos)
  .map(([ruta, texto]) => {
    const slug = ruta.split('/').pop().replace(/\.md$/, '')
    const { datos, cuerpo } = leerCabecera(texto)
    const palabras = cuerpo.split(/\s+/).length
    return {
      slug,
      titulo: datos.titulo || slug,
      seccion: datos.seccion || 'explica',
      fecha: datos.fecha || '',
      resumen: datos.resumen || '',
      icono: datos.icono || '',
      // El dato que sale en grande en la tarjeta de la portada (p. ej. dato: 11 y dato_texto: concejales hacen falta para gobernar)
      dato: datos.dato || '',
      datoTexto: datos.dato_texto || '',
      borrador: datos.borrador === 'si' || datos.borrador === 'sí',
      minutos: Math.max(1, Math.round(palabras / 200)),
      cuerpo,
    }
  })
  // Un artículo con fecha futura no se muestra hasta ese día (así se pueden dejar programados).
  .filter((a) => !a.borrador && (!a.fecha || a.fecha <= hoy()))
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

export function articulosDe(seccion) {
  return ARTICULOS.filter((a) => a.seccion === seccion)
}

export function buscarArticulo(slug) {
  return ARTICULOS.find((a) => a.slug === slug)
}

// Divide el texto en trozos de HTML y "piezas interactivas" escritas como [[nombre]] en una línea sola.
export function trocear(cuerpo) {
  return cuerpo.split(/^\[\[([a-z0-9-]+)\]\]\s*$/m).map((trozo, i) =>
    i % 2 === 1 ? { pieza: trozo } : { html: marked.parse(trozo) }
  )
}
