import { headers } from 'next/headers';
import MagicCardItem from '@/components/MagicCardItem';
import { MagicCard } from '@/schemas/cardSchema';

async function fetchCardsFromInternalApi(): Promise<MagicCard[]> {
  const headersList = await headers();
  const host = headersList.get('host') ?? 'localhost:3000';
  const protocol = host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https';

  const response = await fetch(`${protocol}://${host}/api/cards`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar el endpoint /api/cards.`);
  }

  return response.json();
}

// QUÉ: Página principal del catálogo (async Server Component) que consume el Route Handler /api/cards en el servidor.
// POR QUÉ: Elimina useEffect y peticiones en cascada desde el navegador, entregando el HTML ya poblado y activando error.tsx si el fetch falla.
// ALTERNATIVA DESCARTADA: Hacer fetch('/api/cards') dentro de un useEffect en un Client Component.
export default async function GrimorioPage() {
  const cards = await fetchCardsFromInternalApi();

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-grimorio-mist">
          Mostrando <strong className="text-grimorio-gold">{cards.length}</strong> cartas
          registradas en el archivo del servidor.
        </p>
      </div>

      {cards.length === 0 ? (
        <div className="rounded-xl border border-grimorio-slate bg-grimorio-obsidian p-8 text-center">
          <p className="font-grimorio text-lg text-grimorio-gold">
            El grimorio está vacío
          </p>
          <p className="mt-1 text-sm text-grimorio-mist">
            Aún no hay hechizos inscritos en el servidor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <MagicCardItem key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  );
}
