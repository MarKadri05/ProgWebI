import Navbar from './components/NavBar';

export default function LandingGrimorio({ isDark, onToggleDark }) {
  return (
    <div className="min-h-screen bg-grimorio-parchment font-body text-grimorio-ink transition-colors duration-300 dark:bg-grimorio-void dark:text-grimorio-ivory">
      <Navbar isDark={isDark} onToggleDark={onToggleDark} />

      <main
        id="inicio"
        className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl flex-col items-center justify-center px-4 text-center md:px-8 xl:px-12"
      >
        <span className="mb-4 rounded-full border border-grimorio-bronze/40 bg-grimorio-vellum px-4 py-1 text-xs font-bold tracking-widest text-grimorio-bronze uppercase dark:border-grimorio-gold/40 dark:bg-grimorio-obsidian dark:text-grimorio-gold">
          Fase 2 · Navbar & Dark Mode Activos
        </span>

        <h1 className="font-grimorio text-3xl font-extrabold tracking-wide text-grimorio-bronze md:text-5xl dark:text-grimorio-gold">
          MTG Grimorio · Deck Builder
        </h1>

        <p className="mt-4 max-w-xl text-base text-grimorio-ash md:text-lg dark:text-grimorio-mist">
          Cabecera sticky con Flexbox, menú adaptativo en móvil y escritorio, y cambio de tema persistente.
        </p>
      </main>
    </div>
  );
}