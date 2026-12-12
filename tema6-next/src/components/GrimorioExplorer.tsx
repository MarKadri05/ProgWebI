'use client';

import { useState } from 'react';
import MagicCardItem from './MagicCardItem';
import { CARD_COLORS, MagicCard } from '@/schemas/cardSchema';

interface GrimorioExplorerProps {
  initialCards: MagicCard[];
}

const FILTER_OPTIONS = ['All', ...CARD_COLORS] as const;

// QUÉ: Explorador interactivo ('use client') que filtra en tiempo real las cartas recibidas desde el Server Component.
// POR QUÉ: Mantiene el estado mínimo (searchQuery y selectedColor) y deriva el subconjunto visible con .filter().
// ALTERNATIVA DESCARTADA: Duplicar la lista filtrada en un useState adicional sincronizado con useEffect.
export default function GrimorioExplorer({ initialCards }: GrimorioExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColor, setSelectedColor] = useState<string>('All');

  const filteredCards = initialCards.filter((card) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      card.name.toLowerCase().includes(normalizedQuery) ||
      card.description.toLowerCase().includes(normalizedQuery);
    const matchesColor = selectedColor === 'All' || card.color === selectedColor;

    return matchesQuery && matchesColor;
  });

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-grimorio-slate bg-grimorio-obsidian/80 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <label htmlFor="grimorio-search" className="sr-only">
            Buscar carta por nombre o habilidad
          </label>
          <input
            id="grimorio-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar por nombre o habilidad..."
            className="w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3.5 py-2 text-sm text-grimorio-ivory placeholder:text-grimorio-mist/60 focus:border-grimorio-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por color de maná">
          {FILTER_OPTIONS.map((color) => {
            const isActive = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedColor(color)}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-grimorio-gold text-grimorio-void'
                    : 'border border-grimorio-slate bg-grimorio-void text-grimorio-mist hover:border-grimorio-gold/50 hover:text-grimorio-ivory'
                }`}
              >
                {color === 'All' ? 'Todos' : color}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-4 text-sm text-grimorio-mist">
        Mostrando <strong className="text-grimorio-gold">{filteredCards.length}</strong> de{' '}
        {initialCards.length} cartas registradas.
      </p>

      {filteredCards.length === 0 ? (
        <div className="rounded-xl border border-grimorio-slate bg-grimorio-obsidian p-8 text-center">
          <p className="font-grimorio text-lg text-grimorio-gold">
            Sin coincidencias en el Grimorio
          </p>
          <p className="mt-1 text-sm text-grimorio-mist">
            Prueba con otro término de búsqueda o limpia el filtro de maná.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => (
            <MagicCardItem key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  );
}