import { describe, it, expect } from 'vitest';
import { createCardSchema, slugifyCardName } from './cardSchema';

describe('MTG Grimorio · Contrato Zod y Generación de Slugs', () => {
  it('normaliza tildes, espacios y signos al generar el slug de una carta', () => {
    expect(slugifyCardName('  Ángel de Serra!  ')).toBe('angel-de-serra');
    expect(slugifyCardName('Jace, el Escultor Mental')).toBe('jace-el-escultor-mental');
  });

  it('acepta una Creature válida con resistencia >= 1', () => {
    const result = createCardSchema.safeParse({
      name: 'Dragón Shivan',
      color: 'Red',
      type: 'Creature',
      manaCost: 6,
      power: 5,
      health: 5,
      loyalty: 0,
      description: 'Vuela. {R}: El Dragón Shivan obtiene +1/+0 hasta el final del turno.',
    });

    expect(result.success).toBe(true);
  });

  it('rechaza una Creature con resistencia 0 (caso límite)', () => {
    const result = createCardSchema.safeParse({
      name: 'Espectro Frágil',
      color: 'Black',
      type: 'Creature',
      manaCost: 2,
      power: 2,
      health: 0,
      loyalty: 0,
      description: 'Una criatura sin resistencia física no puede sobrevivir en el campo.',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.health).toBeDefined();
    }
  });

  it('rechaza un Planeswalker con lealtad 0 (caso límite)', () => {
    const result = createCardSchema.safeParse({
      name: 'Liliana del Velo',
      color: 'Black',
      type: 'Planeswalker',
      manaCost: 3,
      power: 0,
      health: 0,
      loyalty: 0,
      description: '+1: Cada jugador descarta una carta de su mano.',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.loyalty).toBeDefined();
    }
  });
});