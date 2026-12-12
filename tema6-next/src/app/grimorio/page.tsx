import { headers } from 'next/headers';
import CreateCardForm from '@/components/CreateCardForm';
import GrimorioExplorer from '@/components/GrimorioExplorer';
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

// QUÉ: Página principal del catálogo (async Server Component) que obtiene las cartas en el servidor y delega la interactividad a hojas cliente.
// POR QUÉ: Mantiene la frontera Server/Client bien trazada: data fetching en servidor y 'use client' aislado en el formulario y filtros.
// ALTERNATIVA DESCARTADA: Hacer el fetch inicial desde un useEffect en GrimorioExplorer.
export default async function GrimorioPage() {
  const cards = await fetchCardsFromInternalApi();

  return (
    <div>
      <CreateCardForm />
      <GrimorioExplorer initialCards={cards} />
    </div>
  );
}