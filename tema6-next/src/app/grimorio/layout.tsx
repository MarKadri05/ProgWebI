import Link from 'next/link';

const MANA_BADGES = [
  { label: 'W', colorClass: 'bg-mana-white text-grimorio-void' },
  { label: 'U', colorClass: 'bg-mana-blue text-white' },
  { label: 'B', colorClass: 'bg-mana-black text-grimorio-ivory border border-grimorio-mist/40' },
  { label: 'R', colorClass: 'bg-mana-red text-white' },
  { label: 'G', colorClass: 'bg-mana-green text-white' },
] as const;

// QUÉ: Layout anidado específico para todas las rutas bajo /grimorio (listado y detalle [slug]).
// POR QUÉ: Demuestra la composición jerárquica del App Router manteniendo una cabecera contextual persistente sin recargarla al cambiar de carta.
// ALTERNATIVA DESCARTADA: Repetir la cabecera de sección manualmente dentro de cada page.tsx de /grimorio y /grimorio/[slug].
export default function GrimorioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-grimorio-gold/30 bg-grimorio-obsidian p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-widest text-grimorio-gold uppercase">
            Archivo de Planeswalkers
          </p>
          <h1 className="mt-1 font-grimorio text-2xl font-bold text-grimorio-ivory md:text-3xl">
            Cámara del Grimorio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5" aria-label="Colores de maná">
            {MANA_BADGES.map((mana) => (
              <span
                key={mana.label}
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${mana.colorClass}`}
              >
                {mana.label}
              </span>
            ))}
          </div>

          <Link
            href="/grimorio"
            className="rounded-lg border border-grimorio-gold/50 px-3 py-1.5 text-xs font-semibold text-grimorio-gold transition hover:bg-grimorio-gold/10"
          >
            Ver índice completo
          </Link>
        </div>
      </div>

      {children}
    </section>
  );
}
