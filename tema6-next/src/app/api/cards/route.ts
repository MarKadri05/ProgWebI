import { NextResponse } from 'next/server';
import { createCardSchema } from '@/schemas/cardSchema';
import { createCardInStore, getAllCards } from '@/lib/cardsStore';

// QUÉ: Endpoint GET /api/cards con filtrado opcional por color de maná (?color=) y búsqueda textual (?q=).
// POR QUÉ: Permite consultar el grimorio desde Server Components o clientes externos aplicando filtros declarativos con .filter().
// ALTERNATIVA DESCARTADA: Devolver siempre el array sin filtrar y obligar a todos los consumidores a implementar la búsqueda desde cero.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const colorFilter = searchParams.get('color')?.trim();
  const queryFilter = searchParams.get('q')?.trim().toLowerCase();

  const filteredCards = getAllCards().filter((card) => {
    const matchesColor =
      !colorFilter || colorFilter === 'All' || card.color.toLowerCase() === colorFilter.toLowerCase();
    const matchesQuery =
      !queryFilter ||
      card.name.toLowerCase().includes(queryFilter) ||
      card.description.toLowerCase().includes(queryFilter);

    return matchesColor && matchesQuery;
  });

  return NextResponse.json(filteredCards, { status: 200 });
}

// QUÉ: Endpoint POST /api/cards que valida el cuerpo JSON con Zod y registra una nueva carta.
// POR QUÉ: Blindar el servidor frente a datos malformados devolviendo códigos HTTP semánticos (201 Created, 400 Bad Request, 409 Conflict).
// ALTERNATIVA DESCARTADA: Confiar únicamente en la validación del navegador sin comprobar el payload en el Route Handler.
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createCardSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Los datos de la carta no cumplen el contrato de validación.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const createdCard = createCardInStore(parsed.data);
    return NextResponse.json(createdCard, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al procesar la petición.';
    const status = message.includes('Ya existe') ? 409 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}