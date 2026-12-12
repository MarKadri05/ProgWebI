import Link from 'next/link';

// QUÉ: Página 404 raíz en español para cualquier URL no emparejada en el App Router.
// POR QUÉ: Evita mostrar la página 404 por defecto en inglés de Next.js ante rutas inexistentes.
// ALTERNATIVA DESCARTADA: Redirigir silenciosamente al inicio ocultando el código de estado 404.
export default function GlobalNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="font-grimorio text-5xl font-extrabold text-grimorio-gold">404</span>
      <h1 className="mt-3 font-grimorio text-2xl font-bold text-grimorio-ivory">
        Plano Dimensional Desconocido
      </h1>
      <p className="mt-2 text-sm text-grimorio-mist">
        La ruta que intentas invocar no existe en este grimorio.
      </p>
      <Link
        href="/grimorio"
        className="mt-6 rounded-xl bg-grimorio-gold px-6 py-3 text-sm font-bold text-grimorio-void transition hover:opacity-90"
      >
        Ir al Grimorio
      </Link>
    </main>
  );
}