'use client';

interface GrimorioErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// QUÉ: Error Boundary de ruta para capturar fallos de red o excepciones durante el data fetching en /grimorio.
// POR QUÉ: Evita que un fallo en la API rompa toda la aplicación y ofrece un botón de reintento sin recargar la página.
// ALTERNATIVA DESCARTADA: Dejar que los errores de fetch muestren una pantalla en blanco o error genérico sin recuperación.
export default function GrimorioError({ error, reset }: GrimorioErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-mana-red/60 bg-grimorio-obsidian p-8 text-center"
    >
      <p className="font-grimorio text-xl font-bold text-mana-red">
        ⚠️ Perturbación en el Éter Arcano
      </p>
      <p className="mt-2 text-sm text-grimorio-ivory">
        {error.message || 'No se pudo recuperar el catálogo de cartas desde la API.'}
      </p>

      <button
        type="button"
        onClick={reset}
        className="mt-6 cursor-pointer rounded-lg bg-grimorio-gold px-5 py-2.5 text-xs font-bold text-grimorio-void transition hover:opacity-90"
      >
        Reintentar invocación
      </button>
    </div>
  );
}
