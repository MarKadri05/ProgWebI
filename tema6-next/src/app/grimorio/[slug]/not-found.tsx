import Link from 'next/link';

// QUÉ: Vista personalizada 404 para cartas inexistentes dentro de /grimorio/[slug].
// POR QUÉ: Se renderiza al invocar notFound() desde el Server Component cuando el slug no existe en la API.
// ALTERNATIVA DESCARTADA: Dejar el 404 genérico en inglés de Next.js.
export default function CardNotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-grimorio-gold/40 bg-grimorio-obsidian p-8 text-center">
      <p className="text-xs font-bold tracking-widest text-grimorio-gold uppercase">
        Error 404 · Hechizo Extraviado
      </p>
      <h2 className="mt-2 font-grimorio text-2xl font-bold text-grimorio-ivory">
        Esta carta no figura en el Grimorio
      </h2>
      <p className="mt-3 text-sm text-grimorio-mist">
        El identificador solicitado no corresponde a ningún pergamino inscrito en el archivo del servidor.
      </p>
      <Link
        href="/grimorio"
        className="mt-6 inline-block rounded-lg bg-grimorio-gold px-5 py-2.5 text-xs font-bold text-grimorio-void transition hover:opacity-90"
      >
        Regresar al catálogo
      </Link>
    </div>
  );
}