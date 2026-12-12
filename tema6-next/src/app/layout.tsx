import type { Metadata } from 'next';
import Link from 'next/link';
import { Cinzel, Inter } from 'next/font/google';
import './globals.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cinzel',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'MTG Grimorio · Archivo Arcano de Cartas',
    template: '%s | MTG Grimorio',
  },
  description:
    'Plataforma full-stack en Next.js 16 para consultar, filtrar y forjar cartas de Magic: The Gathering.',
};

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/grimorio', label: 'Grimorio' },
] as const;

// QUÉ: Layout raíz de la aplicación (Server Component) con fuentes optimizadas, cabecera global y footer.
// POR QUÉ: Persiste entre todas las rutas sin re-renderizarse y elimina el FOUT al autoalojar Cinzel e Inter con next/font/google.
// ALTERNATIVA DESCARTADA: Cargar Google Fonts con <link> externos en <head>, lo que introduce peticiones bloqueantes y desplazamiento de diseño.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-grimorio-void font-body text-grimorio-ivory antialiased">
        <header className="sticky top-0 z-50 border-b border-grimorio-gold/25 bg-grimorio-obsidian/90 backdrop-blur-md">
          <nav
            aria-label="Navegación principal"
            className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8"
          >
            <Link
              href="/"
              className="font-grimorio text-lg font-extrabold tracking-wider text-grimorio-gold transition hover:opacity-90 md:text-xl"
            >
              🪄 MTG Grimorio
            </Link>

            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-grimorio-ivory transition hover:text-grimorio-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-grimorio-gold/20 bg-grimorio-obsidian py-6 text-center text-xs text-grimorio-mist">
          <div className="mx-auto max-w-6xl px-4">
            <p className="font-grimorio text-sm font-semibold text-grimorio-gold">
              MTG Grimorio · Next.js 16 App Router
            </p>
            <p className="mt-1">
              Programación Web I (Cliente) · U-tad 2026–2027
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
