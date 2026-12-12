import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

// QUÉ: Configuración de Vitest para Next.js 16 con entorno jsdom y resolución del alias '@'.
// POR QUÉ: Next.js 16 usa Turbopack y no tiene vite.config.ts; Vitest necesita este archivo para compilar TSX, simular el DOM y resolver '@/*'.
// ALTERNATIVA DESCARTADA: Usar Jest con babel-jest, descartado por ser más lento y porque Vitest es el runner estándar de la asignatura (U7).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    globals: true,
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});