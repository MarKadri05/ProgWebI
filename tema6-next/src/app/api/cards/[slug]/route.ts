import { NextResponse } from 'next/server';
import { getCardBySlug } from '@/lib/cardsStore';

interface RouteContext {
  params: Promise<{ slug: string }>;
}

// QUÉ: Endpoint GET /api/cards/[slug] que recupera una única carta por su identificador URL.
// POR QUÉ: Completa el contrato REST devolviendo 200 OK cuando existe o 404 Not Found cuando el slug no está registrado.
// ALTERNATIVA DESCARTADA: Descargar todo el array en la vista de detalle y filtrarlo manualmente en el cliente.
export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    return NextResponse.json(
      { error: `No existe ninguna carta con el identificador "${slug}".` },
      { status: 404 }
    );
  }

  return NextResponse.json(card, { status: 200 });
}