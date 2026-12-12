import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { MagicCard } from '@/schemas/cardSchema';

interface CardDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function fetchCardBySlugFromApi(slug: string): Promise<MagicCard | null> {
  const headersList = await headers();
  const host = headersList.get('host') ?? 'localhost:3000';
  const protocol = host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https';

  const response = await fetch(`${protocol}://${host}/api/cards/${slug}`, {
    cache: 'no-store',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Error ${response.status} al recuperar la carta "${slug}".`);
  }

  return response.json();
}

export async function generateMetadata({ params }: CardDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = await fetchCardBySlugFromApi(slug);

  if (!card) {
    return { title: 'Carta no encontrada' };
  }

  return {
    title: card.name,
    description: card.description,
  };
}

// QUÉ: Página dinámica (Server Component) para la ficha individual de cada carta en /grimorio/[slug].
// POR QUÉ: Resuelve params de forma asíncrona (Next.js 16), consulta el Route Handler en servidor e invoca notFound() ante un 404.
// ALTERNATIVA DESCARTADA: Renderizar un mensaje condicional de error dentro de la propia página sin devolver estado HTTP 404.
export default async function CardDetailPage({ params }: CardDetailPageProps) {
  const { slug } = await params;
  const card = await fetchCardBySlugFromApi(slug);

  if (!card) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl rounded-2xl border-2 border-grimorio-gold/40 bg-grimorio-obsidian p-6 shadow-xl md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grimorio-slate pb-5">
        <div>
          <span className="text-xs font-bold tracking-widest text-grimorio-gold uppercase">
            {card.type} · {card.color}
          </span>
          <h2 className="mt-1 font-grimorio text-3xl font-extrabold text-grimorio-ivory md:text-4xl">
            {card.name}
          </h2>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-grimorio-gold bg-grimorio-void font-grimorio text-lg font-bold text-grimorio-gold">
          {card.manaCost}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-grimorio-slate bg-grimorio-void/80 p-5">
        <p className="text-xs font-semibold tracking-wider text-grimorio-mist uppercase">
          Texto de reglas y habilidad
        </p>
        <p className="mt-3 text-base leading-relaxed text-grimorio-ivory">
          {card.description}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-grimorio-slate bg-grimorio-void p-4">
          <dt className="text-xs text-grimorio-mist">Identificador (Slug)</dt>
          <dd className="mt-1 font-mono text-xs font-semibold text-grimorio-gold">
            /{card.slug}
          </dd>
        </div>

        {card.type === 'Creature' && (
          <div className="rounded-xl border border-grimorio-slate bg-grimorio-void p-4">
            <dt className="text-xs text-grimorio-mist">Combate (Fuerza / Resistencia)</dt>
            <dd className="mt-1 font-grimorio text-lg font-bold text-grimorio-ivory">
              ⚔️ {card.power} / 🛡️ {card.health}
            </dd>
          </div>
        )}

        {card.type === 'Planeswalker' && (
          <div className="rounded-xl border border-grimorio-slate bg-grimorio-void p-4">
            <dt className="text-xs text-grimorio-mist">Lealtad Inicial</dt>
            <dd className="mt-1 font-grimorio text-lg font-bold text-grimorio-ivory">
              ✦ {card.loyalty}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-8 flex items-center justify-between border-t border-grimorio-slate pt-5">
        <Link
          href="/grimorio"
          className="rounded-lg bg-grimorio-gold px-5 py-2.5 text-xs font-bold text-grimorio-void transition hover:opacity-90"
        >
          ← Volver al Grimorio
        </Link>

        <span className="text-xs text-grimorio-mist">
          Registro: {new Date(card.createdAt).toLocaleDateString('es-ES')}
        </span>
      </div>
    </article>
  );
}