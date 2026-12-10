// QUÉ: Importación global de los matchers de @testing-library/jest-dom para Vitest.
// POR QUÉ: Añade aserciones semánticas de DOM (toBeInTheDocument, toBeDisabled, etc.) antes de ejecutar cada suite.
// ALTERNATIVA DESCARTADA: Importar '@testing-library/jest-dom/vitest' manualmente al principio de cada archivo .test.tsx.
import '@testing-library/jest-dom/vitest';