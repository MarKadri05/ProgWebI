import Link from 'next/link';
import { CardColor, MagicCard } from '@/schemas/cardSchema';

const COLOR_BADGE_STYLES: Record<CardColor, string> = {
  White: 'bg-mana-white text-grimorio-void',
  Blue: 'bg-mana-blue text-white',
  Black: 'bg-mana-black text-grimorio-ivory border border-grimorio-mist/40',
  Red: 'bg-mana-red text-white',
  Green: 'bg-mana-green text-white',
  Colorless: 'bg-grimorio-slate text-grimorio-ivory border border-grimorio-mist/30',
  Multicolor: 'bg-grimorio-gold text-grimorio-void',
};

interface MagicCardItemProps {
  card: MagicCard;
}

// QUÉ: Componente presentacional (Server Component) para representar cada carta en la rejilla del grimorio.
// POR QUÉ: Renderiza toda la estructura de la carta en el servidor sin añadir JavaScript de hidratación en el cliente.
// ALTERNATIVA DESCARTADA: Marcar la tarjeta con 'use client' para gestionar navegación con useRouter().push() en lugar de <Link>.
export default function MagicCardItem({ card }: MagicCardItemProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-grimorio-gold/30 bg-grimorio-obsidian p-5 shadow-md transition hover:border-grimorio-gold">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-grimorio text-lg font-bold text-grimorio-gold">
            {card.name}
          </h2>
          <span
            aria-label={`Coste de maná ${card.manaCost}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-grimorio-gold/50 bg-grimorio-void text-xs font-bold text-grimorio-ivory"
          >
            {card.manaCost}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${COLOR_BADGE_STYLES[card.color]}`}
          >
            {card.color}
          </span>
          <span className="rounded-md border border-grimorio-slate bg-grimorio-void px-2.5 py-0.5 text-xs font-medium text-grimorio-mist">
            {card.type}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-grimorio-ivory/90">
          {card.description}
        </p>
      </div>

      <div className="mt-5 border-t border-grimorio-slate pt-3">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-grimorio-mist">
          {card.type === 'Creature' && (
            <span>
              ⚔️ Fuerza / Resistencia:{' '}
              <strong className="text-grimorio-ivory">
                {card.power}/{card.health}
              </strong>
            </span>
          )}

          {card.type === 'Planeswalker' && (
            <span>
              ✦ Lealtad inicial:{' '}
              <strong className="text-grimorio-ivory">{card.loyalty}</strong>
            </span>
          )}

          {card.type !== 'Creature' && card.type !== 'Planeswalker' && (
            <span>Hechizo de archivo</span>
          )}
        </div>

        <Link
          href={`/grimorio/${card.slug}`}
          className="inline-flex w-full items-center justify-center rounded-lg border border-grimorio-gold/40 bg-grimorio-void px-3 py-2 text-xs font-bold text-grimorio-gold transition hover:bg-grimorio-gold hover:text-grimorio-void"
        >
          Inspeccionar carta →
        </Link>
      </div>
    </article>
  );
}
