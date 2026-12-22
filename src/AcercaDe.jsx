import { useEffect } from 'react'
import { CONTACTO, NOMBRE } from './config.js'

// ✍️ Esta página es tuya: cámbiala como quieras para que suene a ti.
// Está basada en lo que conté en la entrevista de COPE Don Benito Villanueva (diciembre de 2026).
const COPE = 'https://donbenito.com/hector-montero-el-joven-de-don-benito-que-quiere-acercar-la-politica-local-a-los-ciudadanos/'

export default function AcercaDe({ ancla }) {
  // #/acerca/colaborar baja directamente al apartado de colaboraciones
  useEffect(() => {
    if (ancla) document.getElementById(ancla)?.scrollIntoView()
  }, [ancla])

  return (
    <div className="contenedor pagina">
      <article className="articulo texto">
        <h1>Sobre el proyecto</h1>
        <p className="entradilla">
          {NOMBRE} cuenta lo que se decide en el Ayuntamiento de Don Benito de forma que se entienda. Está pensado sobre
          todo para gente joven, pero vale para cualquiera que quiera saber qué pasa en su pueblo.
        </p>

        <h2>Quién está detrás</h2>
        <p>
          Me llamo <strong>Héctor Montero</strong>, soy de Don Benito y estudio segundo de Bachillerato. Llevo el proyecto
          yo solo: veo los plenos, los resumo, escribo los artículos y preparo lo que sale en redes.
        </p>

        <h2>Cómo empezó</h2>
        <p>
          Por algo muy simple: quise enterarme de qué pasaba en los plenos y me costó. Los vídeos duran horas, los debates
          van rápido y muchas palabras no se entienden si no sabes de qué va. Y a mi alrededor tampoco se sabían cosas
          básicas, como cómo se reparten los concejales o cómo funciona una investidura.
        </p>
        <p>
          En el Ayuntamiento se deciden cosas que nos tocan a todos: dónde se invierte, qué se construye, qué servicios
          cambian o cuánto pagamos de impuestos. Me parecía raro que casi nadie de mi edad supiera qué se vota. Así que
          pensé: me los veo yo, los ordeno y los cuento claro.
        </p>

        <h2>Cómo funciona</h2>
        <ul>
          <li><strong>En Instagram y TikTok</strong> subo resúmenes cortos, de 20 o 30 segundos, para enterarte de lo importante de un vistazo.</li>
          <li><strong>En esta web</strong> está todo lo demás: cada punto del pleno, cómo votó cada grupo y lo que dijo cada uno, además de explicaciones de cómo funciona la política.</li>
          <li><strong>Todo sale de fuentes públicas</strong>: los vídeos de los plenos que publica el Ayuntamiento y, cuando salen, las actas oficiales, con las que contrasto cada resumen.</li>
        </ul>

        <h2>Mis reglas</h2>
        <ul>
          <li>Cuento lo que pasa, no lo que opino. Cada frase va con quien la dijo.</li>
          <li>Cuando hay dos versiones, pongo las dos, tal como se dijeron.</li>
          <li>Si no sé cómo votó cada grupo, no me lo invento.</li>
          <li>Si me equivoco, lo corrijo y lo digo.</li>
          <li>No milito en ningún partido. Si eso cambia, lo pondré aquí.</li>
        </ul>

        <h2>Lo que viene</h2>
        <p>
          Cada mes, el resumen del pleno de Don Benito. Más adelante me gustaría ampliarlo a otros pueblos de la comarca y,
          cuando algo nos afecte directamente, explicar también temas de política extremeña y nacional. Pero sin prisa:
          primero, hacerlo bien aquí.
        </p>

        <h2>En los medios</h2>
        <ul>
          <li>
            <strong>COPE Don Benito Villanueva</strong>, diciembre de 2026: entrevista de David Frutos.{' '}
            <a href={COPE} target="_blank" rel="noreferrer">Leer el artículo</a> ·{' '}
            <a href="#/articulo/entrevista-cope">Lo que conté aquí</a>
          </li>
        </ul>

        <h2 id="colaborar">Colaboraciones</h2>
        <p>
          Si tienes un comercio, una empresa o una asociación y te gustaría colaborar con {NOMBRE}, escríbeme
          {CONTACTO ? <> a <a href={`mailto:${CONTACTO}?subject=Colaboración`}><strong>{CONTACTO}</strong></a></> : null} y
          lo hablamos. Para que el proyecto siga siendo independiente, hay tres cosas que no cambian:
        </p>
        <ul>
          <li>Nadie que colabore decide ni revisa lo que cuento.</li>
          <li>No acepto colaboraciones de partidos políticos, de instituciones públicas ni de empresas que trabajan para el Ayuntamiento.</li>
          <li>Cualquier colaboración aparece señalada como tal, para que se vea claro.</li>
        </ul>

        <h2>Síguelo y escríbeme</h2>
        <p>
          En Instagram y TikTok estoy como <strong>@politicadecerca.db</strong>. ¿Has visto un error? ¿Hay algo del pueblo
          que quieras entender? ¿Eres de otro pueblo y te gustaría que contara sus plenos?
          {CONTACTO ? <> Escríbeme a <a href={`mailto:${CONTACTO}`}><strong>{CONTACTO}</strong></a>. Me ayuda mucho saberlo.</> : ' Me ayuda mucho saberlo.'}
        </p>
      </article>
    </div>
  )
}
