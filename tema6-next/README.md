# MTG Grimorio · Misión 6 (Boss Final: Next.js 16)

**Misión M6 · Framework Next.js** y **U7 · Testing** — *Programación Web I (Cliente)* · Grado en Ingeniería del Software (U-tad 2026–2027).

Aplicación web *full-stack* desarrollada con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Zod**, respaldada por una suite de pruebas automatizadas con **Vitest** y **React Testing Library**. El proyecto evoluciona el universo de *Magic: The Gathering* (*MTG Grimorio*) hacia una arquitectura híbrida servidor-cliente con *Route Handlers* propios (`/api/cards` y `/api/cards/[slug]`), renderizado en servidor mediante *React Server Components*, rutas dinámicas (`/grimorio/[slug]`) y manejo explícito de errores (`notFound()`, `not-found.tsx`, `loading.tsx` y `error.tsx`).

- **URL de producción (Vercel):** https://prog-web-i-mu.vercel.app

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

3. Abrir la aplicación en `http://localhost:3000` (el catálogo completo está en `http://localhost:3000/grimorio` y el endpoint JSON de la API interna responde en `http://localhost:3000/api/cards`).

4. Ejecutar la suite de pruebas automatizadas de Vitest en modo de ejecución única (11 tests en 4 suites):

   ```bash
   npm run test:run
   ```

5. Generar la compilación optimizada de producción y arrancarla localmente:

   ```bash
   npm run build
   npm run start
   ```

---

## Arquitectura Implementada (Fases 1 a 6)

- **`vitest.config.ts` y `src/setupTests.ts`:** Configuración aislada del entorno de pruebas con `@vitejs/plugin-react`, entorno `jsdom`, deduplicación de `react` y `react-dom`, resolución del alias `@/*` y registro global de los *matchers* semánticos de `@testing-library/jest-dom`.
- **`src/app/globals.css`:** Sistema de diseño *CSS-first* de Tailwind CSS v4 mediante `@import "tailwindcss";` y bloque `@theme` con la paleta *Arcane Dualism*, los cinco tokens oficiales de maná de *Magic* y las variables tipográficas (`--font-grimorio` y `--font-body`).
- **`src/schemas/cardSchema.ts`:** Contrato único de validación con **Zod** (`createCardSchema`), reglas cruzadas mediante `.superRefine()` (exigiendo `health >= 1` en cartas de tipo *Creature* y `loyalty >= 1` en *Planeswalker*) y función pura `slugifyCardName()` para normalizar URLs dinámicas.
- **`src/lib/cardsStore.ts`:** Almacén de datos en memoria respaldado en `globalThis` (`mtgCardsStore`) con operaciones puras de consulta (`getAllCards`, `getCardBySlug`) e inserción sin duplicados de *slug* (`createCardInStore`).
- **`src/app/api/cards/route.ts` y `src/app/api/cards/[slug]/route.ts`:** *Route Handlers* propios con métodos `GET` (listado filtrable por `?color=` y `?q=`, y consulta individual por `slug`) y `POST` (validación en servidor con Zod y códigos de estado HTTP `200`, `201`, `400`, `404` y `409`).
- **`src/app/layout.tsx`:** *Layout* raíz (*Server Component*) con configuración nativa de metadatos SEO (`Metadata`), autoalojamiento de tipografías *Cinzel* e *Inter* mediante `next/font/google`, navegación superior con `next/link` y pie de página global.
- **`src/app/grimorio/layout.tsx`:** *Layout* anidado para el árbol de rutas `/grimorio` y `/grimorio/[slug]`, manteniendo persistente la cabecera contextual *Cámara del Grimorio* y los indicadores de maná (`W`, `U`, `B`, `R`, `G`).
- **`src/app/page.tsx` y `src/app/grimorio/page.tsx`:** Portada principal y página del catálogo (*Server Component* con `export const dynamic = 'force-dynamic'`) que obtiene las cartas directamente desde `getAllCards()` en el servidor y delega la interactividad en componentes cliente hoja.
- **`src/app/grimorio/[slug]/page.tsx`:** Ruta dinámica (*async Server Component* con `export const dynamic = 'force-dynamic'`) con metadatos dinámicos (`generateMetadata`), resolución asíncrona de `params` (`await params`), lectura directa mediante `getCardBySlug(slug)` e invocación de `notFound()` cuando el *slug* no existe.
- **`src/app/grimorio/[slug]/not-found.tsx` y `src/app/not-found.tsx`:** Vistas personalizadas con código HTTP `404` real para cartas inexistentes y rutas globales no emparejadas.
- **`src/app/grimorio/loading.tsx` y `src/app/grimorio/error.tsx`:** Límite automático de carga (`Suspense`) y *Error Boundary* de ruta (`'use client'`) con recuperación interactiva mediante `reset()`.
- **`src/components/MagicCardItem.tsx`:** Componente presentacional (*Server Component*) que renderiza la tarjeta de cada carta en el servidor sin añadir JavaScript de hidratación al cliente.
- **`src/components/CreateCardForm.tsx` y `src/components/GrimorioExplorer.tsx`:** Componentes hoja con `'use client'` aislados estrictamente para el formulario de creación (`React Hook Form` + `zodResolver` + `router.refresh()`) y el buscador con filtrado por color de maná mediante estado derivado (`.filter()`).
- **`src/lib/smoke.test.ts`, `src/schemas/cardSchema.test.ts`, `src/app/api/cards/route.test.ts` y `src/components/GrimorioExplorer.test.tsx`:** Red completa de 11 pruebas automatizadas que cubren el entorno `jsdom`, reglas cruzadas y casos límite en Zod, respuestas HTTP (`200`, `201`, `400`, `409`) en el *Route Handler* y comportamiento accesible en UI con React Testing Library.

---

## Uso de IA

*En cumplimiento de la Regla de Oro de la asignatura, la Inteligencia Artificial (Gemini CLI y asistente de arquitectura) se emplea como consultora técnica y pareja de programación por fases, manteniendo la escritura, revisión y verificación del código bajo supervisión directa.*

### 1. Tareas delegadas y estructura de trabajo

- Planificación incremental en 6 fases con hitos comprobables e historial de *commits* semánticos.
- Asistencia en la configuración de **Vitest** sobre Next.js 16 (separado de Turbopack) y en el diseño del almacén compartido en memoria mediante `globalThis`.
- Revisión del contrato de validación cruzada en Zod (`.superRefine()`) y diseño de casos límite para las pruebas unitarias, de integración de API y de comportamiento de interfaz.
- Diseño de la jerarquía de *layouts* anidados (`layout.tsx` raíz y `/grimorio/layout.tsx`), lectura de datos en servidor, ruta dinámica `/grimorio/[slug]` y aislamiento de la frontera `'use client'` en los componentes interactivos.

### 2. Prompts reales relevantes

- *"Actúa como mi compañero de programación y evaluador exigente para el Boss Final: M6 · Next.js 16 y U7 · Vitest. Propón un plan de 6 fases pequeñas con hitos comprobables y explícame los conceptos de Next.js 16 antes de escribir código, sin modificar archivos directamente."*
- *"¿Cómo se configura `vitest.config.ts` con jsdom y alias `'@/*'` en Next.js 16 para probar tanto funciones puras de Zod como componentes TSX sin entrar en conflicto con Turbopack?"*

### 3. Supervisión, errores detectados y verificación

- **Detección de inconsistencia de tipos en datos semilla (`cardsStore.ts`):** En la propuesta inicial de datos de prueba para la carta *Loto Negro*, la IA asignó `color: 'Artifact'` cuando `'Artifact'` pertenece al dominio de `CARD_TYPES` y no a `CARD_COLORS`. El fallo fue detectado mediante el comprobador estático de TypeScript (`ts(2322)`) y corregido asignando `color: 'Colorless'` antes de registrar el *commit*.
- **Diagnóstico de duplicidad de instancias de React en Vitest (`Invalid hook call`):** Al ejecutar `GrimorioExplorer.test.tsx`, el *stack trace* de Vitest reveló que `react` se resolvía desde `tema6-next/node_modules` mientras `react-dom` se cargaba desde un `node_modules` residual en el directorio raíz padre, provocando `Cannot read properties of null (reading 'useState')`. Se eliminaron los archivos residuales de la raíz, se añadió `dedupe: ['react', 'react-dom']` en `vitest.config.ts` y se instalaron las dependencias junto con `@types/node@^22` dentro de `tema6-next`.
- **Resolución de despliegue y renderizado en producción en Vercel (error React `#441`):** Tras ajustar el *Root Directory* a `tema6-next` y el *Framework Preset* a `Next.js`, se detectó que en producción la ruta `/grimorio` activaba `error.tsx` con `Minified React error #441` debido a que los *Server Components* ejecutaban un auto-`fetch` HTTP contra su propio dominio en Vercel. Se sustituyó esa llamada HTTP interna por invocaciones directas a `getAllCards()` y `getCardBySlug()` sobre `cardsStore.ts` con `export const dynamic = 'force-dynamic'`.
- **Verificación integral:** Ejecución de `npm run test:run` (11/11 tests en verde), `npm run build` (compilación limpia de producción con Next.js 16 y Turbopack) y verificación funcional completa en producción sobre `https://prog-web-i-mu.vercel.app`.

---

## Autopsia (Decisiones Técnicas)

### 1. Almacén compartido en `globalThis` frente a variable de módulo en el *Route Handler*

- **Decisión:** Persistir la colección inicial de cartas en una propiedad tipada sobre `globalThis` (`globalForCards.mtgCardsStore`) dentro de `src/lib/cardsStore.ts`.
- **Alternativa descartada:** Declarar un array mutable (`let cards = [...]`) exportado directamente desde el archivo del módulo.
- **Justificación:** En Next.js 16, el empaquetador genera paquetes separados para las páginas y para los *Route Handlers*; si se usa una variable de módulo convencional, cada paquete carga su propia copia del array y las cartas creadas mediante `POST /api/cards` no aparecen al renderizar `/grimorio`. Vincular la referencia a `globalThis` garantiza una fuente de verdad única compartida entre ambos.
- **Limitación asumida:** El almacén vive en la memoria del proceso, por lo que en un despliegue *serverless* como Vercel cada instancia mantiene su propia copia y esta se pierde cuando la instancia se recicla. Una carta creada mediante el formulario puede, por tanto, no aparecer si la siguiente petición la atiende otra instancia, o desaparecer pasado un tiempo. Se acepta porque el almacén simula una base de datos para los fines de la práctica; en un entorno real se sustituiría por una base de datos externa, y bastaría con reemplazar las funciones de `cardsStore.ts` sin tocar *Route Handlers* ni componentes.

### 2. Esquema Zod compartido con `.superRefine()` frente a validación separada cliente/servidor

- **Decisión:** Definir un único contrato (`createCardSchema`) en `src/schemas/cardSchema.ts` con validación cruzada mediante `.superRefine()`, reutilizado tanto en el *Route Handler* (`safeParse`) como en el formulario cliente (`zodResolver`).
- **Alternativa descartada:** Validar los formularios únicamente en el navegador y comprobar campos manualmente con condicionales imperativos en `app/api/cards/route.ts`.
- **Justificación:** Evita duplicar reglas de negocio (como exigir resistencia mínima en criaturas o lealtad mínima en *Planeswalkers*), mantiene el tipado estático sincronizado mediante `z.infer<>` y blinda la API frente a peticiones externas malformadas devolviendo errores estructurados con código `400 Bad Request`.

### 3. Configuración independiente de Vitest (`vitest.config.ts`) con `jsdom` frente a Jest

- **Decisión:** Configurar Vitest mediante un archivo `vitest.config.ts` dedicado con `@vitejs/plugin-react`, entorno `jsdom` y deduplicación de React, ejecutando las pruebas en modo CI con `vitest run`.
- **Alternativa descartada:** Configurar Jest con transformadores Babel (`babel-jest`) o acoplar la configuración de pruebas al motor de compilación de Next.js.
- **Justificación:** Next.js 16 utiliza Turbopack y carece de `vite.config.ts`; un archivo `vitest.config.ts` aislado permite resolver los alias `@/*` y ejecutar pruebas unitarias y de comportamiento en milisegundos con compatibilidad nativa con TypeScript y ESM.

### 4. *Layouts* anidados como *Server Components* y navegación con `<Link>` frente a envoltorios cliente

- **Decisión:** Mantener `src/app/layout.tsx` y `src/app/grimorio/layout.tsx` como *React Server Components* puros sin directiva `'use client'`, utilizando `next/link` para transiciones internas y `next/font/google` para autoalojar *Cinzel* e *Inter*.
- **Alternativa descartada:** Marcar los *layouts* superiores con `'use client'` o emplear enlaces HTML tradicionales (`<a>`) entre rutas de la propia aplicación.
- **Justificación:** Conservar toda la estructura de navegación y envoltorios en el servidor evita enviar JavaScript de hidratación innecesario al navegador, preserva el estado del árbol superior al navegar entre `/` y `/grimorio` sin recargas completas y elimina el parpadeo de fuentes (*FOUT*).

### 5. Lectura directa desde `cardsStore.ts` con `dynamic = 'force-dynamic'` frente a auto-`fetch` HTTP o `useEffect` en cliente

- **Decisión:** Obtener las cartas directamente desde `getAllCards()` y `getCardBySlug()` en los *Server Components* (`src/app/grimorio/page.tsx` y `src/app/grimorio/[slug]/page.tsx`) exportando `export const dynamic = 'force-dynamic'`, manteniendo los *Route Handlers* (`/api/cards` y `/api/cards/[slug]`) para mutaciones `POST` y consumo externo.
- **Alternativa descartada:** Realizar un auto-`fetch` HTTP desde el *Server Component* hacia `/api/cards` construyendo la URL con `headers()`, o descargar los datos en el cliente mediante `useEffect`.
- **Justificación:** En el App Router, los *Server Components* ya se ejecutan en el servidor; consultar directamente el almacén evita un salto de red HTTP innecesario contra el propio dominio (que en entornos *serverless* como Vercel puede ser bloqueado por la capa perimetral y lanzar excepciones de servidor), mantiene el renderizado dinámico actualizado tras cada `router.refresh()` y conserva el HTML renderizado desde la primera carga.

### 6. Frontera `'use client'` aislada en componentes hoja y revalidación con `router.refresh()`

- **Decisión:** Mantener `src/app/grimorio/page.tsx` como *Server Component* que pasa las cartas serializadas (`initialCards`) a `GrimorioExplorer.tsx`, aislando `'use client'` exclusivamente en `GrimorioExplorer.tsx` (filtros derivados) y `CreateCardForm.tsx` (formulario con React Hook Form + Zod que dispara `router.refresh()` tras un `POST` exitoso).
- **Alternativa descartada:** Convertir toda la ruta `/grimorio` en *Client Component* y gestionar una copia mutable del array de cartas en estado local (`useState`).
- **Justificación:** Limita el JavaScript hidratado en el cliente a los controles interactivos reales, evita duplicar estado derivado en el explorador mediante `.filter()` sobre las *props* del servidor y garantiza que tras crear una carta el árbol de *Server Components* se revalide manteniendo sincronizada la fuente de verdad en el servidor.

### 7. Ruta dinámica `[slug]` con `await params`, `notFound()` y `not-found.tsx` frente a renderizado condicional de errores

- **Decisión:** Resolver `params` de forma asíncrona (`await params`) en `src/app/grimorio/[slug]/page.tsx` y ejecutar `notFound()` cuando `getCardBySlug(slug)` devuelve `undefined`, delegando la interfaz en `src/app/grimorio/[slug]/not-found.tsx`.
- **Alternativa descartada:** Acceder de forma síncrona a `params.slug` o renderizar un bloque `if (!card) return <p>No encontrada</p>` dentro de `page.tsx`.
- **Justificación:** En Next.js 16 `params` es una `Promise` que requiere `await`, e invocar `notFound()` interrumpe el renderizado en el servidor enviando una respuesta HTTP `404 Not Found` real al navegador y a los buscadores.

### 8. Pruebas de comportamiento y contrato HTTP (Vitest + RTL) frente a pruebas de implementación

- **Decisión:** Probar `GrimorioExplorer` consultando el DOM mediante roles y etiquetas accesibles (`getByLabelText`, `getByRole`) con `userEvent`, y verificar los *Route Handlers* (`GET` y `POST`) comprobando códigos de estado HTTP (`200`, `201`, `400`, `409`) y casos límite del esquema Zod.
- **Alternativa descartada:** Inspeccionar variables internas de estado de React o acoplar las aserciones a clases CSS concretas.
- **Justificación:** Verificar el comportamiento observable y las fronteras de contrato garantiza que las pruebas protejan la experiencia real del usuario y la integridad de la API sin romperse ante refactorizaciones internas.