import CreateCardForm from '@/components/CreateCardForm';
import GrimorioExplorer from '@/components/GrimorioExplorer';
import { getAllCards } from '@/lib/cardsStore';

export const dynamic = 'force-dynamic';

// QUÉ: Página principal del catálogo (Server Component) que lee las cartas directamente del almacén del servidor.
// POR QUÉ: Evita un auto-fetch HTTP contra el propio dominio en Vercel y mantiene 'use client' aislado en las hojas interactivas.
// ALTERNATIVA DESCARTADA: Hacer fetch(`${protocol}://${host}/api/cards`) desde el servidor o usar useEffect en cliente.
export default function GrimorioPage() {
  const cards = getAllCards();

  return (
    <div>
      <CreateCardForm />
      <GrimorioExplorer initialCards={cards} />
    </div>
  );
}
