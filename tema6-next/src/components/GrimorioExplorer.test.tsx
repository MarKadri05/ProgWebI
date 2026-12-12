import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GrimorioExplorer from './GrimorioExplorer';
import { MagicCard } from '@/schemas/cardSchema';

const MOCK_CARDS: MagicCard[] = [
  {
    id: 'test-1',
    slug: 'relampago',
    name: 'Relámpago',
    color: 'Red',
    type: 'Instant',
    manaCost: 1,
    power: 0,
    health: 0,
    loyalty: 0,
    description: 'Hace 3 puntos de daño a cualquier objetivo.',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'test-2',
    slug: 'angel-de-serra',
    name: 'Ángel de Serra',
    color: 'White',
    type: 'Creature',
    manaCost: 5,
    power: 4,
    health: 4,
    loyalty: 0,
    description: 'Vuela y vigilancia.',
    createdAt: '2026-12-01T10:05:00.000Z',
  },
];

// QUÉ: Suite de pruebas de comportamiento sobre GrimorioExplorer usando React Testing Library y userEvent.
// POR QUÉ: Verifica que el buscador y los botones de filtro actualizan lo que ve el usuario sin inspeccionar estados internos.
// ALTERNATIVA DESCARTADA: Comprobar directamente variables de estado o clases internas en lugar de roles y textos visibles.
describe('GrimorioExplorer · Comportamiento de búsqueda y filtros', () => {
  it('renderiza todas las cartas iniciales y el contador total', () => {
    render(<GrimorioExplorer initialCards={MOCK_CARDS} />);

    expect(screen.getByText('Relámpago')).toBeInTheDocument();
    expect(screen.getByText('Ángel de Serra')).toBeInTheDocument();
    expect(screen.getByText(/Mostrando/i)).toHaveTextContent('Mostrando 2 de 2 cartas registradas.');
  });

  it('filtra cartas en tiempo real al escribir en el buscador', async () => {
    const user = userEvent.setup();
    render(<GrimorioExplorer initialCards={MOCK_CARDS} />);

    const searchInput = screen.getByLabelText(/Buscar carta por nombre o habilidad/i);
    await user.type(searchInput, 'Ángel');

    expect(screen.getByText('Ángel de Serra')).toBeInTheDocument();
    expect(screen.queryByText('Relámpago')).not.toBeInTheDocument();
  });

  it('filtra por color de maná y muestra mensaje vacío cuando no hay coincidencias', async () => {
    const user = userEvent.setup();
    render(<GrimorioExplorer initialCards={MOCK_CARDS} />);

    const blueFilterButton = screen.getByRole('button', { name: 'Blue' });
    await user.click(blueFilterButton);

    expect(blueFilterButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Sin coincidencias en el Grimorio/i)).toBeInTheDocument();
  });
});
