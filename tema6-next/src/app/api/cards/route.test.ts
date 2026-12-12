import { describe, it, expect } from 'vitest';
import { GET, POST } from './route';

// QUÉ: Pruebas de integración sobre los métodos GET y POST del Route Handler /api/cards.
// POR QUÉ: Garantiza que el API devuelve códigos HTTP semánticos (200, 201, 400, 409) y filtra correctamente por query params.
// ALTERNATIVA DESCARTADA: Probar únicamente el esquema Zod de forma aislada sin verificar las respuestas HTTP del endpoint.
describe('Route Handler /api/cards · Métodos HTTP y códigos de estado', () => {
  it('GET devuelve 200 OK y filtra cartas por color mediante ?color=', async () => {
    const request = new Request('http://localhost:3000/api/cards?color=Red');
    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data.every((card: { color: string }) => card.color === 'Red')).toBe(true);
  });

  it('POST devuelve 400 Bad Request cuando el payload incumple la validación Zod', async () => {
    const invalidRequest = new Request('http://localhost:3000/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'X',
        color: 'Red',
        type: 'Creature',
        manaCost: 2,
        power: 2,
        health: 0,
        loyalty: 0,
        description: 'Corta',
      }),
    });

    const response = await POST(invalidRequest);
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.error).toBeDefined();
  });

  it('POST devuelve 201 Created al registrar una carta válida y 409 Conflict si se duplica', async () => {
    const validCard = {
      name: `Contramagia Test ${Date.now()}`,
      color: 'Blue',
      type: 'Instant',
      manaCost: 2,
      power: 0,
      health: 0,
      loyalty: 0,
      description: 'Contrarresta el hechizo objetivo.',
    };

    const firstResponse = await POST(
      new Request('http://localhost:3000/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validCard),
      })
    );
    expect(firstResponse.status).toBe(201);

    const duplicateResponse = await POST(
      new Request('http://localhost:3000/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validCard),
      })
    );
    expect(duplicateResponse.status).toBe(409);
  });
});
