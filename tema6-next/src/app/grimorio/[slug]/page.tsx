import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCardBySlug } from '@/lib/cardsStore';
import { CardColor } from '@/schemas/cardSchema';

export const dynamic = 'force-dynamic';

const COLOR_BADGE_STYLES: Record<CardColor, string> = {
  White: 'bg-mana-white text-grimorio-void',
  Blue: 'bg-mana-blue text-white',
  Black: 'bg-mana-black text-grimorio-ivory border border-grimorio-mist/40',
  Red: 'bg-mana-red text-white',
  Green: 'bg-mana-green text-white',
  Colorless: 'bg-grimorio-slate text-grimorio-ivory border border-grimorio-mist/30',
  Multicolor: 'bg-grimorio-gold text-grimorio-void',
};

interface CardDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CardDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    return {
      title: 'Carta no encontrada · MTG Grimorio',
    };
  }

  return {
    title: `${card.name} · MTG Grimorio`,
    description: card.description,
  };
}

// QUÉ: Vista dinámica de detalle (/grimorio/[slug]) resuelta en servidor con notFound() para slugs inexistentes.
// POR QUÉ: Consulta directamente getCardBySlug() en el servidor y devuelve HTTP 404 real si la carta no existe.
// ALTERNATIVA DESCARTADA: Renderizar mensajes condicionales de error en cliente o hacer fetch interno contra /api/cards/[slug].
export default async function CardDetailPage({ params }: CardDetailPageProps) {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link
          href="/grimorio"
          className="inline-flex items-center gap-2 rounded-lg border border-grimorio-slate bg-grimorio-obsidian px-3.5 py-2 text-xs font-semibold text-grimorio-mist transition hover:border-grimorio-gold hover:text-grimorio-gold"
        >
          ← Volver al Grimorio
        </Link>
      </div>

      <article className="rounded-2xl border-2 border-grimorio-gold/40 bg-grimorio-obsidian p-6 shadow-xl sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-grimorio-slate pb-5">
          <div>
            <p className="text-xs font-bold tracking-widest text-grimorio-mist uppercase">
              Registro Arcano · /{card.slug}
            </p>
            <h1 className="mt-1 font-grimorio text-2xl font-extrabold text-grimorio-gold sm:text-3xl">
              {card.name}
            </h1>
          </div>

          <span
            aria-label={`Coste de maná ${card.manaCost}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-grimorio-gold/60 bg-grimorio-void font-grimorio text-base font-bold text-grimorio-ivory"
          >
            {card.manaCost}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <span
            className={`rounded-md px-3 py-1 text-xs font-bold ${COLOR_BADGE_STYLES[card.color]}`}
          >
            {card.color}
          </span>
          <span className="rounded-md border border-grimorio-slate bg-grimorio-void px-3 py-1 text-xs font-semibold text-grimorio-mist">
            {card.type}
          </span>
        </div>

        <div className="mt-6 rounded-xl border border-grimorio-slate bg-grimorio-void/80 p-5">
          <h2 className="text-xs font-bold tracking-wider text-grimorio-mist uppercase">
            Texto de Reglas y Habilidad
          </h2>
          <p className="mt-2 text-base leading-relaxed text-grimorio-ivory">
            {card.description}
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-grimorio-slate pt-5 sm:grid-cols-3">
          <div className="rounded-lg border border-grimorio-slate/80 bg-grimorio-void px-4 py-3">
            <dt className="text-xs text-grimorio-mist">Coste Convertido</dt>
            <dd className="mt-1 font-grimorio text-lg font-bold text-grimorio-gold">
              {card.manaCost} Maná
            </dd>
          </div>

          {card.type === 'Creature' && (
            <div className="rounded-lg border border-grimorio-slate/80 bg-grimorio-void px-4 py-3">
              <dt className="text-xs text-grimorio-mist">Fuerza / Resistencia</dt>
              <dd className="mt-1 font-grimorio text-lg font-bold text-grimorio-ivory">
                ⚔️ {card.power} / {card.health}
              </dd>
            </div>
          )}

          {card.type === 'Planeswalker' && (
            <div className="rounded-lg border border-grimorio-slate/80 bg-grimorio-void px-4 py-3">
              <dt className="text-xs text-grimorio-mist">Lealtad Inicial</dt>
              <dd className="mt-1 font-grimorio text-lg font-bold text-grimorio-ivory">
                ✦ {card.loyalty}
              </dd>
            </div>
          )}

          <div className="rounded-lg border border-grimorio-slate/80 bg-grimorio-void px-4 py-3">
            <dt className="text-xs text-grimorio-mist">Identificador</dt>
            <dd className="mt-1 truncate font-mono text-xs font-semibold text-grimorio-ivory">
              {card.id}
            </dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
