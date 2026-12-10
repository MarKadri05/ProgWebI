import { CreateCardInput, MagicCard, slugifyCardName } from '@/schemas/cardSchema';

const INITIAL_CARDS: MagicCard[] = [
  {
    id: 'mtg-1',
    slug: 'relampago',
    name: 'Relámpago',
    color: 'Red',
    type: 'Instant',
    manaCost: 1,
    power: 0,
    health: 0,
    loyalty: 0,
    description: 'El Relámpago hace 3 puntos de daño a cualquier objetivo.',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'mtg-2',
    slug: 'angel-de-serra',
    name: 'Ángel de Serra',
    color: 'White',
    type: 'Creature',
    manaCost: 5,
    power: 4,
    health: 4,
    loyalty: 0,
    description: 'Vuela, vigilancia. Un símbolo eterno de justicia en los cielos de Dominaria.',
    createdAt: '2026-12-01T10:05:00.000Z',
  },
  {
    id: 'mtg-3',
    slug: 'jace-el-escultor-mental',
    name: 'Jace, el Escultor Mental',
    color: 'Blue',
    type: 'Planeswalker',
    manaCost: 4,
    power: 0,
    health: 0,
    loyalty: 3,
    description: '+2: Mira la primera carta de la biblioteca de un jugador. 0: Roba tres cartas y luego pon dos cartas de tu mano en la parte superior.',
    createdAt: '2026-12-01T10:10:00.000Z',
  },
  {
    id: 'mtg-4',
    slug: 'loto-negro',
    name: 'Loto Negro',
    color: 'Colorless',
    type: 'Artifact',
    manaCost: 0,
    power: 0,
    health: 0,
    loyalty: 0,
    description: 'Girar, sacrificar el Loto Negro: Agrega tres manás de cualquier un solo color a tu reserva de maná.',
    createdAt: '2026-12-01T10:15:00.000Z',
  },
];

// QUÉ: Referencia tipada en globalThis para mantener las cartas en memoria entre módulos de servidor y recargas HMR.
// POR QUÉ: En Next.js 16 (Turbopack), los módulos pueden reevaluarse en desarrollo; globalThis garantiza persistencia en memoria durante la sesión.
// ALTERNATIVA DESCARTADA: Exportar un array let directo en el módulo, que perdía las cartas recién creadas tras recompilar una ruta.
const globalForCards = globalThis as unknown as {
  mtgCardsStore?: MagicCard[];
};

if (!globalForCards.mtgCardsStore) {
  globalForCards.mtgCardsStore = [...INITIAL_CARDS];
}

export function getAllCards(): MagicCard[] {
  return [...(globalForCards.mtgCardsStore ?? [])];
}

export function getCardBySlug(slug: string): MagicCard | undefined {
  const matches = getAllCards().filter((card) => card.slug === slug);
  return matches[0];
}

export function createCardInStore(input: CreateCardInput): MagicCard {
  const slug = slugifyCardName(input.name);
  const existing = getCardBySlug(slug);

  if (existing) {
    throw new Error(`Ya existe una carta registrada con el identificador "${slug}".`);
  }

  const newCard: MagicCard = {
    ...input,
    power: input.type === 'Creature' ? input.power : 0,
    health: input.type === 'Creature' ? input.health : 0,
    loyalty: input.type === 'Planeswalker' ? input.loyalty : 0,
    id: `mtg-${Date.now()}`,
    slug,
    createdAt: new Date().toISOString(),
  };

  globalForCards.mtgCardsStore = [newCard, ...getAllCards()];
  return newCard;
}