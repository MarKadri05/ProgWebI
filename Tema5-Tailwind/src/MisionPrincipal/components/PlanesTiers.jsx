import { useState } from 'react';

// QUÉ: Definición declarativa de los tres niveles de suscripción (Pactos del Grimorio).
// POR QUÉ: Centraliza precios mensuales/anuales, ventajas y estado destacado para renderizar con .map().
// ALTERNATIVA DESCARTADA: Duplicar bloques de precios o calcular tarifas mediante mutaciones imperativas.
const PLANES_GRIMORIO = [
  {
    id: 'aprendiz',
    nombre: 'Pacto del Aprendiz',
    subtitulo: 'Para jugadores casuales que organizan sus primeros mazos.',
    precioMensual: 0,
    precioAnual: 0,
    destacado: false,
    botonTexto: 'Comenzar Gratis',
    ventajas: [
      'Hasta 5 mazos activos en la nube',
      'Analizador básico de curva de maná',
      'Simulador de mano inicial ilimitado',
      'Exportación en texto plano',
    ],
  },
  {
    id: 'planeswalker',
    nombre: 'Pacto Planeswalker',
    subtitulo: 'El equilibrio definitivo para jugadores habituales de tienda y Commander.',
    precioMensual: 6,
    precioAnual: 4,
    destacado: true,
    botonTexto: 'Forjar Pacto Planeswalker',
    ventajas: [
      'Mazos y colecciones ilimitadas',
      'Detección automática de combos y sinergias',
      'Historial completo de rondas y banquillo',
      'Sincronización instantánea entre dispositivos',
    ],
  },
  {
    id: 'archimago',
    nombre: 'Pacto del Archimago',
    subtitulo: 'Pensado para equipos competitivos, tiendas y organizadores de liga.',
    precioMensual: 14,
    precioAnual: 11,
    destacado: false,
    botonTexto: 'Solicitar Acceso Gremio',
    ventajas: [
      'Todo lo incluido en Pacto Planeswalker',
      'Espacio compartido para hasta 8 jugadores',
      'Estadísticas avanzadas de metajuego local',
      'Generador de emparejamientos suizos',
    ],
  },
];

export default function PlanesTiers() {
  // Estado para alternar entre tarifa mensual y anual (-20 % aprox.)
  const [esAnual, setEsAnual] = useState(true);

  return (
    <section
      id="planes"
      className="border-b border-grimorio-bronze/20 py-14 md:py-20 xl:py-24 dark:border-grimorio-gold/20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        {/* Cabecera y selector de facturación */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-grimorio-bronze uppercase dark:text-grimorio-gold">
            Pactos y Suscripciones
          </span>
          <h2 className="mt-2 font-grimorio text-2xl font-extrabold tracking-wide text-grimorio-ink sm:text-3xl md:text-4xl dark:text-grimorio-ivory">
            Elige el alcance de tu Grimorio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-grimorio-ash md:text-base dark:text-grimorio-mist">
            Empieza sin coste y amplía tus herramientas arcanas cuando tu colección o ritmo competitivo lo requieran.
          </p>

          {/* Switch interactivo Mensual / Anual */}
          <div className="mt-6 inline-flex items-center gap-1 rounded-xl border border-grimorio-bronze/35 bg-grimorio-vellum p-1 dark:border-grimorio-gold/35 dark:bg-grimorio-obsidian">
            <button
              type="button"
              onClick={() => setEsAnual(false)}
              aria-pressed={!esAnual}
              className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                !esAnual
                  ? 'bg-grimorio-gold text-grimorio-void shadow-xs'
                  : 'text-grimorio-ash hover:text-grimorio-ink dark:text-grimorio-mist dark:hover:text-grimorio-ivory'
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setEsAnual(true)}
              aria-pressed={esAnual}
              className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                esAnual
                  ? 'bg-grimorio-gold text-grimorio-void shadow-xs'
                  : 'text-grimorio-ash hover:text-grimorio-ink dark:text-grimorio-mist dark:hover:text-grimorio-ivory'
              }`}
            >
              Anual · Ahorra 25 %
            </button>
          </div>
        </div>

        {/* Rejilla de 3 planes: 1 col (360px) -> 2 cols con 3º centrado (768px) -> 3 cols (1280px) */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3">
          {PLANES_GRIMORIO.map((plan, indice) => {
            const precioVisible = esAnual ? plan.precioAnual : plan.precioMensual;
            const esTerceraTarjeta = indice === 2;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 transition duration-300 sm:p-8 ${
                  plan.destacado
                    ? 'border-2 border-grimorio-bronze bg-grimorio-vellum shadow-xl xl:-translate-y-2 dark:border-grimorio-gold dark:bg-grimorio-obsidian'
                    : 'border border-grimorio-bronze/30 bg-grimorio-vellum/80 shadow-sm dark:border-grimorio-gold/25 dark:bg-grimorio-obsidian/80'
                } ${
                  esTerceraTarjeta
                    ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-md xl:col-span-1 xl:max-w-none'
                    : ''
                }`}
              >
                {/* Etiqueta superior del plan recomendado */}
                {plan.destacado && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-grimorio-gold px-4 py-1 text-xs font-extrabold tracking-wider text-grimorio-void uppercase shadow-sm">
                    Más Elegido
                  </span>
                )}

                <div>
                  <h3 className="font-grimorio text-xl font-bold text-grimorio-bronze dark:text-grimorio-gold">
                    {plan.nombre}
                  </h3>
                  <p className="mt-2 text-sm text-grimorio-ash dark:text-grimorio-mist">
                    {plan.subtitulo}
                  </p>

                  {/* Bloque de precio dinámico */}
                  <div className="mt-6 flex items-baseline gap-1 border-b border-grimorio-bronze/20 pb-6 dark:border-grimorio-gold/20">
                    <span className="font-grimorio text-4xl font-extrabold text-grimorio-ink dark:text-grimorio-ivory">
                      {precioVisible === 0 ? 'Gratis' : `${precioVisible} €`}
                    </span>
                    {precioVisible > 0 && (
                      <span className="text-xs font-medium text-grimorio-ash dark:text-grimorio-mist">
                        / mes {esAnual ? '(facturado anualmente)' : ''}
                      </span>
                    )}
                  </div>

                  {/* Listado de ventajas renderizado declarativamente */}
                  <ul className="mt-6 space-y-3">
                    {plan.ventajas.map((ventaja) => (
                      <li
                        key={ventaja}
                        className="flex items-start gap-2.5 text-sm text-grimorio-ink dark:text-grimorio-ivory"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-bold text-grimorio-bronze dark:text-grimorio-gold"
                        >
                          ✦
                        </span>
                        <span>{ventaja}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#inicio"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none ${
                    plan.destacado
                      ? 'bg-grimorio-gold text-grimorio-void shadow-md hover:brightness-105'
                      : 'border border-grimorio-bronze/50 bg-transparent text-grimorio-ink hover:bg-grimorio-gold/15 dark:border-grimorio-gold/40 dark:text-grimorio-ivory dark:hover:bg-grimorio-gold/10'
                  }`}
                >
                  {plan.botonTexto}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}