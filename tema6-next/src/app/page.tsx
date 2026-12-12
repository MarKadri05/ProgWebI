import Link from 'next/link';

// QUÉ: Página de inicio (Server Component) del portal MTG Grimorio.
// POR QUÉ: Presenta la arquitectura híbrida de la aplicación y ofrece acceso directo al catálogo (/grimorio) y al endpoint JSON (/api/cards).
// ALTERNATIVA DESCARTADA: Convertir la portada en Client Component innecesariamente cuando solo contiene presentación y enlaces estáticos.
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="rounded-full border border-grimorio-gold/40 bg-grimorio-obsidian px-4 py-1 text-xs font-bold tracking-widest text-grimorio-gold uppercase">
        Next.js 16 · App Router & Route Handlers
      </span>

      <h1 className="mt-6 font-grimorio text-4xl font-extrabold tracking-wide text-grimorio-gold md:text-6xl">
        El Grimorio del Planeswalker
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-grimorio-mist md:text-lg">
        Consulta el archivo arcano renderizado en el servidor, inspecciona cada hechizo en su ruta
        dinámica y forja nuevas cartas validadas con Zod contra nuestra propia API.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/grimorio"
          className="rounded-xl bg-grimorio-gold px-6 py-3 text-sm font-bold text-grimorio-void shadow-md transition hover:opacity-90"
        >
          Abrir el Grimorio
        </Link>

        <a
          href="/api/cards"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-grimorio-gold/50 bg-grimorio-obsidian px-6 py-3 text-sm font-semibold text-grimorio-gold transition hover:bg-grimorio-gold/10"
        >
          Inspeccionar API (/api/cards)
        </a>
      </div>
    </main>
  );
}
