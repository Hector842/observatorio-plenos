// Esquemas paso a paso que se pueden meter en los artículos.
function Pasos({ titulo, pasos }) {
  return (
    <div className="grafico">
      <p className="grafico-titulo">{titulo}</p>
      <ol className="pasos">
        {pasos.map((p, i) => (
          <li key={i} className={p.final ? 'paso paso-final' : 'paso'}>
            <span className="paso-n">{p.icono ?? i + 1}</span>
            <div>
              <strong>{p.titulo}</strong>
              {p.texto && <p>{p.texto}</p>}
              {p.si && <p className="paso-rama">✔ {p.si}</p>}
              {p.no && <p className="paso-rama">✘ {p.no}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function EsquemaInvestidura() {
  return (
    <Pasos
      titulo="La investidura en el Congreso, de un vistazo"
      pasos={[
        { titulo: 'Consultas del Rey', texto: 'Habla con los partidos y propone un candidato.' },
        { titulo: 'Debate de investidura', texto: 'El candidato presenta su programa y los grupos responden.' },
        { titulo: '1.ª votación: mayoría absoluta', si: '176 síes o más: es presidente.', no: 'Si no los tiene, se vuelve a votar.' },
        { titulo: '48 horas después, 2.ª votación: mayoría simple', si: 'Más síes que noes: es presidente.', no: 'Si no, se puede proponer a otro candidato.' },
        { icono: '⏱', titulo: 'Dos meses desde la 1.ª votación', texto: 'Si en ese plazo nadie consigue la investidura, se disuelven las Cortes y se repiten las elecciones.', final: true },
      ]}
    />
  )
}

export function EsquemaAlcalde() {
  return (
    <Pasos
      titulo="Y en el Ayuntamiento"
      pasos={[
        { titulo: 'Se presentan los cabezas de lista', texto: 'En la sesión en que se constituye el Ayuntamiento.' },
        { titulo: 'Votan los concejales', si: 'Si uno tiene mayoría absoluta (11 de 21 en Don Benito), es alcalde.', no: 'Si nadie la tiene…' },
        { icono: '🏛️', titulo: 'Alcalde: el cabeza de la lista más votada', texto: 'Sin segunda vuelta ni repetición.', final: true },
      ]}
    />
  )
}

export function PasosPleno() {
  return (
    <Pasos
      titulo="Así va un pleno"
      pasos={[
        { icono: '📋', titulo: 'Orden del día', texto: 'Se publica antes: qué se va a tratar.' },
        { icono: '🗂️', titulo: 'Comisión informativa', texto: 'Los puntos se estudian antes, en grupos más pequeños.' },
        { icono: '🗳️', titulo: 'Debate y votación', texto: 'Punto por punto: a favor, en contra o abstención.' },
        { icono: '⚡', titulo: 'Mociones y urgencias', texto: 'Propuestas de los grupos y temas que no estaban previstos.' },
        { icono: '❓', titulo: 'Ruegos y preguntas', texto: 'La oposición pregunta y el gobierno responde.', final: true },
      ]}
    />
  )
}

// Las dos fechas de apertura comercial de 2027 en forma de hoja de calendario.
export function FechasApertura() {
  const dias = [
    { dia: 29, mes: 'Marzo', semana: 'Lunes', nombre: 'Lunes de Pascua', nota: '' },
    { dia: 26, mes: 'Diciembre', semana: 'Domingo', nombre: 'Tras la Navidad', nota: 'Domingo de compras navideñas' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Los comercios de Don Benito podrán abrir en 2027…</p>
      <div className="calendario">
        {dias.map((d) => (
          <div key={d.dia} className="hoja">
            <div className="hoja-mes">{d.mes} 2027</div>
            <div className="hoja-dia">{d.dia}</div>
            <div className="hoja-semana">{d.semana}</div>
            <div className="hoja-nombre">{d.nombre}</div>
          </div>
        ))}
      </div>
      <p className="nota" style={{ textAlign: 'center', marginTop: 12 }}>Aprobado por unanimidad en el pleno del 30 de noviembre de 2026.</p>
    </div>
  )
}

// Cómo se aprueba un reglamento municipal.
export function PasosReglamento() {
  return (
    <Pasos
      titulo="Cómo se aprueba un reglamento municipal"
      pasos={[
        { icono: '✅', titulo: 'Aprobación inicial en el pleno', texto: 'Es lo que pasó el 30 de noviembre.' },
        { icono: '📢', titulo: 'Información pública (mínimo 30 días)', texto: 'Se publica en el Boletín Oficial de la Provincia y cualquiera puede leerlo y presentar alegaciones.' },
        { icono: '⚖️', titulo: 'Aprobación definitiva', si: 'Si hay alegaciones, el pleno las estudia y vota la versión final.', no: 'Si no hay ninguna, la aprobación inicial pasa a ser definitiva sin otra votación.' },
        { icono: '📗', titulo: 'Publicación del texto completo y entrada en vigor', final: true },
      ]}
    />
  )
}

// Tarjetas numeradas para resúmenes tipo "los 3 temas".
export function TresTemas() {
  const temas = [
    { n: 1, icono: '🛍️', titulo: 'Festivos con tiendas abiertas', texto: 'El 29 de marzo y el 26 de diciembre de 2027.', estado: 'Aprobado', enlace: '#/articulo/festivos-comercio-2027' },
    { n: 2, icono: '♻️', titulo: 'El punto limpio cambia de manos', texto: 'Lo gestiona una empresa. El PSOE habla de "privatización"; el gobierno, de mejora.', estado: 'Debate', enlace: '#/articulo/punto-limpio-don-benito' },
    { n: 3, icono: '👕', titulo: 'Contenedores de ropa y aceite', texto: 'Retirados de la calle. La oposición pide reponerlos ya.', estado: 'Pendiente', enlace: '#/pleno/2026-11-30-ordinario' },
  ]
  return (
    <div className="tres-temas">
      {temas.map((t) => (
        <a key={t.n} href={t.enlace} className="tema">
          <span className="tema-n">{t.n}</span>
          <span className="tema-icono" aria-hidden="true">{t.icono}</span>
          <strong>{t.titulo}</strong>
          <span className="tema-texto">{t.texto}</span>
          <span className="etiqueta">{t.estado}</span>
        </a>
      ))}
    </div>
  )
}

// Barras horizontales sencillas. datos: [{ etiqueta, valor, texto, destacar }]
export function Barras({ titulo, datos, pie }) {
  const max = Math.max(...datos.map((d) => d.valor))
  return (
    <div className="grafico">
      <p className="grafico-titulo">{titulo}</p>
      <ul className="barras">
        {datos.map((d) => (
          <li key={d.etiqueta} className={d.destacar ? 'destacar' : ''}>
            <span className="barras-etiqueta">{d.etiqueta}</span>
            <span className="barras-pista">
              <span className="barras-relleno" style={{ width: `${(d.valor / max) * 100}%` }} />
            </span>
            <span className="barras-valor">{d.texto}</span>
          </li>
        ))}
      </ul>
      {pie && <p className="nota">{pie}</p>}
    </div>
  )
}

export function SueldosAlcaldia() {
  return (
    <Barras
      titulo="Sueldo de la alcaldía, al año (brutos)"
      datos={[
        { etiqueta: 'Badajoz', valor: 76475, texto: '76.475 €' },
        { etiqueta: 'Mérida', valor: 73067, texto: '73.067 €' },
        { etiqueta: 'Villanueva de la Serena', valor: 58716, texto: '58.716 €' },
        { etiqueta: 'Don Benito', valor: 38200, texto: '38.200 €', destacar: true },
      ]}
      pie="Don Benito: sueldo aprobado en julio de 2025. Resto de ciudades: datos de 2024 del Ministerio para la Transformación Digital y de la Función Pública (ISPA, lo cobrado en 2024)."
    />
  )
}

export function TiposDedicacion() {
  const tipos = [
    { icono: '💼', titulo: 'Dedicación exclusiva', cifra: '37.500 €', texto: 'Al año. Trabajan solo para el Ayuntamiento, a jornada completa.' },
    { icono: '🕐', titulo: 'Dedicación parcial', cifra: '22.500 €', texto: 'Al año. Compaginan el cargo con otro trabajo.' },
    { icono: '🪑', titulo: 'Sin dedicación', cifra: '250 € por pleno', texto: 'Sin sueldo fijo: cobran por cada reunión a la que van (pleno, Junta de Gobierno, comisiones).' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Tres formas de cobrar</p>
      <div className="tipos">
        {tipos.map((t) => (
          <div key={t.titulo} className="tipo">
            <span className="tipo-icono" aria-hidden="true">{t.icono}</span>
            <strong>{t.titulo}</strong>
            <span className="tipo-cifra">{t.cifra}</span>
            <span className="tipo-texto">{t.texto}</span>
          </div>
        ))}
      </div>
      <p className="nota">Cifras aprobadas por el pleno en junio de 2023, al empezar el mandato.</p>
    </div>
  )
}

export function CincoCosas() {
  const cosas = [
    { icono: '💼', titulo: 'Trabajo', texto: 'Hasta un 65 % menos de impuesto de obras para empresas que creen empleo fijo.', ancla: 'trabajo' },
    { icono: '🏠', titulo: 'Vivienda', texto: 'La mitad de impuesto para construir viviendas de protección oficial.', ancla: 'vivienda' },
    { icono: '🗣️', titulo: 'Idiomas', texto: 'La nueva Escuela Oficial de Idiomas, declarada de especial interés.', ancla: 'idiomas' },
    { icono: '🛍️', titulo: 'Si trabajas en una tienda', texto: '29 de marzo y 26 de diciembre de 2027: apertura especial.', ancla: 'tiendas' },
    { icono: '🗳️', titulo: 'Tu primer voto', texto: 'Municipales previstas para el 23 de mayo de 2027.', ancla: 'voto' },
  ]
  return (
    <div className="tres-temas">
      {cosas.map((c, i) => (
        <div key={c.ancla} className="tema">
          <span className="tema-n">{i + 1}</span>
          <span className="tema-icono" aria-hidden="true">{c.icono}</span>
          <strong>{c.titulo}</strong>
          <span className="tema-texto">{c.texto}</span>
        </div>
      ))}
    </div>
  )
}

// Tarjetas con icono, cifra y texto. datos: [{ icono, titulo, cifra, texto }]
function Tarjetas({ titulo, datos, pie }) {
  return (
    <div className="grafico">
      <p className="grafico-titulo">{titulo}</p>
      <div className="tipos tipos-tres">
        {datos.map((d) => (
          <div key={d.titulo} className="tipo">
            {d.icono && <span className="tipo-icono" aria-hidden="true">{d.icono}</span>}
            {d.cifra && <span className="tipo-cifra">{d.cifra}</span>}
            <strong>{d.titulo}</strong>
            {d.texto && <span className="tipo-texto">{d.texto}</span>}
          </div>
        ))}
      </div>
      {pie && <p className="nota">{pie}</p>}
    </div>
  )
}

// Fila de iconos con algunos destacados: "1 de cada 5", "1 de 4"…
function DeCada({ titulo, icono, total, destacados, texto, pie }) {
  return (
    <div className="grafico">
      <p className="grafico-titulo">{titulo}</p>
      <div className="de-cada" role="img" aria-label={`${destacados} de ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < destacados ? 'on' : ''}>{icono}</span>
        ))}
      </div>
      <p className="de-cada-texto">{texto}</p>
      {pie && <p className="nota">{pie}</p>}
    </div>
  )
}

// Lo que dice cada parte, pregunta a pregunta y con el mismo espacio.
function DosVersiones({ filas }) {
  return (
    <div className="grafico">
      <p className="grafico-titulo">Las dos versiones, de un vistazo</p>
      {filas.map((f) => (
        <div key={f.tema} className="versiones">
          <p className="versiones-tema">{f.icono} {f.tema}</p>
          <div><span>PSOE (oposición)</span>{f.oposicion}</div>
          <div><span>PP y SDB (gobierno)</span>{f.gobierno}</div>
        </div>
      ))}
      <p className="nota">SDB: Siempre Don Benito.</p>
    </div>
  )
}

export function PlenoLimpiezaCifras() {
  return (
    <Tarjetas
      titulo="El pleno, en tres cifras"
      datos={[
        { icono: '⏱️', cifra: '31 min', titulo: 'de debate' },
        { icono: '📋', cifra: '1', titulo: 'solo tema: la limpieza' },
        { icono: '🗳️', cifra: '0', titulo: 'votaciones: era un debate' },
      ]}
    />
  )
}

export function PalomasProbado() {
  return (
    <Tarjetas
      titulo="Lo que se ha probado con las palomas"
      datos={[
        { icono: '🌾', titulo: 'Pienso' },
        { icono: '🪤', titulo: 'Jaulas' },
        { icono: '🦅', titulo: 'Halcones' },
      ]}
      pie="Según contó Miguel Ángel Adámez (Siempre Don Benito) en el pleno."
    />
  )
}

export function Barredoras() {
  return (
    <DeCada
      titulo="Las barredoras de Agrimusa"
      icono="🧹"
      total={4}
      destacados={1}
      texto="Solo 1 de las 4 funciona de forma aceptable"
      pie="Según Ángel Luis Valadés (PP), con datos de los técnicos de Agrimusa."
    />
  )
}

export function VersionesLimpieza() {
  return (
    <DosVersiones
      filas={[
        { icono: '📍', tema: '¿Es general?', oposicion: 'Sí, en todos los barrios.', gobierno: 'No, son momentos puntuales.' },
        { icono: '📅', tema: '¿Desde cuándo?', oposicion: 'Es de ahora: las aceras no estaban así en 2019.', gobierno: 'Los problemas vienen de años anteriores.' },
        { icono: '🐦', tema: '¿Y las palomas?', oposicion: 'Se soluciona limpiando.', gobierno: 'Se limpia, pero vuelven a manchar.' },
        { icono: '🔎', tema: '¿Por qué pasa?', oposicion: 'Mala gestión y privatizaciones.', gobierno: 'Máquinas averiadas, incivismo y problemas heredados.' },
      ]}
    />
  )
}

export function AusenciasAgrimusa() {
  return (
    <DeCada
      titulo="Qué significa un 20 % de absentismo"
      icono="🧍"
      total={5}
      destacados={1}
      texto="De cada 5 personas, falta 1"
      pie="Cerca del 20 %, según Miguel Ángel Adámez (Siempre Don Benito) en el pleno."
    />
  )
}

export function VersionesAgrimusa() {
  return (
    <DosVersiones
      filas={[
        { icono: '👤', tema: '¿Por qué falta gente?', oposicion: 'Por el mal trato y el desánimo.', gobierno: 'Habría que estudiar la razón, pero así es difícil que funcione.' },
        { icono: '💶', tema: 'Sueldos desiguales', oposicion: 'Los mantiene el gobierno actual.', gobierno: 'Los permitió el gobierno anterior.' },
        { icono: '📅', tema: '¿De cuándo es el problema?', oposicion: 'Ha ido a peor con este gobierno.', gobierno: 'Viene de la etapa del PSOE.' },
        { icono: '🔮', tema: 'El futuro', oposicion: 'El PP quiere privatizarla.', gobierno: 'Convenio renovado en enero.' },
      ]}
    />
  )
}

export function VotosPresidenciaCongreso() {
  return (
    <Barras
      titulo="Votación para presidir el Congreso"
      datos={[
        { etiqueta: 'Cayetana Álvarez de Toledo (PP)', valor: 186, texto: '186', destacar: true },
        { etiqueta: 'Francina Armengol (PSOE)', valor: 157, texto: '157' },
        { etiqueta: 'En blanco', valor: 7, texto: '7' },
      ]}
      pie="Votaron los 350 diputados. Hacían falta 176 para ganar en la primera votación."
    />
  )
}

export function MesaCongreso2026() {
  const partidos = [
    { nombre: 'PP', n: 3, texto: 'Presidencia, una vicepresidencia y una secretaría.' },
    { nombre: 'PSOE', n: 3, texto: 'Dos vicepresidencias y una secretaría.' },
    { nombre: 'Vox', n: 2, texto: 'Una vicepresidencia y una secretaría.' },
    { nombre: 'ERC', n: 1, texto: 'Una secretaría.' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Los 9 puestos de la Mesa</p>
      <div className="tipos">
        {partidos.map((p) => (
          <div key={p.nombre} className="tipo">
            <strong>{p.nombre}</strong>
            <span className="tipo-cifra">{p.n}</span>
            <span className="tipo-texto">{p.texto}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PasosTrasConstitucion() {
  return (
    <Pasos
      titulo="De hoy a la investidura"
      pasos={[
        { titulo: 'Se forman los grupos parlamentarios', texto: 'Los partidos tienen cinco días para registrarlos.' },
        { titulo: 'El Rey habla con los partidos', texto: 'Las consultas se esperan para el 28 y el 29 de diciembre. Después propone un candidato.' },
        { titulo: 'Debate y votación de investidura', texto: 'Aún no tiene fecha. Se espera para enero, después de Reyes.' },
        { icono: '🗳️', titulo: 'Hay presidente del Gobierno', texto: 'Con 176 síes en la primera votación o, 48 horas después, con más síes que noes.', final: true },
      ]}
    />
  )
}

export function TicketExtremadura2027() {
  return (
    <Barras
      titulo="Los 24 € al día, repartidos"
      datos={[
        { etiqueta: 'Sanidad y dependencia', valor: 9.19, texto: '9,19 €', destacar: true },
        { etiqueta: 'Políticas económicas', valor: 5.12, texto: '5,12 €' },
        { etiqueta: 'Educación', valor: 4.5, texto: '4,50 €' },
        { etiqueta: 'Resto de políticas sociales', valor: 2.5, texto: '2,50 €' },
        { etiqueta: 'Todo lo demás', valor: 2.7, texto: '2,70 €' },
      ]}
      pie="Media por persona y día. Cuenta propia: cada partida entre 1.055.980 habitantes y 365 días."
    />
  )
}

export function VersionesExtremadura2027() {
  const versiones = [
    { nombre: 'PP', cifra: 'A favor', texto: 'Las llama el «Gordo de Navidad». Las defiende como «pagando menos y recibiendo más».' },
    { nombre: 'Vox', cifra: 'A favor', texto: 'Acusa a la oposición de querer «ahogar fiscalmente a las empresas y familias».' },
    { nombre: 'PSOE', cifra: 'En contra', texto: 'Dice que «el primer premio» es para las eléctricas y que las cuentas están infladas.' },
    { nombre: 'Unidas por Extremadura', cifra: 'En contra', texto: 'Las llama «un farol» y ve «ridículo» el efecto de la rebaja del IRPF.' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Qué dice cada grupo</p>
      <div className="tipos">
        {versiones.map((v) => (
          <div key={v.nombre} className="tipo">
            <strong>{v.nombre}</strong>
            <span className="tipo-cifra">{v.cifra}</span>
            <span className="tipo-texto">{v.texto}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function QuienEligePresidente() {
  return (
    <Tarjetas
      titulo="Quién hace qué"
      datos={[
        { icono: '🗳️', titulo: 'Tú', texto: 'Eliges a los 350 diputados del Congreso.' },
        { icono: '👑', titulo: 'El Rey', texto: 'Escucha a los partidos y propone un candidato.' },
        { icono: '🏛️', titulo: 'El Congreso', texto: 'Vota sí o no al candidato. Es quien decide.' },
      ]}
    />
  )
}

export function AgendaConsultas2026() {
  const dias = [
    { titulo: 'Lunes 28 de diciembre', cifra: '6 partidos', texto: 'UPN, Coalición Canaria, Municipalistas Primero Canarias, PNV, Compromís y Frente Amplio.' },
    { titulo: 'Martes 29 de diciembre', cifra: '3 partidos', texto: 'Vox, PSOE y PP, los tres con más diputados. El PP, el más votado, cierra la ronda.' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">La agenda: nueve reuniones en dos días</p>
      <div className="tipos">
        {dias.map((d) => (
          <div key={d.titulo} className="tipo">
            <strong>{d.titulo}</strong>
            <span className="tipo-cifra">{d.cifra}</span>
            <span className="tipo-texto">{d.texto}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SegundasVotaciones() {
  return (
    <>
      <Barras
        titulo="Mariano Rajoy, 29 de octubre de 2016 (2.ª votación)"
        datos={[
          { etiqueta: 'Sí', valor: 170, texto: '170', destacar: true },
          { etiqueta: 'No', valor: 111, texto: '111' },
          { etiqueta: 'Abstención', valor: 68, texto: '68' },
        ]}
      />
      <Barras
        titulo="Pedro Sánchez, 7 de enero de 2020 (2.ª votación)"
        datos={[
          { etiqueta: 'Sí', valor: 167, texto: '167', destacar: true },
          { etiqueta: 'No', valor: 165, texto: '165' },
          { etiqueta: 'Abstención', valor: 18, texto: '18' },
        ]}
      />
    </>
  )
}

export function ProrrogaDonBenito() {
  return (
    <Tarjetas
      titulo="Con el presupuesto prorrogado"
      datos={[
        { icono: '✅', titulo: 'Sigue', texto: 'El día a día: sueldos, limpieza y servicios que ya estaban en las cuentas de 2026.' },
        { icono: '⏸️', titulo: 'Espera', texto: 'Las cantidades nuevas que solo están en el presupuesto de 2027.' },
        { icono: '🚫', titulo: 'No se prorroga', texto: 'Lo que debía terminar en 2026 o se pagaba con ingresos reservados para eso.' },
      ]}
    />
  )
}

export function EsperaDonBenito() {
  return (
    <Barras
      titulo="Inversiones previstas para 2027"
      datos={[
        { etiqueta: '🛒 Mercado de Abastos (con fondos europeos)', valor: 1000000, texto: 'más de 1 millón €', destacar: true },
        { etiqueta: '⚽ Campo Celestino Mera: gradas y vestuarios', valor: 1000000, texto: '≈ 1 millón €', destacar: true },
        { etiqueta: '🏗️ Rehabilitar CETARSA', valor: 692000, texto: '692.000 €' },
        { etiqueta: '🛣️ Groizard, Primero de Mayo y otras calles', valor: 610000, texto: '610.000 €', destacar: true },
        { etiqueta: '🏊 Piscina climatizada', valor: 596200, texto: '596.200 €' },
        { etiqueta: '🏢 Instalaciones de CEPANSA', valor: 504000, texto: '504.000 €' },
        { etiqueta: '🚰 Red de agua potable', valor: 470000, texto: '≈ 470.000 €' },
        { etiqueta: '🌳 Zona verde del aparcamiento de La Zarza', valor: 400000, texto: '400.000 €', destacar: true },
        { etiqueta: '🏛️ Conservar edificios municipales', valor: 400000, texto: '400.000 €' },
        { etiqueta: '🦆 Lago de Las Albercas', valor: 250000, texto: '250.000 €', destacar: true },
      ]}
      pie="Cifras del Ayuntamiento. No es la lista completa. Destacadas, las que salen en el vídeo."
    />
  )
}

export function InversionesDeCada() {
  return (
    <DeCada
      titulo="¿Cuánto es para inversiones?"
      icono="💶"
      total={6}
      destacados={1}
      texto="1 de cada 6 euros: 8,28 de los 49,7 millones del presupuesto."
      pie="El resto se reparte entre los demás gastos del Ayuntamiento."
    />
  )
}

export function VersionesPresupuestoDonBenito() {
  const versiones = [
    { nombre: 'PSOE y Violeta Casado', cifra: 'Faltaba información', texto: 'Dicen que no tenían toda la documentación de Agrimusa para estudiar las cuentas. El PSOE había pedido suspender la reunión.' },
    { nombre: 'PP y Siempre Don Benito', cifra: 'Faltó la oposición', texto: 'Dicen que los papeles se podían consultar en el Ayuntamiento y que, como no acudieron, no hubo asistentes suficientes.' },
  ]
  return (
    <div className="grafico">
      <p className="grafico-titulo">Las dos versiones, de un vistazo</p>
      <div className="tipos">
        {versiones.map((v) => (
          <div key={v.nombre} className="tipo">
            <strong>{v.nombre}</strong>
            <span className="tipo-cifra">{v.cifra}</span>
            <span className="tipo-texto">{v.texto}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PasosPresupuestoDonBenito() {
  return (
    <Pasos
      titulo="El camino del presupuesto"
      pasos={[
        { icono: '🧹', titulo: 'Junta General de Agrimusa', texto: 'Tiene que ver las cuentas de la empresa municipal.' },
        { icono: '🗳️', titulo: 'Pleno: aprobación inicial', texto: 'Los concejales debaten y votan.' },
        { icono: '📢', titulo: '15 días de exposición pública', si: 'Si nadie reclama, queda aprobado del todo.', no: 'Si hay reclamaciones, el pleno tiene un mes para resolverlas.' },
        { icono: '📗', titulo: 'Se publica y entra en vigor', final: true },
      ]}
    />
  )
}

export function Agenda31Diciembre() {
  return (
    <Tarjetas
      titulo="Convocado para el jueves 31"
      datos={[
        { icono: '🧹', cifra: '8:00', titulo: 'Junta General de Agrimusa', texto: 'Hora según la COPE.' },
        { icono: '🏛️', cifra: '8:30', titulo: 'Pleno extraordinario', texto: 'Según la convocatoria oficial.' },
      ]}
    />
  )
}

export function PlenoPresupuestoCifras() {
  return (
    <Tarjetas
      titulo="El presupuesto, en tres cifras"
      datos={[
        { icono: '💶', cifra: '49,7 M€', titulo: 'En total', texto: 'Con las cuentas de Agrimusa incluidas.' },
        { icono: '🧍', cifra: '≈ 1.300 €', titulo: 'Por vecino', texto: 'El total dividido entre los 37.771 habitantes de 2024. No es lo que paga cada uno.' },
        { icono: '📢', cifra: '15 días', titulo: 'Para alegar', texto: 'Antes de que pueda entrar en vigor.' },
      ]}
    />
  )
}
