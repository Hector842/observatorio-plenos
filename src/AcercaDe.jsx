// Pon aquí tu correo o tu Instagram para que la gente pueda avisar de errores.
// Ejemplo: const CONTACTO = 'observatorioplenos@gmail.com'
const CONTACTO = ''

export default function AcercaDe() {
  return (
    <article className="texto">
      <a href="#/" className="volver">← Todos los plenos</a>
      <h1>Sobre el proyecto</h1>
      <p>
        El Observatorio de plenos de Don Benito resume cada sesión del pleno municipal en un formato fácil de leer, sobre
        todo para gente joven que no tiene tres horas para ver el vídeo completo.
      </p>
      <h2>Cómo se hace</h2>
      <p>
        Partimos del vídeo público que el Ayuntamiento sube a YouTube y de su transcripción automática. Con ella se prepara
        un resumen por puntos y después se revisa a mano. Mientras no está revisado del todo, el pleno aparece marcado como
        <strong> borrador</strong>.
      </p>
      <h2>Reglas</h2>
      <ul className="lista-simple">
        <li>No opinamos ni valoramos. Cada afirmación se atribuye a quien la hace.</li>
        <li>No deducimos votos: si no se dice cómo votó cada grupo, no lo ponemos.</li>
        <li>Lo que no está claro se marca como pendiente de revisar.</li>
        <li>Este resumen no sustituye al acta oficial del Ayuntamiento.</li>
      </ul>
      <h2>¿Has visto un error?</h2>
      <p>
        Si algo está mal (un nombre, una cifra, un voto), avísanos y lo corregimos.
        {CONTACTO && <> Escríbenos a <strong>{CONTACTO}</strong>.</>}
      </p>
    </article>
  )
}
