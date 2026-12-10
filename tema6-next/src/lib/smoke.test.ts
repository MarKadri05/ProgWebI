import { describe, it, expect } from 'vitest';

describe('MTG Grimorio · Entorno Next.js 16 + Vitest', () => {
  it('ejecuta aserciones básicas y dispone de entorno DOM simulado (jsdom)', () => {
    const appTitle = 'MTG Grimorio';
    expect(appTitle).toBe('MTG Grimorio');
    expect(typeof document).toBe('object');
  });
});