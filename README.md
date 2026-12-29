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

- **Node.js** v20 o superior
- **pnpm** v8 o superior: `npm install -g pnpm`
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

## Estructura de Carpetas

```
app-services-portfolio/
├── aidlc-docs/
│   └── planning.md                    # Planificación IA-asistida (histórico)
├── docs/
│   ├── setup/
│   │   └── project-creation.md        # Proceso de creación y decisiones
│   └── implementation/
│       ├── components.md              # Guía de componentes, rutas y BEM
│       └── commands.md                # Referencia completa de comandos
├── public/
│   └── icons/
│       ├── logo-portafolio.png        # Logo / favicon (2048×2048, monograma AxDC)
│       └── Alex-Dair-Perfil-HV.png    # Foto de perfil del desarrollador (436×431)
├── src/
│   ├── app/
│   │   ├── app.ts                     # Componente raíz (Header + router-outlet + Footer)
│   │   ├── app.routes.ts              # Rutas con lazy loading
│   │   ├── app.routes.server.ts       # Configuración SSG por ruta
│   │   ├── app.config.ts              # Configuración del cliente
│   │   ├── app.config.server.ts       # Configuración SSG del servidor
│   │   ├── core/
│   │   │   ├── layout/
│   │   │   │   ├── header/            # Navegación + toggle ES/EN + RouterLinkActive
│   │   │   │   └── footer/            # Pie de página
│   │   │   └── services/
│   │   │       └── language.service.ts # Toggle ES/EN (signal<Lang>)
│   │   └── features/
│   │       ├── home/                  # Ruta /  → Hero bento dashboard
│   │       │   └── sections/hero/
│   │       ├── services/              # Ruta /services  (lazy)
│   │       ├── experience/            # Ruta /experience (lazy)
│   │       ├── stack/                 # Ruta /stack      (lazy)
│   │       ├── ai-lab/                # Ruta /ai-lab     (lazy)
│   │       └── contact/               # Ruta /contact    (lazy)
│   └── styles/
│       ├── _variables.scss            # Paleta dark navy + variables SCSS
│       ├── _mixins.scss               # Responsive, flexbox, grid helpers
│       ├── _reset.scss                # Reset CSS3 moderno
│       ├── _typography.scss           # Escala tipográfica + clases de sección
│       └── _page.scss                 # Estilos base para páginas independientes
├── .prettierrc                            # Formateo: singleQuote, trailingComma, endOfLine lf
├── eslint.config.mjs                      # ESLint flat config (TS + HTML + Angular + Prettier)
├── pnpm-workspace.yaml                    # pnpm v12: builds aprobados para paquetes nativos
└── angular.json                           # outputMode: static, budgets, preprocessor, lint target
```

---

## Páginas del Portafolio

| Ruta | Página | Descripción | Lazy |
|------|--------|-------------|------|
| `/` | Home | Hero bento dashboard: perfil, servicios, stack, experiencia, proyectos, contacto | ✅ |
| `/services` | Servicios | 6 tarjetas de servicios profesionales | ✅ |
| `/experience` | Experiencia | Timeline de 7 posiciones laborales (2018–presente) | ✅ |
| `/stack` | Tech Stack | Grid filtrable de tecnologías con niveles | ✅ |
| `/ai-lab` | AI Lab | Herramientas IA: Kiro, Claude Code, Amazon Q, GitHub Copilot | ✅ |
| `/contact` | Contacto | Formulario reactivo + datos y redes sociales | ✅ |

---

## Diseño

- **Paleta**: dark navy (`#06080f`) con azul eléctrico (`#4f9cf9`) como primario y púrpura (`#8b5cf6`) para elementos de IA
- **Hero**: bento grid dashboard compacto con 7 cards
- **Foto de perfil**: `public/icons/Alex-Dair-Perfil-HV.png` — circular con borde de gradiente, `loading="eager"` como LCP
- **Tipografía**: Inter (UI) + JetBrains Mono (código/monoespaciado)
- **Bilingüe**: toggle ES / EN mediante `LanguageService` (signal reactivo)
- **Logo / favicon**: `public/icons/logo-portafolio.png` (monograma AxDC, 2048×2048)

---

## Linting

Configurado con **ESLint v10** (flat config) + **@angular-eslint v22** + **typescript-eslint v8**.

```bash
pnpm run lint       # Analizar src/ — TypeScript (.ts) y templates HTML (.html)
pnpm run lint:fix   # Auto-corregir problemas corregibles
ng lint             # Equivalente vía Angular CLI (target en angular.json)
```

**Reglas activas:**

| Categoría | Ejemplos de reglas |
|-----------|-------------------|
| Angular TS | `component-selector`, `directive-selector`, `use-lifecycle-interface` |
| TypeScript | `no-explicit-any` (warn), `no-unused-vars` (warn) |
| Accesibilidad | `alt-text` (error), `valid-aria` (error), `click-events-have-key-events` (warn) |
| Templates | `no-negated-async` (warn), `use-track-by-function` (warn) |
| Prettier | deshabilita reglas de formato (defer a Prettier) |

Configuración: [`eslint.config.mjs`](eslint.config.mjs)

---

Diseño adaptado a 4 tipos de pantalla usando breakpoints SCSS con `max-width`:

| Dispositivo | Breakpoint | Comportamiento clave |
|-------------|-----------|----------------------|
| **Desktop** | `> 1024px` | Hero bento 3 columnas, grids de 3 columnas |
| **Laptop** | `769px – 1024px` | Hero bento 2 columnas asimétricas (1.5fr + 1fr) |
| **Tablet** | `≤ 768px` | Hero main+AI ancho completo, grids 2 columnas |
| **Mobile** | `≤ 480px` | Todo 1 columna, botones full-width, perfil centrado |

---

## Despliegue — GitHub Pages

### Manual
```bash
pnpm run build
npx gh-pages -d dist/app-services-portfolio/browser
```

### Automático con GitHub Actions

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 12
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install
      - run: pnpm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: dist/app-services-portfolio/browser
```

---

## Documentación

| Archivo | Contenido |
|---------|-----------|
| [`aidlc-docs/planning.md`](aidlc-docs/planning.md) | Planificación IA-asistida completa del proyecto |
| [`docs/setup/project-creation.md`](docs/setup/project-creation.md) | Proceso de creación, herramientas y decisiones arquitectónicas |
| [`docs/implementation/components.md`](docs/implementation/components.md) | Guía de componentes, rutas, BEM y convenciones TypeScript |
| [`docs/implementation/commands.md`](docs/implementation/commands.md) | Referencia de todos los comandos disponibles |
