// QUÉ: Interfaz de carga automática (Suspense boundary) para la ruta /grimorio.
// POR QUÉ: Proporciona feedback visual inmediato mientras el Server Component consulta el Route Handler /api/cards.
// ALTERNATIVA DESCARTADA: Gestionar un booleano manual isLoading con useState y useEffect en el navegador.
export default function GrimorioLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-xl border border-grimorio-gold/30 bg-grimorio-obsidian/70 p-10 text-center"
    >
      <p className="font-grimorio text-lg font-bold text-grimorio-gold">
        Invocando registros del Grimorio...
      </p>
      <p className="mt-2 text-sm text-grimorio-mist">
        Consultando el archivo arcano desde el servidor.
      </p>
    </div>
  );
}
