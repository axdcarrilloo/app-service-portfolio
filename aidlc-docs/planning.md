# Planning - app-services-portfolio

> Documento de planificación del ciclo de vida de desarrollo asistido por IA (AIDLC).
> Registra las decisiones, cambios y estado actual del proyecto.

---

## Descripción del Proyecto

Portafolio personal de **Alex Dair Carrillo Ortiz** — Senior Fullstack & AI Engineer.
Desarrollado con Angular v21 (LTS), SCSS + BEM, routing multipágina con Lazy Loading y SSG.

---

## Requisitos Recopilados

| Categoría | Decisión |
|-----------|----------|
| Framework | Angular v21 (LTS) |
| Package Manager | pnpm |
| Estilos | SCSS + metodología BEM |
| Rendering | SSG — outputMode: static |
| Routing | Multipágina con Lazy Loading |
| Despliegue | GitHub Pages |
| Bilingüe | Toggle ES / EN |
| Favicon | Logo propio (AxDC monogram) |

### Páginas del portafolio

| Ruta | Descripción |
|------|-------------|
| `/` | Home — Hero bento grid dashboard |
| `/services` | Servicios profesionales (6 cards) |
| `/experience` | Experiencia laboral (timeline, 7 posiciones) |
| `/stack` | Tech Stack (grid filtrable, 30+ tecnologías) |
| `/ai-lab` | AI Lab — Kiro, Claude Code, Amazon Q, GitHub Copilot |
| `/contact` | Contacto — Formulario reactivo + redes sociales |

### Documentación del proyecto

- `aidlc-docs/planning.md` — Este archivo
- `docs/setup/project-creation.md` — Creación técnica del proyecto
- `docs/implementation/components.md` — Guía de componentes, rutas y BEM
- `docs/implementation/commands.md` — Referencia de comandos
- `README.md` — Punto de entrada

---

## Decisiones de Arquitectura

### Angular v21 (LTS)
- LTS activo (lanzada 2025-11-19, soporte hasta 2027-06)
- Solo fixes críticos y parches de seguridad → máxima estabilidad
- Standalone components por defecto (sin `NgModules`, sin `standalone: true`)

### SSG + Lazy Loading
Combinación óptima para un portafolio estático:
- `outputMode: static` → HTML pre-renderizado por ruta (SSG) → SEO excelente
- `loadComponent` → chunks JS lazy por página → bundle inicial mínimo (294 kB)
- 6 páginas × HTML pre-renderizado + 6 chunks lazy

### Diseño — Dark Navy Dashboard
- Paleta: `#06080f` fondo / `#4f9cf9` primario / `#8b5cf6` AI / `#f97316` CTA
- Home como bento grid dashboard (7 cards compactas en una pantalla)
- Tipografías: Inter (UI) + JetBrains Mono (código)
- BEM estricto para todos los estilos de componentes

### LanguageService — Bilingüe ES/EN
```typescript
@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly current = signal<Lang>('es');
  readonly isEn = computed(() => this.current() === 'en');
}
```
Cada componente inyecta el servicio y usa `lang.isEn()` en templates.

### Navegación multipágina
- `RouterLink` con paths absolutos
- `RouterLinkActive` para estado activo del menú (sin IntersectionObserver)
- `scrollPositionRestoration: 'top'` al navegar
- `withViewTransitions()` para animaciones de transición

### Logo / Favicon
- Archivo: `public/icons/logo-portafolio.png` (2048×2048)
- Monograma AxDC — "FULLSTACK & AI ENGINEER"
- 3 referencias en `index.html`: 32px icon, 192px icon, 180px apple-touch-icon

---

## Stack Tecnológico

| Tecnología | Versión | Rol |
|------------|---------|-----|
| Angular | v21.2 (LTS) | Framework principal |
| @angular/ssr | v21.2 | SSG / Prerendering |
| TypeScript | ~5.9 | Lenguaje |
| SCSS | — | Preprocesador + BEM |
| Inter | — | Tipografía UI |
| JetBrains Mono | — | Tipografía monoespaciada |
| pnpm | 12.x | Package manager |
| Angular CLI | v21.2 | Tooling |

---

## Historial de Cambios

### Fase 1 — Inicialización y configuración base
- Creación del proyecto con `pnpm dlx @angular/cli@21 new ... --ssr --style=scss`
- Configuración `outputMode: static` en `angular.json`
- `stylePreprocessorOptions` para imports SCSS sin rutas relativas
- Corrección de `tsconfig.app.json` (tipos, include, files)
- Arquitectura SCSS global: `_variables`, `_mixins`, `_reset`, `_typography`
- Documentación técnica inicial: `README.md`, `docs/setup/`, `docs/implementation/`

### Fase 2 — SPA de scroll único (diseño inicial)
- Paleta original: purple-dominant (`#6c63ff`)
- Secciones como componentes de scroll: Hero, About, Skills, Projects, Experience, Contact
- Navegación por fragmentos (`#hero`, `#about`, etc.)
- `IntersectionObserver` para estado activo del menú

### Fase 3 — Rediseño con datos reales del CV
- Paleta nueva: dark navy + electric blue (`#4f9cf9`)
- Datos reales de Alex Dair Carrillo Ortiz (CV)
- Hero → bento grid dashboard (7 cards compactas)
- Nuevas secciones: `Services`, `TechStack`, `AiLab`
- Eliminadas: `About` (reemplazada por Hero bento), `Skills` (→ TechStack)
- `LanguageService` para toggle ES/EN
- Tipografías: Inter + JetBrains Mono (Google Fonts)

### Fase 4 — Multipágina con Lazy Loading
- Migración de SPA de scroll a 6 páginas independientes con rutas propias
- `loadComponent` lazy loading para cada página
- `app.routes.server.ts` actualizado con 6 rutas `RenderMode.Prerender`
- `RouterLinkActive` reemplaza `IntersectionObserver` para estado del menú
- Eliminado `anchorScrolling`, agregado `scrollPositionRestoration: 'top'`
- Resultado: 6 HTML pre-renderizados + bundle inicial reducido a 294 kB

### Fase 5 — Favicon y documentación
- Reemplazo de `favicon.ico` por `icons/logo-portafolio.png` (monograma AxDC)
- Actualización completa de toda la documentación del proyecto

---

## Desglose de Tareas (historial)

### Task 0 ✅ — aidlc-docs/planning.md
Creación de la documentación de planificación antes de tocar código.

### Task 1 ✅ — Proyecto Angular v21
`ng new` + migración `aidlc-docs/` al interior del proyecto.

### Task 2 ✅ — SSG + SCSS global
`outputMode: static` + arquitectura `_variables`, `_mixins`, `_reset`, `_typography`.

### Task 3 ✅ — Documentación técnica
`README.md`, `docs/setup/`, `docs/implementation/`.

### Task 4 ✅ — Layout Header + Footer
Navegación con `RouterLinkActive` + toggle ES/EN + menú móvil responsive.

### Task 5 ✅ — Hero bento dashboard
7 cards: perfil + AI card + servicios preview + tech stack interactive + experiencia stats + proyectos + contacto.

### Task 6 ✅ — Services (página)
6 tarjetas de servicios profesionales con tags de tecnologías.

### Task 7 ✅ — TechStack (página)
Grid filtrable por categoría (Backend, Frontend, Cloud, DB, AI) con barras de nivel.

### Task 8 ✅ — Experience (página)
Timeline alternado izquierda/derecha con 7 posiciones reales del CV (2018–presente).

### Task 9 ✅ — Projects (en hero + página futura)
6 proyectos reales del CV con tags y links a GitHub/Demo.

### Task 10 ✅ — AiLab (página)
Kiro, Claude Code, Amazon Q, GitHub Copilot + callout del portfolio IA-asistido.

### Task 11 ✅ — Contact (página)
Formulario reactivo con validación + 5 redes/medios de contacto reales.

### Task 12 ✅ — Routing multipágina con Lazy Loading
6 rutas independientes, 6 chunks lazy, `RouterLinkActive`, SSG x6 páginas.

### Task 13 ✅ — Favicon
`icons/logo-portafolio.png` reemplaza `favicon.ico` en 3 formatos.

### Task 14 ✅ — Documentación (primera actualización completa)
Actualización de README, project-creation, components, commands y planning con todas las fases anteriores.

### Task 15 ✅ — Foto de perfil
Integración de `icons/Alex-Dair-Perfil-HV.png` (436×431) en el hero bento dashboard:
- Avatar circular con borde de gradiente primary (técnica `padding-box / border-box`)
- `loading="eager"` + `fetchpriority="high"` como elemento LCP
- `object-fit: cover` + `object-position: center top` para encuadre correcto
- Indicador de disponibilidad (punto verde) reposicionado con z-index

### Task 16 ✅ — Responsividad completa
Implementación de diseño adaptable a 4 tipos de pantalla en todos los componentes:

**Breakpoints:**
- `≤ 480px` Mobile — 1 columna, botones full-width, perfil centrado
- `≤ 768px` Tablet — 2 columnas, hero main+AI ancho completo
- `769–1024px` Laptop — 2 columnas asimétricas (default)
- `> 1024px` Desktop — 3 columnas completas

**Archivos actualizados:**
- `_mixins.scss` — container con padding responsivo (24px→20px→16px)
- `hero.scss` — bento grid con 4 layouts explícitos por breakpoint
- `services.scss` — grid 3→2→1 columnas
- `tech-stack.scss` — filtros compactos en mobile, grid 3→2→1
- `experience.scss` — card-header apilado en mobile, período en nueva línea
- `projects.scss` — grid 3→2→1, card-links wrapeables
- `ai-lab.scss` — grid 2→1, callout apilado en mobile
- `contact.scss` — grid 2→1 en laptop/tablet, submit full-width en mobile
- `app.scss` — padding-top responsivo (72→64→60px)

### Task 17 ✅ — Documentación (segunda actualización completa)
Actualización de README, project-creation, components y planning con las tareas 15 y 16.

### Task 18 ✅ — Linting (ESLint + @angular-eslint + Prettier)
Configuración de análisis estático de código:

**Paquetes instalados:**
- `eslint@10.17.0` — linter base con flat config
- `typescript-eslint@8.77.0` — reglas TypeScript
- `@angular-eslint@22.9.0` — plugin TS + plugin template + parser + schematics
- `eslint-config-prettier@10.2.0` — compatibilidad con Prettier

**Archivos creados/actualizados:**
- `eslint.config.mjs` — flat config ESM: reglas Angular, TypeScript, accesibilidad, Prettier
- `angular.json` — target `lint` con `@angular-eslint/builder:lint`
- `package.json` — scripts `lint`, `lint:fix`, `lint:html`
- `pnpm-workspace.yaml` — builds aprobados para pnpm v12 (reemplaza `package.json["pnpm"]`)
- `.vscode/settings.json` — auto-fix ESLint on save + Prettier formatter
- `.prettierrc` — alineado con ESLint (trailingComma, arrowParens, endOfLine lf)
- `.gitignore` — archivos temporales de setup excluidos

**Resultado inicial:** `0 errores, 2 warnings` (console.log en contact.ts y server.ts)

**Decisiones clave:**
- Se omite `processInlineTemplates` processor porque todos los componentes usan `templateUrl`
- `eslint-config-prettier` va siempre al final de la config para no pisar las reglas de formato
- pnpm v12 ya no lee `package.json["pnpm"]` → configuración migrada a `pnpm-workspace.yaml`

### Task 19 ✅ — Documentación (tercera actualización completa)
Actualización de README, commands, project-creation y planning con la tarea 18 (linting).

### Task 20 ✅ — Refactorización de arquitectura de carpetas
Se migró de `core/` + `features/` a la arquitectura limpia `pages/` + `components/` + `services/`:
- `pages/` — 6 páginas con 3 archivos cada una (.ts, .html, .scss). Sin wrappers intermedios.
- `components/` — solo `header/` y `footer/` (reutilizados en todas las páginas)
- `services/` — `language.service.ts` + `logger.service.ts`
- Eliminados: `core/`, `features/`, wrappers intermedios y componentes duplicados

### Task 21 ✅ — LoggerService y corrección de warnings ESLint
- Creado `services/logger.service.ts`: centraliza logging con `isDevMode()` para dev/prod
- `server.ts`: `console.log` → `console.warn` (permitido por regla `no-console`)
- Estado final del linting: **0 errores, 0 warnings** ✅

### Task 22 ✅ — Corrección header overlapping content
- Bug: `app.ts` con template inline no tenía `styleUrl: './app.scss'`
- Efecto: `.app-main { padding-top: 72px }` no se aplicaba → header encima del contenido
- Fix: agregar `styleUrl: './app.scss'` al decorador `@Component` de `app.ts`

### Task 23 ✅ — Documentación (cuarta actualización completa)
Actualización de README, components, project-creation y planning con las tareas 20-22.
