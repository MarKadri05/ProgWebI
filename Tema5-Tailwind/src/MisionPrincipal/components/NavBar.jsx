import { useState } from 'react';

// QUÉ: Lista declarativa de secciones de la landing page.
// POR QUÉ: Evita duplicar etiquetas <a> entre la barra de escritorio y el menú desplegable móvil.
// ALTERNATIVA DESCARTADA: Escribir los enlaces a mano por duplicado o usar bucles imperativos.
const ENLACES_NAVEGACION = [
  { id: 'inicio', etiqueta: 'Inicio', href: '#inicio' },
  { id: 'biblioteca', etiqueta: 'Biblioteca', href: '#features' },
  { id: 'pactos', etiqueta: 'Pactos', href: '#planes' },
  { id: 'torneos', etiqueta: 'Torneos', href: '#footer' },
];

export default function Navbar({ isDark, onToggleDark }) {
  // Controla la apertura del menú hamburguesa en pantallas móviles (< 768px)
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-grimorio-bronze/25 bg-grimorio-parchment/85 backdrop-blur-md transition-colors duration-300 dark:border-grimorio-gold/25 dark:bg-grimorio-void/85">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 md:px-8 xl:px-12"
      >
        {/* Identidad de marca */}
        <a
          href="#inicio"
          onClick={cerrarMenu}
          className="flex items-center gap-2 rounded-lg font-grimorio text-lg font-extrabold tracking-wider text-grimorio-bronze transition hover:opacity-85 focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none md:text-xl dark:text-grimorio-gold"
        >
          <span aria-hidden="true">🪄</span>
          <span>MTG Grimorio</span>
        </a>

        {/* Enlaces de navegación (ocultos en 360px, visibles en fila desde md: 768px) */}
        <ul className="hidden items-center gap-6 md:flex xl:gap-8">
          {ENLACES_NAVEGACION.map((enlace) => (
            <li key={enlace.id}>
              <a
                href={enlace.href}
                className="rounded-md px-2 py-1 text-sm font-medium text-grimorio-ash transition-colors hover:text-grimorio-bronze focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none dark:text-grimorio-mist dark:hover:text-grimorio-gold"
              >
                {enlace.etiqueta}
              </a>
            </li>
          ))}
        </ul>

        {/* Controles derechos: Switch de Modo Oscuro + Botón Hamburguesa móvil */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Cambiar a modo claro Pergamino' : 'Cambiar a modo oscuro Vacío'}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-grimorio-bronze/40 bg-grimorio-vellum px-3 py-2 text-xs font-semibold text-grimorio-ink shadow-xs transition-colors duration-300 hover:bg-grimorio-gold/15 focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none sm:text-sm dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian dark:text-grimorio-gold dark:hover:bg-grimorio-gold/10"
          >
            <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
            {/* En 360px se muestra solo el icono para ahorrar ancho; desde sm: aparece la etiqueta */}
            <span className="hidden sm:inline">
              {isDark ? 'Pergamino' : 'Vacío'}
            </span>
          </button>

          {/* Botón hamburguesa visible únicamente por debajo de md: (768px) */}
          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-grimorio-bronze/40 bg-grimorio-vellum text-grimorio-ink transition-colors hover:bg-grimorio-gold/15 focus-visible:ring-2 focus-visible:ring-grimorio-gold focus-visible:outline-none md:hidden dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian dark:text-grimorio-gold"
          >
            <span aria-hidden="true" className="text-base font-bold">
              {menuAbierto ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </nav>

      {/* Panel desplegable móvil (solo renderizado en < 768px cuando está abierto) */}
      {menuAbierto && (
        <div
          id="menu-movil"
          className="border-t border-grimorio-bronze/20 bg-grimorio-vellum px-4 py-4 md:hidden dark:border-grimorio-gold/20 dark:bg-grimorio-obsidian"
        >
          <ul className="flex flex-col gap-3">
            {ENLACES_NAVEGACION.map((enlace) => (
              <li key={enlace.id}>
                <a
                  href={enlace.href}
                  onClick={cerrarMenu}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-grimorio-ink transition-colors hover:bg-grimorio-gold/15 hover:text-grimorio-bronze dark:text-grimorio-ivory dark:hover:text-grimorio-gold"
                >
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}