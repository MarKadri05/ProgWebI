'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CARD_COLORS,
  CARD_TYPES,
  CreateCardInput,
  createCardSchema,
} from '@/schemas/cardSchema';

// QUÉ: Formulario cliente aislado ('use client') para forjar nuevas cartas mediante POST /api/cards.
// POR QUÉ: Combina React Hook Form + zodResolver con router.refresh() para revalidar los Server Components tras guardar.
// ALTERNATIVA DESCARTADA: Convertir toda la página /grimorio en Client Component y mutar un array local sin sincronizar el servidor.
export default function CreateCardForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateCardInput>({
    resolver: zodResolver(createCardSchema),
    defaultValues: {
      name: '',
      color: 'Red',
      type: 'Creature',
      manaCost: 2,
      power: 2,
      health: 2,
      loyalty: 0,
      description: '',
    },
  });

  const selectedType = watch('type');
  const typeRegistration = register('type');

  const handleTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    typeRegistration.onChange(event);
    const nextType = event.target.value as CreateCardInput['type'];

    if (nextType === 'Creature') {
      setValue('power', 2);
      setValue('health', 2);
      setValue('loyalty', 0);
    } else if (nextType === 'Planeswalker') {
      setValue('power', 0);
      setValue('health', 0);
      setValue('loyalty', 3);
    } else {
      setValue('power', 0);
      setValue('health', 0);
      setValue('loyalty', 0);
    }
  };

  const onSubmit = async (data: CreateCardInput) => {
    setServerError(null);
    setSuccessMessage(null);

    const response = await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const payload = await response.json();

    if (!response.ok) {
      setServerError(payload.error || 'No se pudo registrar la carta en el servidor.');
      return;
    }

    setSuccessMessage(`Carta "${payload.name}" inscrita en el grimorio.`);
    reset();
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Formulario para forjar una nueva carta"
      className="mb-8 rounded-2xl border border-grimorio-gold/40 bg-grimorio-obsidian p-6 shadow-lg"
    >
      <h2 className="font-grimorio text-xl font-bold text-grimorio-gold">
        ✨ Forjar Nueva Carta
      </h2>
      <p className="mt-1 text-xs text-grimorio-mist">
        Validada con Zod en cliente y servidor mediante POST /api/cards.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-mana-red bg-mana-red/15 px-4 py-3 text-xs font-medium text-grimorio-ivory"
        >
          {serverError}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mt-4 rounded-lg border border-mana-green bg-mana-green/20 px-4 py-3 text-xs font-medium text-grimorio-ivory"
        >
          {successMessage}
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="card-name" className="block text-xs font-semibold text-grimorio-ivory">
            Nombre
          </label>
          <input
            id="card-name"
            type="text"
            placeholder="Ej: Dragón Shivan"
            aria-invalid={!!errors.name}
            {...register('name')}
            className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-mana-red">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="card-color" className="block text-xs font-semibold text-grimorio-ivory">
            Color de Maná
          </label>
          <select
            id="card-color"
            {...register('color')}
            className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
          >
            {CARD_COLORS.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="card-type" className="block text-xs font-semibold text-grimorio-ivory">
            Tipo
          </label>
          <select
            id="card-type"
            {...typeRegistration}
            onChange={handleTypeChange}
            className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
          >
            {CARD_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="card-mana" className="block text-xs font-semibold text-grimorio-ivory">
            Coste de Maná
          </label>
          <input
            id="card-mana"
            type="number"
            min={0}
            max={20}
            aria-invalid={!!errors.manaCost}
            {...register('manaCost', { valueAsNumber: true })}
            className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
          />
          {errors.manaCost && (
            <p role="alert" className="mt-1 text-xs text-mana-red">
              {errors.manaCost.message}
            </p>
          )}
        </div>
      </div>

      {selectedType === 'Creature' && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="card-power" className="block text-xs font-semibold text-grimorio-ivory">
              Fuerza
            </label>
            <input
              id="card-power"
              type="number"
              min={0}
              max={20}
              aria-invalid={!!errors.power}
              {...register('power', { valueAsNumber: true })}
              className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
            />
            {errors.power && (
              <p role="alert" className="mt-1 text-xs text-mana-red">
                {errors.power.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="card-health" className="block text-xs font-semibold text-grimorio-ivory">
              Resistencia
            </label>
            <input
              id="card-health"
              type="number"
              min={0}
              max={20}
              aria-invalid={!!errors.health}
              {...register('health', { valueAsNumber: true })}
              className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
            />
            {errors.health && (
              <p role="alert" className="mt-1 text-xs text-mana-red">
                {errors.health.message}
              </p>
            )}
          </div>
        </div>
      )}

      {selectedType === 'Planeswalker' && (
        <div className="mt-4 max-w-xs">
          <label htmlFor="card-loyalty" className="block text-xs font-semibold text-grimorio-ivory">
            Lealtad Inicial
          </label>
          <input
            id="card-loyalty"
            type="number"
            min={0}
            max={20}
            aria-invalid={!!errors.loyalty}
            {...register('loyalty', { valueAsNumber: true })}
            className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
          />
          {errors.loyalty && (
            <p role="alert" className="mt-1 text-xs text-mana-red">
              {errors.loyalty.message}
            </p>
          )}
        </div>
      )}

      <div className="mt-4">
        <label htmlFor="card-description" className="block text-xs font-semibold text-grimorio-ivory">
          Habilidad o Descripción
        </label>
        <textarea
          id="card-description"
          rows={2}
          placeholder="Describe el efecto o habilidad del hechizo..."
          aria-invalid={!!errors.description}
          {...register('description')}
          className="mt-1 w-full rounded-lg border border-grimorio-slate bg-grimorio-void px-3 py-2 text-sm text-grimorio-ivory focus:border-grimorio-gold focus:outline-none"
        />
        {errors.description && (
          <p role="alert" className="mt-1 text-xs text-mana-red">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="cursor-pointer rounded-xl bg-grimorio-gold px-5 py-2.5 text-xs font-bold text-grimorio-void transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Inscribiendo carta...' : 'Añadir al Grimorio'}
        </button>
      </div>
    </form>
  );
}