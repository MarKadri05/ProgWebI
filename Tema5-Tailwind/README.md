# MTG Grimorio · Misión 5 (Pixel Perfect)

Misión M5 · Programación Web I (Cliente) — Grado en Ingeniería del Software (U-tad 2026–2027).

*Landing page* promocional desarrollada con **Vite + React 19 (JSX)** y **Tailwind CSS v4** bajo el enfoque *CSS-first*. El proyecto presenta **MTG Grimorio**, una plataforma de construcción de mazos y seguimiento de torneos para *Magic: The Gathering*, implementando un sistema de diseño propio mediante `@theme`, arquitectura *mobile-first* verificada en `360px`, `768px` (`md:`) y `1280px` (`xl:`), modo oscuro persistente sin parpadeo inicial y animaciones personalizadas.

---

## Instrucciones de Ejecución

1. Instalar las dependencias del proyecto:

   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo local de Vite:

   ```bash
   npm run dev
   ```

3. Abrir la aplicación en el navegador (por defecto en `http://localhost:5173/`).

4. Comprobar la adaptación responsiva en las DevTools (`360px`, `768px` y `1280px`), alternar entre el **Modo Pergamino** (claro) y el **Modo Vacío** (oscuro) desde la barra de navegación superior, y probar el selector de facturación **Mensual / Anual** en la sección de planes.

---

## Arquitectura Final del Proyecto

- **`index.html`:** Configuración del documento en español (`lang="es"`), script síncrono inicial en `<head>` para aplicar la clase `.dark` antes del primer renderizado (combinando `localStorage` y `prefers-color-scheme: dark`) y carga de las tipografías `Cinzel` (títulos arcanos) e `Inter` (interfaz legible).
- **`src/index.css`:** Configuración *CSS-first* de Tailwind CSS v4 sin `tailwind.config.js` mediante `@import "tailwindcss";`, `@custom-variant dark (&:where(.dark, .dark *));` y bloque `@theme` con:
  - **Paleta *Arcane Dualism*:** `--color-grimorio-parchment`, `--color-grimorio-vellum`, `--color-grimorio-void`, `--color-grimorio-obsidian`, `--color-grimorio-ink`, `--color-grimorio-ash`, `--color-grimorio-ivory`, `--color-grimorio-mist`, `--color-grimorio-gold` y `--color-grimorio-bronze`.
  - **Tokens de maná:** `--color-mana-white`, `--color-mana-blue`, `--color-mana-black`, `--color-mana-red` y `--color-mana-green`.
  - **Tipografías propias:** `--font-grimorio` (`Cinzel`) y `--font-body` (`Inter`).
  - **Animación personalizada (BONUS):** Variable `--animate-summon` vinculada a `@keyframes summon` dentro de `@theme`, generando la utilidad nativa `animate-summon`.
- **`src/App.jsx`:** Gestión del estado del tema (`isDark`) inicializado en coherencia con `localStorage` (`tema-u5`) y `prefers-color-scheme`, sincronizado con la clase `.dark` en `document.documentElement`, junto con el selector flotante inferior izquierdo para alternar hacia las prácticas opcionales (`M1`, `M2`, `M3`) sin interferir con la cabecera principal.
- **`src/MisionPrincipal/LandingGrimorio.jsx`:** Contenedor principal de la *landing page* que orquesta todas las secciones modulares y aplica los tokens globales de fondo, tipografía y transición de tema.
- **`src/MisionPrincipal/components/Navbar.jsx`:** Barra de navegación `sticky` construida con Flexbox, enlaces renderizados declarativamente mediante `.map()`, menú desplegable para móvil (`360px`), barra horizontal desde `md:` (`768px`), contenedor centrado `max-w-7xl` en `xl:` (`1280px`) e interruptor accesible de modo oscuro; archivo normalizado en Git como `Navbar.jsx` para garantizar compatibilidad en sistemas sensibles a mayúsculas y minúsculas.
- **`src/MisionPrincipal/components/Hero.jsx`:** Sección principal *mobile-first* que escala de 1 columna (`360px`) a una rejilla asimétrica de 12 columnas en escritorio (`xl:grid-cols-12`), con animación de entrada `motion-safe:animate-summon`, botones adaptativos (`flex-col` a `sm:flex-row`), métricas renderizadas con `.map()` y tarjeta de vista previa (*Archivo de Atraxa · Commander*) con los cinco tokens de maná.
- **`src/MisionPrincipal/components/FeaturesGrid.jsx`:** Rejilla responsive de seis herramientas arcanas (`grid-cols-1` en `360px` → `md:grid-cols-2` en `768px` → `xl:grid-cols-3` en `1280px`) renderizada declarativamente mediante `.map()`.
- **`src/MisionPrincipal/components/PlanesTiers.jsx`:** Sección de suscripciones (*Pacto del Aprendiz*, *Pacto Planeswalker* y *Pacto del Archimago*) con selector interactivo de facturación **Mensual / Anual** (`useState`), destaque visual del plan recomendado y distribución en CSS Grid adaptada a tableta (`md:col-span-2` centrado para la tercera tarjeta) y escritorio (`xl:grid-cols-3`).
- **`src/MisionPrincipal/components/Footer.jsx`:** Pie de página estructurado con CSS Grid (`grid-cols-1` → `md:grid-cols-2` → `xl:grid-cols-4`), enlaces de torneos y plataforma iterados con `.map()` y barra legal inferior alineada mediante Flexbox.

---

## Uso de IA

- **Herramienta utilizada:** Gemini CLI integrado en VS Code como pareja de programación (*pair programmer*) siguiendo un plan incremental de 5 fases, manteniendo la escritura manual de todo el código JSX y CSS.
- **Prompts reales relevantes:**
  1. *Planificación por fases:* `"Propón primero un plan de 5 fases pequeñas (cada una con un hito visual comprobable y su commit previsto). En cada fase, explícame los conceptos de Tailwind v4 que necesito aplicar antes de escribir código. No escribas ningún archivo ni generes código JSX/CSS todavía."`
  2. *Sistema de diseño y puntos de ruptura:* `"Que la landing sea de un producto real temático de Magic: The Gathering ('MTG Grimorio · Deck Builder & Tournament Tracker'), con tokens temáticos en @theme en lugar de nombres genéricos, revisando explícitamente los tres breakpoints de la rúbrica: 360px (base mobile-first), 768px (md:) y 1280px (xl:)."`
  3. *Hero Section y animación BONUS:* `"Pasamos a la Fase 3 (Hero Section + Animación de entrada con @keyframes registrada en @theme para el BONUS). Explícame cómo registrar @keyframes dentro de @theme en Tailwind CSS v4 y cómo estructurar el Hero mobile-first antes de escribir el código."`
  4. *Prevención de parpadeo inicial y normalización de rutas:* `"Añadir un script síncrono en index.html sincronizado con prefers-color-scheme y localStorage en App.jsx para evitar el parpadeo inicial de tema, y corregir la capitalización de Navbar.jsx en el índice de Git."`
- **Método de verificación:** Comprobación visual en las DevTools del navegador sobre `360px`, `768px` y `1280px` para descartar desplazamientos horizontales, validación del menú desplegable móvil, ejecución de `animate-summon` al recargar, prueba del selector de tarifas Mensual/Anual, recarga forzada en modo oscuro (`localStorage` y `prefers-color-scheme: dark`) para verificar la ausencia de parpadeo inicial y comprobación del contraste WCAG AA entre **Modo Pergamino** y **Modo Vacío**.
- **Código escrito a mano:** Definición completa del bloque `@theme`, `@custom-variant dark` y `@keyframes summon` en `src/index.css`; enlace de fuentes y script inline anti-parpadeo en `index.html`; orquestación de estado y persistencia del tema en `src/App.jsx`; y maquetación de `LandingGrimorio.jsx`, `Navbar.jsx`, `Hero.jsx`, `FeaturesGrid.jsx`, `PlanesTiers.jsx` y `Footer.jsx` mediante `.map()`.

---

## Autopsia (Decisiones Técnicas)

### 1. Tokens semánticos en `@theme` con variantes de contraste diferenciadas frente a valores arbitrarios (`[#hex]`)

- **Decisión:** Definir variables semánticas (`--color-grimorio-parchment`, `--color-grimorio-void`, `--color-grimorio-gold`, `--color-grimorio-bronze`) dentro de `@theme` en `src/index.css`, utilizando bronce oscuro (`#8a6914`) para acentos tipográficos sobre fondo claro y dorado (`#d4af37`) sobre fondo oscuro.
- **Por qué:** Garantiza la legibilidad y el cumplimiento del contraste mínimo WCAG AA (4.5:1) en ambos temas, centraliza la identidad visual en CSS y permite que Tailwind v4 genere utilidades nativas (`bg-grimorio-*`, `text-grimorio-*`, `border-grimorio-*`) sin archivos de configuración JavaScript.
- **Alternativa descartada:** Utilizar valores arbitrarios repetidos en el JSX (`text-[#d4af37]`) o el antiguo `tailwind.config.js`, lo que rompería el enfoque *CSS-first* de Tailwind v4 y provocaría bajo contraste del dorado sobre fondo pergamino.

### 2. Modo oscuro manual sin parpadeo inicial mediante script síncrono en `<head>`, `@custom-variant dark` y `localStorage`

- **Decisión:** Registrar `@custom-variant dark (&:where(.dark, .dark *));` en CSS, ejecutar una función autoinvocada en `index.html` antes del primer renderizado que lee `localStorage` y `window.matchMedia('(prefers-color-scheme: dark)')` para aplicar `.dark` en `<html>`, y replicar esa misma inicialización en el estado `isDark` de `src/App.jsx`.
- **Por qué:** Permite alternar voluntariamente entre la estética de lectura (*Pergamino*) y la estética nocturna (*Vacío*) conservando la preferencia tras recargar la página, y elimina el destello blanco inicial (FOUC) antes de que React monte y ejecute `useEffect`.
- **Alternativa descartada:** Esperar al montaje de React y a la ejecución de `useEffect` para añadir la clase `.dark`, o depender únicamente de la preferencia automática del sistema operativo sin botón de control manual.

### 3. Separación estricta entre Flexbox y CSS Grid con cálculo derivado de precios frente a contenedores rígidos

- **Decisión:** Reservar Flexbox (`flex`, `justify-between`, `items-center`) para alineaciones unidimensionales en la barra de navegación `sticky`, cabeceras internas de tarjeta y barra inferior del pie de página, y emplear CSS Grid (`grid-cols-1`, `md:grid-cols-2`, `xl:grid-cols-3`, `xl:grid-cols-4`) en `FeaturesGrid.jsx`, `PlanesTiers.jsx` y `Footer.jsx` —centrando la tercera tarjeta de planes en tableta con `md:col-span-2 md:max-w-md`— junto con un único estado booleano `esAnual` que deriva el precio mostrado.
- **Por qué:** Evita desbordamientos horizontales en `360px`, impide que una tarjeta quede huérfana a la izquierda en `768px` y elimina estados redundantes al calcular la tarifa directamente durante el renderizado.
- **Alternativa descartada:** Maquetar las rejillas mediante `flex-wrap` con anchos porcentuales manuales o duplicar arrays de planes distintos para pago mensual y anual.

### 4. Registro de `@keyframes summon` dentro de `@theme` con `motion-safe:` frente a CSS externo (Bonus)

- **Decisión:** Definir `--animate-summon` y la regla `@keyframes summon` dentro del bloque `@theme` de `src/index.css` y aplicarla en `Hero.jsx` mediante la variante `motion-safe:animate-summon`.
- **Por qué:** Integra la animación dentro del motor de utilidades de Tailwind v4 para su reutilización directa como clase (`animate-summon`) y respeta la configuración de accesibilidad del usuario (`prefers-reduced-motion`).
- **Alternativa descartada:** Crear clases de animación aisladas fuera de `@theme` o instalar librerías externas de animación innecesarias.

---

# Bitácora de Decisiones Técnicas · Misión 5 (MTG Grimorio)

## Fase 1: El Design System del Planeswalker (`@theme` y Tipografías)

- **Configuración *CSS-first* (`src/index.css`):** Uso de `@import "tailwindcss";` y `@theme` sin `tailwind.config.js`, conservando los tokens previos de Aurora UI (`--color-aurora-*`) y añadiendo el espacio de nombres `--color-grimorio-*`, `--color-mana-*`, `--font-grimorio` y `--font-body`.
- **Contraste WCAG AA dual:** Separación entre `--color-grimorio-bronze` (`#8a6914`) para acentos de texto sobre `--color-grimorio-parchment` (`#f4f1ea`) y `--color-grimorio-gold` (`#d4af37`) sobre `--color-grimorio-void` (`#0d0d0f`).
- **Aislamiento de selector de opcionales (`src/App.jsx`):** Reubicación del selector de prácticas opcionales (`M1`, `M2`, `M3`) a una barra flotante inferior izquierda (`fixed bottom-4 left-4 z-50`) cuando `misionActiva === 'm5'`, liberando la cabecera superior para la *landing page*.

## Fase 2: Navegación con Flexbox y Modo Oscuro (`Navbar.jsx`)

- **Posicionamiento `sticky` vs. `fixed`:** Se opta por `sticky top-0 z-50` con `backdrop-blur-md` para mantener la barra accesible durante el desplazamiento sin extraerla del flujo normal del documento ni solapar el inicio del contenido.
- **Adaptación a `360px`, `768px` (`md:`) y `1280px` (`xl:`):**
  - **Base (`360px`):** Marca a la izquierda, botón de tema compacto (solo icono por debajo de `sm:`) y botón hamburguesa (`md:hidden`) que despliega `ENLACES_NAVEGACION` en columna.
  - **Tablet (`768px` / `md:`):** Ocultación del botón hamburguesa y despliegue horizontal de enlaces (`hidden md:flex`).
  - **Escritorio (`1280px` / `xl:`):** Contenedor centrado mediante `max-w-7xl mx-auto` con espaciado lateral ampliado (`xl:px-12`).
- **Renderizado declarativo:** Uso de un único array `ENLACES_NAVEGACION` iterado con `.map()` tanto en la vista de escritorio como en el panel móvil, evitando duplicación de marcado y cumpliendo la prohibición de bucles imperativos.

## Fase 3: Hero Section y Animación Personalizada en `@theme` (`Hero.jsx`)

- **Reto bonus (`@keyframes` en `@theme`):** Declaración de `--animate-summon: summon 0.75s cubic-bezier(0.16, 1, 0.3, 1) both;` junto con `@keyframes summon` dentro de `@theme` en `src/index.css`. Se aplica con `motion-safe:animate-summon` para respetar `prefers-reduced-motion`.
- **Adaptación *mobile-first* (`360px` → `768px` → `1280px`):**
  - **Base (`360px`):** Contenedor `grid-cols-1` centrado y botones de llamada a la acción apilados en columna (`flex-col w-full`) para evitar cortes horizontales.
  - **Tablet (`768px` / `md:`):** Escalado tipográfico (`md:text-5xl`), aumento de espaciado vertical (`md:py-20`) y botones en línea (`sm:flex-row`).
  - **Escritorio (`1280px` / `xl:`):** Rejilla asimétrica de 12 columnas (`xl:grid-cols-12`) con 7 columnas para el mensaje principal alineado a la izquierda (`xl:text-left xl:items-start`) y 5 columnas para la tarjeta interactiva de vista previa del mazo.
- **Renderizado declarativo y tokens de maná:** Iteración mediante `.map()` sobre `ESTADISTICAS_GRIMORIO` y `GEMAS_MANA` aplicando las utilidades generadas por `--color-mana-*` y el degradado `bg-linear-to-br` de Tailwind v4.

## Fase 4: Biblioteca y Pactos con CSS Grid (`FeaturesGrid.jsx` y `PlanesTiers.jsx`)

- **Rejilla de herramientas (`FeaturesGrid.jsx`):** Distribución bidimensional `grid-cols-1` (`360px`) → `md:grid-cols-2` (`768px`) → `xl:grid-cols-3` (`1280px`) renderizada con `.map()` sobre `HERRAMIENTAS_GRIMORIO`, evitando filas incompletas en todos los puntos de ruptura.
- **Comparativa de planes (`PlanesTiers.jsx`):** Selector interactivo **Mensual / Anual** controlado por un único estado booleano (`esAnual`) y ajuste en tableta (`md:col-span-2 md:mx-auto md:max-w-md xl:col-span-1 xl:max-w-none`) para centrar la tercera tarjeta antes de recuperar las 3 columnas en escritorio.

## Fase 5 y Refinamiento: Pie de Página, Anti-FOUC y Normalización en Git

- **Pie de página (`Footer.jsx`):** Rejilla de 4 columnas en escritorio (`grid-cols-1` → `md:grid-cols-2` → `xl:grid-cols-4`) vinculada al ancla `#footer` del enlace *Torneos*, con barra legal inferior alineada mediante Flexbox.
- **Prevención de parpadeo inicial (`index.html` + `src/App.jsx`):** Ejecución síncrona en `<head>` antes del montaje de React evaluando `localStorage` y `prefers-color-scheme: dark`.
- **Normalización de capitalización (`Navbar.jsx`):** Renombrado explícito en el índice de Git (`git mv`) para asegurar la coincidencia exacta entre el nombre de archivo y su importación en entornos Linux/CI.