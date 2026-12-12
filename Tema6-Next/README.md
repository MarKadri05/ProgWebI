# MTG Grimorio · Misión 6 (Boss Final: Next.js 16)

**Misión M6 · Framework Next.js** y **U7 · Testing** — *Programación Web I (Cliente)* · Grado en Ingeniería del Software (U-tad 2026–2027).

Aplicación web *full-stack* desarrollada con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Zod**, respaldada por una suite de pruebas automatizadas con **Vitest** y **React Testing Library**. El proyecto evoluciona el universo de *Magic: The Gathering* (*MTG Grimorio*) hacia una arquitectura híbrida servidor-cliente con un *Route Handler* propio (`/api/cards`), renderizado en servidor mediante *React Server Components*, rutas dinámicas (`/grimorio/[slug]`) y manejo explícito de errores (`notFound()`, `not-found.tsx` y `error.tsx`).

- **URL de producción (Vercel):** *(Pendiente de despliegue en Fase 6)*

---

## Instrucciones de Ejecución y Pruebas

1. Acceder al directorio del proyecto e instalar las dependencias:

   ```bash
   cd tema6-next
   npm install
   ```

2. Iniciar el servidor de desarrollo local con Turbopack:

   ```bash
   npm run dev
   ```

3. Abrir la aplicación en `http://localhost:3000` (el endpoint JSON de la API interna responde en `http://localhost:3000/api/cards`).

4. Ejecutar la suite de pruebas automatizadas de Vitest en modo de ejecución única:

   ```bash
   npm run test:run
   ```

---

## Arquitectura Implementada (Fases 1 a 4)

- **`vitest.config.ts` y `src/setupTests.ts`:** Configuración aislada del entorno de pruebas con `@vitejs/plugin-react`, entorno `jsdom`, resolución del alias `@/*` y registro global de los *matchers* semánticos de `@testing-library/jest-dom`.
- **`src/app/globals.css`:** Sistema de diseño *CSS-first* de Tailwind CSS v4 mediante `@import "tailwindcss";` y bloque `@theme` con la paleta *Arcane Dualism*, los cinco tokens oficiales de maná de *Magic* y las variables tipográficas (`--font-grimorio` y `--font-body`).
- **`src/schemas/cardSchema.ts`:** Contrato único de validación con **Zod** (`createCardSchema`), reglas cruzadas mediante `.superRefine()` (exigiendo `health >= 1` en cartas de tipo *Creature* y `loyalty >= 1` en *Planeswalker*) y función pura `slugifyCardName()` para normalizar URLs dinámicas.
- **`src/lib/cardsStore.ts`:** Almacén de datos en memoria respaldado en `globalThis` (`mtgCardsStore`) con operaciones puras de consulta (`getAllCards`, `getCardBySlug`) e inserción sin duplicados de *slug* (`createCardInStore`).
- **`src/app/api/cards/route.ts`:** *Route Handler* propio con métodos `GET` (filtrado declarativo mediante `.filter()` por parámetros `?color=` y `?q=`) y `POST` (validación en servidor con Zod y códigos de estado HTTP `200`, `201`, `400` y `409`).
- **`src/app/layout.tsx`:** *Layout* raíz (*Server Component*) con configuración nativa de metadatos SEO (`Metadata`), autoalojamiento de tipografías *Cinzel* e *Inter* mediante `next/font/google`, navegación superior con `next/link` y pie de página global.
- **`src/app/grimorio/layout.tsx`:** *Layout* anidado para el árbol de rutas `/grimorio` y `/grimorio/[slug]`, manteniendo persistente la cabecera contextual *Cámara del Grimorio* y los indicadores de maná (`W`, `U`, `B`, `R`, `G`).
- **`src/app/page.tsx`:** Portada principal (*Server Component*) con acceso directo al catálogo `/grimorio` y al endpoint JSON `/api/cards`.
- **`src/app/grimorio/page.tsx`:** Página del catálogo (*async Server Component*) que obtiene la lista de cartas desde `/api/cards` mediante `fetch` en el servidor (`headers()` y `cache: 'no-store'`) y las renderiza con `.map()`.
- **`src/components/MagicCardItem.tsx`:** Componente presentacional (*Server Component*) que muestra el coste de maná, color, tipo, estadísticas (*Fuerza/Resistencia* o *Lealtad*) y enlace a `/grimorio/[slug]` sin añadir JavaScript de hidratación al cliente.
- **`src/app/grimorio/loading.tsx` y `src/app/grimorio/error.tsx`:** Límite automático de carga (`Suspense`) y *Error Boundary* de ruta (`'use client'`) con recuperación interactiva mediante `reset()`.
- **`src/lib/smoke.test.ts` y `src/schemas/cardSchema.test.ts`:** Batería inicial de pruebas unitarias sobre el entorno `jsdom`, la normalización de *slugs* y los casos límite del esquema de validación.

---

## Uso de IA

*En cumplimiento de la Regla de Oro de la asignatura, la Inteligencia Artificial (Gemini CLI y asistente de arquitectura) se emplea como consultora técnica y pareja de programación por fases, manteniendo la escritura, revisión y verificación del código bajo supervisión directa.*

### 1. Tareas delegadas y estructura de trabajo

- Planificación incremental en 6 fases con hitos comprobables e historial de *commits* semánticos.
- Asistencia en la configuración de **Vitest** sobre Next.js 16 (separado de Turbopack) y en el diseño del almacén compartido en memoria mediante `globalThis`.
- Revisión del contrato de validación cruzada en Zod (`.superRefine()`) y diseño de casos límite para las pruebas unitarias.
- Diseño de la jerarquía de *layouts* anidados en el App Router (`layout.tsx` raíz y `/grimorio/layout.tsx`) y del flujo de *data fetching* en servidor (`async/await` + `headers()`) con manejo declarativo de estados (`loading.tsx` y `error.tsx`).

### 2. Prompts reales relevantes

- *"Actúa como mi compañero de programación y evaluador exigente para el Boss Final: M6 · Next.js 16 y U7 · Vitest. Propón un plan de 6 fases pequeñas con hitos comprobables y explícame los conceptos de Next.js 16 antes de escribir código, sin modificar archivos directamente."*
- *"¿Cómo se configura `vitest.config.ts` con jsdom y alias `'@/*'` en Next.js 16 para probar tanto funciones puras de Zod como componentes TSX sin entrar en conflicto con Turbopack?"*

### 3. Supervisión, errores detectados y verificación

- **Detección de inconsistencia de tipos en datos semilla (`cardsStore.ts`):** En la propuesta inicial de datos de prueba para la carta *Loto Negro*, la IA asignó `color: 'Artifact'` cuando `'Artifact'` pertenece al dominio de `CARD_TYPES` y no a `CARD_COLORS`. El fallo fue detectado mediante el comprobador estático de TypeScript (`ts(2322)`) y corregido asignando `color: 'Colorless'` antes de registrar el *commit*.
- **Comprobación de entorno, navegación y *data fetching*:** Ejecución de `npx tsc --noEmit` y `npm run test:run` al cierre de cada fase, e inspección en `http://localhost:3000/grimorio` confirmando el renderizado en servidor de las 4 cartas iniciales (*Relámpago*, *Ángel de Serra*, *Jace, el Escultor Mental* y *Loto Negro*) servidas desde `/api/cards`.

---

## Autopsia (Decisiones Técnicas)

### 1. Almacén compartido en `globalThis` frente a variable de módulo en el *Route Handler*

- **Decisión:** Persistir la colección inicial de cartas en una propiedad tipada sobre `globalThis` (`globalForCards.mtgCardsStore`) dentro de `src/lib/cardsStore.ts`.
- **Alternativa descartada:** Declarar un array mutable (`let cards = [...]`) exportado directamente desde el archivo del módulo.
- **Justificación:** En Next.js 16 con Turbopack, la recarga en caliente (*HMR*) y el aislamiento entre rutas de servidor pueden reevaluar módulos independientes, provocando que las cartas creadas mediante `POST /api/cards` desaparezcan al navegar entre páginas. Vincular la referencia a `globalThis` garantiza una fuente de verdad única compartida entre el *Route Handler* y los *Server Components* durante toda la sesión.

### 2. Esquema Zod compartido con `.superRefine()` frente a validación separada cliente/servidor

- **Decisión:** Definir un único contrato (`createCardSchema`) en `src/schemas/cardSchema.ts` con validación cruzada mediante `.superRefine()`, reutilizado tanto en el *Route Handler* (`safeParse`) como en el formulario cliente (`zodResolver`).
- **Alternativa descartada:** Validar los formularios únicamente en el navegador y comprobar campos manualmente con condicionales imperativos en `app/api/cards/route.ts`.
- **Justificación:** Evita duplicar reglas de negocio (como exigir resistencia mínima en criaturas o lealtad mínima en *Planeswalkers*), mantiene el tipado estático sincronizado mediante `z.infer<>` y blinda la API frente a peticiones externas malformadas devolviendo errores estructurados con código `400 Bad Request`.

### 3. Configuración independiente de Vitest (`vitest.config.ts`) con `jsdom` frente a Jest

- **Decisión:** Configurar Vitest mediante un archivo `vitest.config.ts` dedicado con `@vitejs/plugin-react` y entorno `jsdom`, ejecutando las pruebas en modo CI con `vitest run`.
- **Alternativa descartada:** Configurar Jest con transformadores Babel (`babel-jest`) o acoplar la configuración de pruebas al motor de compilación de Next.js.
- **Justificación:** Next.js 16 utiliza Turbopack y carece de `vite.config.ts`; un archivo `vitest.config.ts` aislado permite resolver los alias `@/*` y ejecutar pruebas unitarias y de comportamiento en milisegundos con compatibilidad nativa con TypeScript y ESM.

### 4. *Layouts* anidados como *Server Components* y navegación con `<Link>` frente a envoltorios cliente

- **Decisión:** Mantener `src/app/layout.tsx` y `src/app/grimorio/layout.tsx` como *React Server Components* puros sin directiva `'use client'`, utilizando `next/link` para transiciones internas y `next/font/google` para autoalojar *Cinzel* e *Inter*.
- **Alternativa descartada:** Marcar los *layouts* superiores con `'use client'` o emplear enlaces HTML tradicionales (`<a>`) entre rutas de la propia aplicación.
- **Justificación:** Conservar toda la estructura de navegación y envoltorios en el servidor evita enviar JavaScript de hidratación innecesario al navegador, preserva el estado del árbol superior al navegar entre `/` y `/grimorio` sin recargas completas y elimina el parpadeo de fuentes (*FOUT*).

### 5. *Data fetching* en *Server Component* (`async/await` + `headers()`) con `loading.tsx` y `error.tsx` frente a `useEffect` en cliente

- **Decisión:** Ejecutar la llamada `fetch` al *Route Handler* `/api/cards` directamente en el *Server Component* `src/app/grimorio/page.tsx` (construyendo el origen dinámicamente con `headers()` y usando `cache: 'no-store'`), delegando los estados de espera y fallo a `loading.tsx` y `error.tsx`.
- **Alternativa descartada:** Marcar `page.tsx` con `'use client'` para descargar las cartas desde el navegador mediante `useEffect` y estados locales `isLoading` y `error`.
- **Justificación:** Realizar el *fetch* en el servidor elimina peticiones en cascada (*waterfalls*) en el cliente, entrega el HTML con las cartas ya renderizadas desde la primera carga y mantiene `'use client'` aislado estrictamente en `error.tsx`, donde React lo requiere para capturar excepciones de red y permitir reintentos mediante `reset()`.
- **Contrapartida asumida:** Consumir el propio *Route Handler* desde un *Server Component* implica una petición HTTP al mismo servidor que la documentación de Next.js desaconseja para datos internos, cuya alternativa es invocar directamente `getAllCards()` desde `cardsStore.ts`. Se mantiene el `fetch` para que el catálogo consuma exactamente el mismo contrato HTTP (filtros `?color=` y `?q=` incluidos) que cualquier cliente externo, a costa de ese salto de red adicional.