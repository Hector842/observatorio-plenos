// Contador privado de visitas (Vercel Web Analytics). No pinta nada en la web:
// los datos solo se ven en el panel de Vercel, en el apartado "Analytics".
import { inject, pageview } from '@vercel/analytics'

// Vercel ignora lo que va detrás de "#". Se convierte #/articulo/x en /articulo/x
// para que cada artículo cuente por separado.
export function sinAlmohadilla(evento) {
  const url = new URL(evento.url)
  if (url.hash.startsWith('#/')) url.pathname = url.hash.slice(1)
  url.hash = ''
  return { ...evento, url: url.toString() }
}

export function contarVisitas() {
  // La primera página la cuenta Vercel al cargar; las siguientes, aquí.
  inject({ beforeSend: sinAlmohadilla })
  window.addEventListener('hashchange', () => {
    const ruta = window.location.hash
    pageview({ path: ruta.startsWith('#/') ? ruta.slice(1) : '/' })
  })
}
