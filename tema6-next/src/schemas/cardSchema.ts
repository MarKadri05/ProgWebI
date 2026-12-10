import { z } from 'zod';

export const CARD_COLORS = [
  'White',
  'Blue',
  'Black',
  'Red',
  'Green',
  'Colorless',
  'Multicolor',
] as const;

export const CARD_TYPES = [
  'Creature',
  'Instant',
  'Sorcery',
  'Enchantment',
  'Artifact',
  'Planeswalker',
] as const;

export type CardColor = (typeof CARD_COLORS)[number];
export type CardType = (typeof CARD_TYPES)[number];

// QUÉ: Esquema de validación de entrada con Zod y reglas cruzadas mediante .superRefine().
// POR QUÉ: Garantiza que una Creature tenga al menos 1 punto de resistencia (health) y un Planeswalker al menos 1 de lealtad (loyalty), compartiendo contrato entre cliente y Route Handler.
// ALTERNATIVA DESCARTADA: Validar cada campo por separado con condicionales imperativos en el formulario y duplicar la lógica en la API.
export const createCardSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'El nombre debe tener al menos 2 caracteres.')
      .max(60, 'El nombre no puede superar los 60 caracteres.'),
    color: z.enum(CARD_COLORS, {
      message: 'Selecciona un color de maná válido.',
    }),
    type: z.enum(CARD_TYPES, {
      message: 'Selecciona un tipo de carta válido.',
    }),
    manaCost: z
      .number({ message: 'El coste de maná debe ser numérico.' })
      .int('El coste de maná debe ser un número entero.')
      .min(0, 'El coste mínimo es 0.')
      .max(20, 'El coste máximo permitido es 20.'),
    power: z
      .number({ message: 'La fuerza debe ser numérica.' })
      .int()
      .min(0, 'La fuerza mínima es 0.')
      .max(20, 'La fuerza máxima es 20.'),
    health: z
      .number({ message: 'La resistencia debe ser numérica.' })
      .int()
      .min(0, 'La resistencia mínima es 0.')
      .max(20, 'La resistencia máxima es 20.'),
    loyalty: z
      .number({ message: 'La lealtad debe ser numérica.' })
      .int()
      .min(0, 'La lealtad mínima es 0.')
      .max(20, 'La lealtad máxima es 20.'),
    description: z
      .string()
      .trim()
      .min(10, 'La habilidad o descripción debe tener al menos 10 caracteres.')
      .max(300, 'La descripción no puede superar los 300 caracteres.'),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'Creature' && data.health < 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['health'],
        message: 'Toda criatura debe tener al menos 1 punto de resistencia.',
      });
    }

    if (data.type === 'Planeswalker' && data.loyalty < 1) {
      ctx.addIssue({
        code: 'custom',
        path: ['loyalty'],
        message: 'Todo Planeswalker debe entrar con al menos 1 punto de lealtad.',
      });
    }
  });

export type CreateCardInput = z.infer<typeof createCardSchema>;

export interface MagicCard extends CreateCardInput {
  id: string;
  slug: string;
  createdAt: string;
}

// QUÉ: Función pura que transforma el nombre de una carta en un slug URL limpio (ej. "Ángel de Serra" -> "angel-de-serra").
// POR QUÉ: Permite construir rutas dinámicas legibles en /grimorio/[slug] sin caracteres especiales ni espacios.
// ALTERNATIVA DESCARTADA: Usar el UUID numérico en la URL, lo que empeora la legibilidad y el SEO de las fichas.
export function slugifyCardName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}