# app-services-portfolio

Portafolio personal de **Alex Dair Carrillo Ortiz** — Senior Fullstack & AI Engineer.
Desarrollado con **Angular v21 (LTS)**, SCSS + metodología **BEM**, routing multipágina con **Lazy Loading** y generación estática (**SSG**) para despliegue en GitHub Pages.

---

## Stack Tecnológico

| Tecnología | Versión | Rol |
|------------|---------|-----|
| Angular | v21.2 (LTS) | Framework principal |
| @angular/ssr | v21.2 | SSG / Prerendering |
| TypeScript | ~5.9 | Lenguaje |
| SCSS + BEM | — | Estilos por componente |
| ESLint | 10.x | Linting TypeScript + HTML |
| @angular-eslint | 22.x | Reglas Angular + accesibilidad |
| Prettier | 3.x | Formateo de código |
| Inter / JetBrains Mono | — | Tipografías (Google Fonts) |
| pnpm | 12.x | Package manager |
| Angular CLI | v21.2 | Tooling |

---

## Requisitos Previos

- **Node.js** v22 o superior
- **pnpm** v12: `npm install -g pnpm`
- **Angular CLI v21**: `pnpm dlx @angular/cli@21` (sin instalar globalmente)

---

## Comandos Esenciales

```bash
# Instalar dependencias
pnpm install

# Servidor de desarrollo (http://localhost:4200)
pnpm start

# Build de producción (SSG — 6 páginas pre-renderizadas)
pnpm run build

# Linting (TypeScript + HTML templates)
pnpm run lint

# Auto-corregir problemas de linting
pnpm run lint:fix

# Ejecutar tests
pnpm test

# Preview del build estático localmente
npx serve dist/app-services-portfolio/browser
```

Ver todos los comandos disponibles en [`docs/implementation/commands.md`](docs/implementation/commands.md).

---

## Arquitectura de Carpetas

```
src/app/
│
├── pages/                     ← Páginas independientes (.ts + .html + .scss)
│   ├── home/                  → /          (bento grid dashboard)
│   ├── services/              → /services
│   ├── experience/            → /experience
│   ├── stack/                 → /stack
│   ├── ai-lab/                → /ai-lab
│   └── contact/               → /contact
│
├── components/                ← Solo componentes reutilizables
│   ├── header/                # Navegación + toggle ES/EN + RouterLinkActive
│   └── footer/                # Pie de página con copyright
│
└── services/                  ← Servicios de lógica de negocio
    ├── language.service.ts    # Toggle ES/EN con Angular Signals
    └── logger.service.ts      # Logging centralizado (sin warnings ESLint)
```

**Regla de arquitectura:**
- `pages/` — cada carpeta es una ruta con sus 3 archivos completos (`.ts`, `.html`, `.scss`). Sin wrappers ni duplicación.
- `components/` — solo componentes usados en múltiples páginas (header, footer).
- `services/` — lógica reutilizable injectable.

---

## Páginas del Portafolio

| Ruta | Página | Descripción | Lazy |
|------|--------|-------------|------|
| `/` | Home | Bento grid dashboard: perfil, IA, servicios, stack, experiencia, proyectos, contacto | ✅ |
| `/services` | Servicios | 6 tarjetas de servicios profesionales | ✅ |
| `/experience` | Experiencia | Timeline de 7 posiciones laborales (2018–presente) | ✅ |
| `/stack` | Tech Stack | Grid filtrable de tecnologías con niveles | ✅ |
| `/ai-lab` | AI Lab | Kiro, Claude Code, Amazon Q, GitHub Copilot | ✅ |
| `/contact` | Contacto | 5 canales de contacto con cards interactivas | ✅ |

---

## Diseño

- **Paleta**: dark navy (`#06080f`) con azul eléctrico (`#4f9cf9`) y púrpura (`#8b5cf6`) para IA
- **Home**: bento grid dashboard compacto con 7 cards
- **Foto de perfil**: `public/icons/Alex-Dair-Perfil-HV.png` — circular con borde de gradiente, `loading="eager"` como LCP
- **Tipografía**: Inter (UI) + JetBrains Mono (código/monoespaciado)
- **Bilingüe**: toggle ES / EN mediante `LanguageService` (Angular Signals)
- **Logo / favicon**: `public/icons/logo-portafolio.png` (monograma AxDC, 2048×2048)

---

## Responsividad

| Dispositivo | Breakpoint | Comportamiento clave |
|-------------|-----------|----------------------|
| **Desktop** | `> 1024px` | Bento 3 columnas, grids de 3 columnas |
| **Laptop** | `769px – 1024px` | Bento 2 columnas asimétricas (1.5fr + 1fr) |
| **Tablet** | `≤ 768px` | Hero main+AI ancho completo, grids 2 columnas |
| **Mobile** | `≤ 480px` | Todo 1 columna, botones full-width, perfil centrado |

---

## Linting

Configurado con **ESLint v10** (flat config) + **@angular-eslint v22** + **typescript-eslint v8**.

```bash
pnpm run lint       # Analizar src/ — TypeScript (.ts) y templates HTML (.html)
pnpm run lint:fix   # Auto-corregir problemas corregibles
ng lint             # Equivalente vía Angular CLI
```

**Estado:** `0 errores, 0 warnings` ✅

Configuración: [`eslint.config.mjs`](eslint.config.mjs)

---

## Linting

**`LoggerService`** — `src/app/services/logger.service.ts`

Servicio centralizado para logging. Único archivo del proyecto autorizado a usar `console.*`:

```typescript
// En cualquier componente o servicio
private readonly logger = inject(LoggerService);

this.logger.log('Mensaje');   // solo en desarrollo
this.logger.debug('Debug');   // solo en desarrollo
this.logger.warn('Alerta');   // siempre visible
this.logger.error('Error');   // siempre visible
```

---

## Despliegue — GitHub Pages

### Repositorio
`https://github.com/axdcarrilloo/app-service-portfolio`

### Ramas
- `develop` — rama de desarrollo activa
- `master` — rama de producción (trigger del CI/CD)

### Manual
```bash
pnpm run build
npx gh-pages -d dist/app-services-portfolio/browser
```

### Automático con GitHub Actions
Workflow en `.github/workflows/deploy.yml` — se dispara en cada push a `master`.

```yaml
- run: pnpm install --frozen-lockfile --ignore-scripts
- run: pnpm exec ng build --base-href /app-service-portfolio/
```

---

## Documentación

| Archivo | Contenido |
|---------|-----------|
| [`aidlc-docs/planning.md`](aidlc-docs/planning.md) | Planificación IA-asistida completa del proyecto |
| [`aidlc-docs/github-pages-deployment.md`](aidlc-docs/github-pages-deployment.md) | Plan de despliegue en GitHub Pages |
| [`docs/setup/project-creation.md`](docs/setup/project-creation.md) | Proceso de creación, herramientas y decisiones arquitectónicas |
| [`docs/implementation/components.md`](docs/implementation/components.md) | Guía de componentes, rutas, BEM y convenciones TypeScript |
| [`docs/implementation/commands.md`](docs/implementation/commands.md) | Referencia de todos los comandos disponibles |
