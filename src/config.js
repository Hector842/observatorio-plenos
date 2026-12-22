// ⚙️ Ajustes generales de la web. Cambia aquí el nombre, el lema o el contacto
// y se actualiza en todas las páginas.

export const NOMBRE = 'Política de cerca'
export const LEMA = 'La política, explicada claro y desde Don Benito.'

// Tu correo o tu Instagram para que la gente pueda escribirte. Déjalo en '' si no quieres que salga.
// Ejemplo: export const CONTACTO = 'politicadecerca@gmail.com'
export const CONTACTO = 'hector8420xd@gmail.com'

// Texto del pie de página. Si algún día te afilias a un partido, cámbialo aquí y dilo en src/AcercaDe.jsx.
export const PIE =
  'Proyecto personal e independiente. Los resúmenes de plenos se hacen a partir de los vídeos públicos del Ayuntamiento de Don Benito y no sustituyen al acta oficial.'

// Secciones de la web. "ruta" es la dirección y "id" es lo que pones en "seccion:" en cada artículo.
export const SECCIONES = [
  {
    id: 'plenos',
    ruta: '/plenos',
    titulo: 'Plenos de Don Benito',
    corto: 'Plenos',
    descripcion: 'Qué se vota cada mes en el Ayuntamiento, quién pregunta qué y qué responde el gobierno.',
  },
  {
    id: 'explica',
    ruta: '/explica',
    titulo: 'Entiende la política',
    corto: 'Explicaciones',
    descripcion: 'Cómo funcionan las cosas: escaños, plenos, investiduras, presupuestos… sin tecnicismos.',
  },
  {
    id: 'actualidad',
    ruta: '/actualidad',
    titulo: 'Actualidad',
    corto: 'Actualidad',
    descripcion: 'Claves para entender lo que está pasando ahora: elecciones, pactos e investiduras.',
  },
]

// Redes sociales: salen como botones en la portada y en el pie de todas las páginas.
export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/politicadecerca.db/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@politicadecerca.db' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/politicadecercadb' },
]
