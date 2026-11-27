// QUÉ: Datos declarativos de las columnas de enlaces del pie de página.
// POR QUÉ: Evita repetir listas <ul> y etiquetas <a> manteniendo una estructura limpia con .map().
// ALTERNATIVA DESCARTADA: Escribir manualmente tres bloques de enlaces estáticos en el JSX.
const COLUMNAS_FOOTER = [
  {
    id: 'torneos',
    titulo: 'Torneos y Liga',
    enlaces: [
      { etiqueta: 'Liga Commander Semanal', href: '#inicio' },
      { etiqueta: 'Clasificatorio Standard', href: '#inicio' },
      { etiqueta: 'Hojas de Mazo DCI', href: '#features' },
      { etiqueta: 'Calendario de Eventos', href: '#inicio' },
    ],
  },
  {
    id: 'plataforma',
    titulo: 'Plataforma',
    enlaces: [
      { etiqueta: 'Analizador de Curva', href: '#features' },
      { etiqueta: 'Simulador de Mulligan', href: '#features' },
      { etiqueta: 'Bóveda de Colección', href: '#features' },
      { etiqueta: 'Pactos y Tarifas', href: '#planes' },
    ],
  },
  {
    id: 'comunidad',
    titulo: 'Grimorio Arcano',
    enlaces: [
      { etiqueta: 'Guía de Arquetipos', href: '#inicio' },
      { etiqueta: 'Estado de Servidores', href: '#inicio' },
      { etiqueta: 'Notas de Versión v4.0', href: '#inicio' },
      { etiqueta: 'Soporte para Tiendas', href: '#planes' },
    ],
  },
];

const INDICADORES_MANA = [
  { id: 'W', clase: 'bg-mana-white' },
  { id: 'U', clase: 'bg-mana-blue' },
  { id: 'B', clase: 'bg-mana-black' },
  { id: 'R', clase: 'bg-mana-red' },
  { id: 'G', clase: 'bg-mana-green' },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-grimorio-vellum/60 pt-14 pb-10 transition-colors duration-300 dark:bg-grimorio-obsidian/60"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 xl:px-12">
        {/* Rejilla superior: 1 col (360px) -> 2 cols (768px) -> 4 cols (1280px) */}
        <div className="grid grid-cols-1 gap-10 border-b border-grimorio-bronze/20 pb-12 md:grid-cols-2 xl:grid-cols-4 dark:border-grimorio-gold/20">
          {/* Columna de identidad y resumen */}
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2 font-grimorio text-lg font-extrabold tracking-wider text-grimorio-bronze dark:text-grimorio-gold"
            >
              <span aria-hidden="true">🪄</span>
              <span>MTG Grimorio</span>
            </a>

            <p className="mt-3 text-sm leading-relaxed text-grimorio-ash dark:text-grimorio-mist">
              Herramienta de construcción de mazos, cálculo probabilístico de maná y gestión de rondas competitivas para jugadores de Magic: The Gathering.
            </p>

            {/* Muestra decorativa de los 5 colores de maná */}
            <div className="mt-5 flex items-center gap-2" aria-hidden="true">
              {INDICADORES_MANA.map((mana) => (
                <span
                  key={mana.id}
                  className={`h-3 w-3 rounded-full border border-grimorio-bronze/30 dark:border-grimorio-gold/30 ${mana.clase}`}
                />
              ))}
            </div>
          </div>

          {/* Columnas de enlaces renderizadas declarativamente */}
          {COLUMNAS_FOOTER.map((columna) => (
            <div key={columna.id}>
              <h3 className="font-grimorio text-sm font-bold tracking-wider text-grimorio-bronze uppercase dark:text-grimorio-gold">
                {columna.titulo}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {columna.enlaces.map((enlace) => (
                  <li key={enlace.etiqueta}>
                    <a
                      href={enlace.href}
                      className="rounded-sm text-sm text-grimorio-ash transition-colors hover:text-grimorio-bronze focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none dark:text-grimorio-mist dark:hover:text-grimorio-gold"
                    >
                      {enlace.etiqueta}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Barra inferior con Flexbox */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center text-xs text-grimorio-ash sm:flex-row sm:text-left dark:text-grimorio-mist">
          <p>
            © 2026 MTG Grimorio · Misión 5 (Tailwind CSS v4 · Pixel Perfect).
          </p>
          <p>
            Proyecto académico sin afiliación oficial con Wizards of the Coast.
          </p>
        </div>
      </div>
    </footer>
  );
}