import { CONTACTO, NOMBRE } from './config.js'

// ✍️ Esta página es tuya: cámbiala como quieras para que suene a ti.
export default function AcercaDe() {
  return (
    <div className="contenedor pagina">
      <article className="articulo texto">
        <h1>Sobre el proyecto</h1>

        <h2>Por qué hago esto</h2>
        <p>
          En el Ayuntamiento se deciden cosas que nos tocan a todos: dónde se invierte, qué se construye, qué servicios se
          cambian. Y casi nadie de mi edad sabe qué se vota. Yo tampoco lo sabía.
        </p>
        <p>
          Los plenos se emiten en YouTube, pero duran horas y están llenos de lenguaje administrativo. Así que pensé: me los
          veo yo, los ordeno y los cuento claro. De ahí salió {NOMBRE}. Y ya puestos, también quiero explicar cómo funciona
          todo lo demás: cómo se reparten los escaños, qué es una investidura o por qué un presupuesto importa.
        </p>

        <h2>Mis reglas</h2>
        <ul>
          <li>Cuento lo que pasa, no lo que opino. Cada frase va con quien la dijo.</li>
          <li>Si no sé cómo votó cada grupo, no me lo invento.</li>
          <li>Si un resumen aún no está revisado del todo, sale marcado como <strong>borrador</strong>.</li>
          <li>Si me equivoco, lo corrijo y lo digo.</li>
          <li>No milito en ningún partido. Si eso cambia, lo pondré aquí.</li>
        </ul>

        <h2>Escríbeme</h2>
        <p>
          ¿Has visto un error? ¿Hay algo que no entiendes y quieres que lo explique? Me ayuda mucho saberlo.
          {CONTACTO ? <> Escríbeme a <a href={`mailto:${CONTACTO}`}><strong>{CONTACTO}</strong></a>.</> : ' Muy pronto pondré aquí cómo contactarme.'}
        </p>
      </article>
    </div>
  )
}
