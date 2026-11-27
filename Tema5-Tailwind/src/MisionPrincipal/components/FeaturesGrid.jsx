// QUÉ: Catálogo declarativo de funcionalidades de MTG Grimorio.
// POR QUÉ: Permite generar la rejilla de 6 tarjetas mediante .map() y mantener una única fuente de datos.
// ALTERNATIVA DESCARTADA: Escribir seis bloques <article> repetidos a mano o usar bucles imperativos.
const HERRAMIENTAS_GRIMORIO = [
  {
    id: 'curva-mana',
    titulo: 'Analizador de Curva de Maná',
    descripcion:
      'Calcula probabilidades de robo por turno, distribución de costes convertidos y fuentes de color necesarias para evitar atascos.',
    etiqueta: 'Estadística',
    simbolo: '💧',
    claseGema: 'bg-mana-blue text-white',
  },
  {
    id: 'sinergias-comandante',
    titulo: 'Motor de Sinergias EDH',
    descripcion:
      'Detecta combos infinitos, tutores y cartas clave compatibles con la identidad de color de tu Comandante.',
    etiqueta: 'Commander',
    simbolo: '☀️',
    claseGema: 'bg-mana-white text-grimorio-ink',
  },
  {
    id: 'diario-torneos',
    titulo: 'Crónica de Rondas y Torneos',
    descripcion:
      'Registra resultados al mejor de tres, porcentajes de victoria contra cada arquetipo del meta y notas de banquillo.',
    etiqueta: 'Competitivo',
    simbolo: '🔥',
    claseGema: 'bg-mana-red text-white',
  },
  {
    id: 'boveda-coleccion',
    titulo: 'Bóveda de Colección Física',
    descripcion:
      'Cataloga ediciones foil, idiomas y estado de conservación, vinculando automáticamente qué cartas están asignadas a cada mazo.',
    etiqueta: 'Inventario',
    simbolo: '🌲',
    claseGema: 'bg-mana-green text-white',
  },
  {
    id: 'simulador-mano',
    titulo: 'Simulador de Mulligan Londres',
    descripcion:
      'Prueba manos iniciales de siete cartas en segundos y evalúa decisiones de mulligan antes de acudir a la mesa.',
    etiqueta: 'Práctica',
    simbolo: '💀',
    claseGema: 'bg-mana-black text-grimorio-ivory',
  },
  {
    id: 'exportacion-universal',
    titulo: 'Exportación Multiformato',
    descripcion:
      'Genera listas listas para imprimir hojas oficiales de torneo DCI o importar directamente en plataformas digitales.',
    etiqueta: 'Utilidad',
    simbolo: '✦',
    claseGema: 'bg-grimorio-gold text-grimorio-void',
  },
];

export default function FeaturesGrid() {
  return (
    <section
      id="features"
      className="border-b border-grimorio-bronze/20 py-14 md:py-20 xl:py-24 dark:border-grimorio-gold/20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        {/* Encabezado de sección */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-grimorio-bronze uppercase dark:text-grimorio-gold">
            La Biblioteca Arcana
          </span>
          <h2 className="mt-2 font-grimorio text-2xl font-extrabold tracking-wide text-grimorio-ink sm:text-3xl md:text-4xl dark:text-grimorio-ivory">
            Herramientas forjadas para cada formato
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-grimorio-ash md:text-base dark:text-grimorio-mist">
            Desde la construcción inicial del mazo hasta el análisis post-torneo, cada módulo está diseñado para ofrecer claridad inmediata.
          </p>
        </div>

        {/* Rejilla responsive con CSS Grid: 1 col (360px) -> 2 cols (768px) -> 3 cols (1280px) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {HERRAMIENTAS_GRIMORIO.map((herramienta) => (
            <article
              key={herramienta.id}
              className="flex flex-col justify-between rounded-2xl border border-grimorio-bronze/30 bg-grimorio-vellum p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-grimorio-bronze hover:shadow-md dark:border-grimorio-gold/25 dark:bg-grimorio-obsidian dark:hover:border-grimorio-gold"
            >
              <div>
                {/* Cabecera interna de la tarjeta con Flexbox */}
                <div className="flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold shadow-xs ${herramienta.claseGema}`}
                  >
                    {herramienta.simbolo}
                  </span>
                  <span className="rounded-full border border-grimorio-bronze/30 px-3 py-0.5 text-xs font-semibold text-grimorio-bronze dark:border-grimorio-gold/30 dark:text-grimorio-gold">
                    {herramienta.etiqueta}
                  </span>
                </div>

                <h3 className="mt-5 font-grimorio text-lg font-bold text-grimorio-ink dark:text-grimorio-ivory">
                  {herramienta.titulo}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-grimorio-ash dark:text-grimorio-mist">
                  {herramienta.descripcion}
                </p>
              </div>

              <div className="mt-6 border-t border-grimorio-bronze/15 pt-3 text-xs font-semibold text-grimorio-bronze dark:border-grimorio-gold/15 dark:text-grimorio-gold">
                Disponible en web y móvil →
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}