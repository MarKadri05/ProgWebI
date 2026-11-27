// QUÉ: Datos declarativos de los cinco colores de maná y métricas de la plataforma.
// POR QUÉ: Permite renderizar las gemas de maná y estadísticas con .map() evitando repetir JSX.
// ALTERNATIVA DESCARTADA: Escribir cinco bloques <span> idénticos a mano o usar bucles for.
const GEMAS_MANA = [
  { id: 'W', nombre: 'Blanco', simbolo: '☀️', claseColor: 'bg-mana-white text-grimorio-ink' },
  { id: 'U', nombre: 'Azul', simbolo: '💧', claseColor: 'bg-mana-blue text-white' },
  { id: 'B', nombre: 'Negro', simbolo: '💀', claseColor: 'bg-mana-black text-grimorio-ivory' },
  { id: 'R', nombre: 'Rojo', simbolo: '🔥', claseColor: 'bg-mana-red text-white' },
  { id: 'G', nombre: 'Verde', simbolo: '🌲', claseColor: 'bg-mana-green text-white' },
];

const ESTADISTICAS_GRIMORIO = [
  { valor: '+27.000', etiqueta: 'Cartas indexadas' },
  { valor: '99,4 %', etiqueta: 'Precisión de curva' },
  { valor: 'Formato', etiqueta: 'Commander & Standard' },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-grimorio-bronze/20 py-12 md:py-20 xl:py-24 dark:border-grimorio-gold/20"
    >
      {/* Halo ambiental sutil usando los tokens arcanos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-grimorio-gold/15 blur-3xl dark:bg-grimorio-gold/10"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-8 xl:grid-cols-12 xl:gap-12 xl:px-12">
        {/* Columna izquierda: Mensaje principal y llamadas a la acción */}
        <div className="motion-safe:animate-summon flex flex-col items-center text-center xl:col-span-7 xl:items-start xl:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-grimorio-bronze/40 bg-grimorio-vellum px-3.5 py-1 text-xs font-bold tracking-widest text-grimorio-bronze uppercase shadow-xs dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian dark:text-grimorio-gold">
            <span aria-hidden="true">✦</span>
            <span>Edición Multiverso · v4.0</span>
          </span>

          <h1 className="mt-5 font-grimorio text-3xl leading-tight font-extrabold tracking-wide text-grimorio-ink sm:text-4xl md:text-5xl xl:text-6xl dark:text-grimorio-ivory">
            Forja tu{' '}
            <span className="text-grimorio-bronze dark:text-grimorio-gold">
              Grimorio
            </span>
            , domina cada partida
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-grimorio-ash md:text-lg dark:text-grimorio-mist">
            Analiza tu curva de maná al instante, equilibra sinergias de comandante y registra tus rondas de torneo desde un único grimorio arcano diseñado para Planeswalkers.
          </p>

          {/* Botones CTA: apilados en 360px, en fila desde sm: (640px) */}
          <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
            <a
              href="#planes"
              className="inline-flex items-center justify-center rounded-xl bg-grimorio-gold px-6 py-3.5 text-sm font-bold text-grimorio-void shadow-md transition hover:brightness-105 focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:ring-offset-2 focus-visible:outline-none dark:focus-visible:ring-offset-grimorio-void"
            >
              Invocar Grimorio Gratis
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-xl border border-grimorio-bronze/50 bg-grimorio-vellum px-6 py-3.5 text-sm font-semibold text-grimorio-ink transition hover:bg-grimorio-gold/15 focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian dark:text-grimorio-ivory dark:hover:bg-grimorio-gold/10"
            >
              Explorar Herramientas
            </a>
          </div>

          {/* Métricas rápidas del producto */}
          <dl className="mt-10 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-grimorio-bronze/20 pt-6 dark:border-grimorio-gold/20">
            {ESTADISTICAS_GRIMORIO.map((stat) => (
              <div key={stat.etiqueta}>
                <dt className="text-xs font-medium text-grimorio-ash dark:text-grimorio-mist">
                  {stat.etiqueta}
                </dt>
                <dd className="mt-1 font-grimorio text-base font-bold text-grimorio-bronze sm:text-lg dark:text-grimorio-gold">
                  {stat.valor}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Columna derecha: Vista previa visual de Carta/Mazo con los 5 tokens de maná */}
        <div className="motion-safe:animate-summon xl:col-span-5">
          <article
            aria-label="Vista previa de análisis de mazo"
            className="mx-auto max-w-md rounded-2xl border-2 border-grimorio-bronze/40 bg-grimorio-vellum p-5 shadow-xl transition-colors duration-300 sm:p-6 dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian"
          >
            {/* Cabecera de la carta de muestra */}
            <div className="flex items-center justify-between gap-2 border-b border-grimorio-bronze/20 pb-3 dark:border-grimorio-gold/20">
              <span className="font-grimorio text-sm font-bold text-grimorio-bronze sm:text-base dark:text-grimorio-gold">
                Archivo de Atraxa · Commander
              </span>
              <span className="rounded-md bg-grimorio-gold/20 px-2.5 py-0.5 text-xs font-bold text-grimorio-bronze dark:text-grimorio-gold">
                100 Cartas
              </span>
            </div>

            {/* Marco ilustrativo central con gradiente v4 */}
            <div className="mt-4 rounded-xl border border-grimorio-bronze/30 bg-linear-to-br from-grimorio-parchment via-grimorio-gold/15 to-grimorio-parchment p-5 dark:border-grimorio-gold/30 dark:from-grimorio-void dark:via-grimorio-gold/10 dark:to-grimorio-void">
              <p className="text-xs font-semibold tracking-wider text-grimorio-ash uppercase dark:text-grimorio-mist">
                Distribución de Maná Activa
              </p>

              {/* Píldoras de los 5 colores de maná de @theme */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {GEMAS_MANA.map((gema) => (
                  <span
                    key={gema.id}
                    title={`Maná ${gema.nombre}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold shadow-xs ${gema.claseColor}`}
                  >
                    <span aria-hidden="true">{gema.simbolo}</span>
                    <span>{gema.id}</span>
                  </span>
                ))}
              </div>

              {/* Barra simulada de curva de maná */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-xs font-medium text-grimorio-ash dark:text-grimorio-mist">
                  <span>Coste medio de maná (CMC)</span>
                  <span className="font-bold text-grimorio-ink dark:text-grimorio-ivory">2.48</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-grimorio-bronze/15 dark:bg-grimorio-gold/15">
                  <div className="h-full w-3/4 rounded-full bg-grimorio-gold" />
                </div>
              </div>
            </div>

            {/* Pie de la carta de muestra */}
            <p className="mt-4 text-xs leading-relaxed text-grimorio-ash italic dark:text-grimorio-mist">
              «Cada tierra girada es una decisión; cada conjuro preparado, una victoria asegurada.»
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}