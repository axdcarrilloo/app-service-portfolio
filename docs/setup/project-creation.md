# Creación del Proyecto

Documentación del proceso completo de creación de `app-services-portfolio`, incluyendo todas las decisiones de arquitectura y cambios realizados desde el inicio.

---

## Entorno de Desarrollo

| Herramienta | Versión |
|-------------|---------|
| Node.js | v26.14.0 |
| pnpm | v12.26.0 |
| Angular CLI | v21.2.34 (via `pnpm dlx @angular/cli@21`) |
| Angular | v21.2.0 |
| TypeScript | ~5.9.2 |
| Sistema Operativo | Windows |

> **Nota:** Se usó `pnpm dlx @angular/cli@21` para evitar modificar la instalación global de Angular CLI (el sistema tenía v22 instalada globalmente).

---

## 1. Creación del proyecto

```bash
# Desde c:\desarrollos\app-portafolio\
pnpm dlx @angular/cli@21 new app-services-portfolio \
  --ssr \
  --style=scss \
  --package-manager=pnpm \
  --skip-git
```

Flags utilizados:
- `--ssr`: Habilita `@angular/ssr` para SSG
- `--style=scss`: SCSS como preprocesador CSS
- `--package-manager=pnpm`: gestor de paquetes
- `--skip-git`: repositorio git ya existía en el workspace raíz

---

## 2. Configuración SSG estático (`outputMode: static`)

En `angular.json`, se cambió `outputMode` de `"server"` a `"static"` y se eliminó la entrada `ssr.entry`:

```json
{
  "build": {
    "options": {
      "outputMode": "static"
    }
  }
}
```

Esto genera HTML pre-renderizado sin servidor Node.js en producción — compatible con cualquier CDN o hosting estático.

---

## 3. Configuración de rutas del servidor SSG

`src/app/app.routes.server.ts` define qué rutas se pre-renderizan en build-time:

```typescript
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '',           renderMode: RenderMode.Prerender },
  { path: 'services',   renderMode: RenderMode.Prerender },
  { path: 'experience', renderMode: RenderMode.Prerender },
  { path: 'stack',      renderMode: RenderMode.Prerender },
  { path: 'ai-lab',     renderMode: RenderMode.Prerender },
  { path: 'contact',    renderMode: RenderMode.Prerender },
  { path: '**',         renderMode: RenderMode.Prerender },
];
```

El build genera `Prerendered 6 static routes.` — una página HTML por ruta.

---

## 4. StylePreprocessorOptions

Permite importar partials SCSS sin rutas relativas en cualquier componente:

```json
"stylePreprocessorOptions": {
  "includePaths": ["src/styles"]
}
```

Uso en componentes:
```scss
@use 'variables' as *;  // en lugar de '../../../styles/_variables'
@use 'mixins' as *;
```

---

## 5. Corrección de tsconfig.app.json

La generación inicial incluía configuración incompatible con Angular v21 y `module: "preserve"`. Se corrigió:

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": [
    "src/main.ts",
    "src/main.server.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ]
}
```

Cambios respecto a lo generado:
- `"types": ["node"]` → `[]` (node types solo para tests, no para código browser)
- `"include": ["src/**/*.ts"]` → `["src/**/*.d.ts"]` (esbuild descubre archivos por imports)
- Agregado `"files"` con los entry points explícitos

---

## 6. Ampliación de budgets de estilos

Los estilos del componente `hero` (bento grid dashboard) superan el límite por defecto de 8kB. Se ajustó en `angular.json`:

```json
"budgets": [
  {
    "type": "initial",
    "maximumWarning": "600kB",
    "maximumError": "1.5MB"
  },
  {
    "type": "anyComponentStyle",
    "maximumWarning": "8kB",
    "maximumError": "16kB"
  }
]
```

---

## 7. Routing multipágina con Lazy Loading

Se migró de una SPA de scroll único a páginas independientes con carga diferida:

```typescript
// src/app/app.routes.ts
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    title: 'Alex Carrillo — Senior Fullstack & AI Engineer',
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services-page').then(m => m.ServicesPage),
    title: 'Servicios | Alex Carrillo',
  },
  // ... (experience, stack, ai-lab, contact)
];
```

Cada página es un componente standalone con su propio chunk JS generado por esbuild.

Resultados del build:
| Chunk | Página | Tamaño |
|-------|--------|--------|
| `chunk-H6QSPGTU.js` | home | 21.95 kB |
| `chunk-VBIBKN4G.js` | contact-page | 46.17 kB |
| `chunk-2QJX7VFK.js` | experience-page | 14.73 kB |
| `chunk-VHOQ3XZT.js` | stack-page | 9.41 kB |
| `chunk-DM3Q654F.js` | services-page | 8.94 kB |
| `chunk-VUWPFZ2O.js` | ai-lab-page | 8.58 kB |

Bundle inicial: **294 kB** (reducido desde 396 kB con la SPA única).

---

## 8. Favicon / Logo

Se reemplazó el `favicon.ico` por defecto con el logo del portafolio:

**Archivo:** `public/icons/logo-portafolio.png` (2048×2048 px, monograma AxDC)

**Configuración en `src/index.html`:**
```html
<link rel="icon" type="image/png" sizes="32x32"  href="icons/logo-portafolio.png">
<link rel="icon" type="image/png" sizes="192x192" href="icons/logo-portafolio.png">
<link rel="apple-touch-icon"      sizes="180x180" href="icons/logo-portafolio.png">
```

---

## 9. Foto de perfil

Se integró la foto real del desarrollador en el componente Hero del bento dashboard.

**Archivo:** `public/icons/Alex-Dair-Perfil-HV.png` (436×431 px)

**Implementación en `hero.html`:**
```html
<img
  src="icons/Alex-Dair-Perfil-HV.png"
  alt="Alex Dair Carrillo Ortiz — Senior Fullstack & AI Engineer"
  width="436"
  height="431"
  class="hero__avatar-photo"
  loading="eager"
  fetchpriority="high"
/>
```

Atributos clave:
- `loading="eager"` — el avatar es el elemento LCP (Largest Contentful Paint), no debe diferirse
- `fetchpriority="high"` — indica al browser que esta imagen es prioritaria
- `width/height` explícitos — evita el Cumulative Layout Shift (CLS)

**Estilo del avatar (`hero.scss`):**
```scss
&__avatar-img {
  width: 86px;
  height: 86px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid transparent;
  background:
    linear-gradient(var(--color-bg-card), var(--color-bg-card)) padding-box,
    var(--gradient-primary) border-box;  // Borde de gradiente
}

&__avatar-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;  // Encuadre centrado en la cara
}
```

---

## 10. Responsividad

Se implementó soporte responsivo completo para 4 tipos de pantalla en todos los componentes.

### Breakpoints utilizados

| Nombre | Valor | Dispositivos |
|--------|-------|-------------|
| `$bp-mobile` | `480px` | Smartphones portait |
| `$bp-tablet` | `768px` | Tablets portait, smartphones landscape |
| `$bp-desktop` | `1024px` | Tablets landscape, laptops pequeños |
| `$bp-wide` | `1280px` | Desktops estándar |

Uso en SCSS:
```scss
@include respond-to('mobile')  { /* ≤ 480px */ }
@include respond-to('tablet')  { /* ≤ 768px */ }
@include respond-to('desktop') { /* ≤ 1024px */ }
@include respond-from('desktop') { /* > 1024px */ }
```

### Container responsive

El mixin `container` ajusta el `padding-inline` según pantalla:
```scss
@mixin container {
  max-width: 1240px;
  margin-inline: auto;
  padding-inline: 24px;         // Desktop / Laptop

  @include respond-to('tablet') { padding-inline: 20px; }  // Tablet
  @include respond-to('mobile') { padding-inline: 16px; }  // Mobile
}
```

### Hero bento grid por breakpoint

| Breakpoint | Columnas | Comportamiento |
|-----------|---------|---------------|
| `> 1024px` (Desktop) | 3 col (1.5fr + 0.9fr + 0.9fr) | 7 cards en 3 filas |
| `769–1024px` (Laptop) | 2 col (1.5fr + 1fr) | main+AI, services+stack, exp, projects+contact |
| `≤ 768px` (Tablet) | 2 col iguales (1fr + 1fr) | main y AI ancho completo; services+stack lado a lado |
| `≤ 480px` (Mobile) | 1 col | Todo apilado verticalmente |

### Grids de secciones

| Sección | Desktop | Laptop | Tablet | Mobile |
|---------|---------|--------|--------|--------|
| Services | 3 col | 2–3 col | 2 col | 1 col |
| Tech Stack | 3+ col | 3 col | 2 col | 1 col |
| Projects | 3 col | 2–3 col | 2 col | 1 col |
| AI Lab | 2 col | 2 col | 2 col | 1 col |
| Contact | 2 col (1.4fr + 1fr) | 1 col | 1 col | 1 col |

### app-main padding-top

Compensa el header fijo en cada breakpoint:
```scss
.app-main {
  padding-top: 72px;                            // Desktop / Laptop

  @media (max-width: 768px) { padding-top: 64px; }  // Tablet
  @media (max-width: 480px) { padding-top: 60px; }  // Mobile
}
```

---

## 11. Linting — ESLint + @angular-eslint + Prettier

Se configuró análisis estático de código con ESLint v10 (flat config) para TypeScript y templates HTML.

### Paquetes instalados

```bash
pnpm add -D eslint typescript-eslint \
  @angular-eslint/eslint-plugin \
  @angular-eslint/eslint-plugin-template \
  @angular-eslint/template-parser \
  @angular-eslint/schematics \
  eslint-config-prettier
```

| Paquete | Versión | Rol |
|---------|---------|-----|
| `eslint` | 10.17.0 | Linter base (flat config) |
| `typescript-eslint` | 8.77.0 | Reglas y parser TypeScript |
| `@angular-eslint/eslint-plugin` | 22.9.0 | Reglas Angular para `.ts` |
| `@angular-eslint/eslint-plugin-template` | 22.9.0 | Reglas Angular para `.html` |
| `@angular-eslint/template-parser` | 22.9.0 | Parser de templates |
| `@angular-eslint/schematics` | 22.9.0 | Builder `ng lint` |
| `eslint-config-prettier` | 10.2.0 | Desactiva reglas de formato |

### Configuración — `eslint.config.mjs`

Flat config ESLint v10 en formato ESM. Tres bloques principales:

```javascript
export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '.angular/**'] },

  // TypeScript
  {
    files: ['**/*.ts'],
    extends: [...tseslint.configs.recommended, ...tseslint.configs.stylistic],
    plugins: { '@angular-eslint': angularPlugin },
    rules: { /* reglas Angular + TS */ },
  },

  // HTML templates
  {
    files: ['**/*.html'],
    plugins: { '@angular-eslint/template': templatePlugin },
    languageOptions: { parser: templateParser },
    rules: { /* reglas accesibilidad + templates */ },
  },

  prettier, // siempre al final
);
```

> **Nota sobre `processInlineTemplates`:** El processor para templates inline se omitió porque todos los componentes del proyecto usan `templateUrl` (archivos `.html` externos), no templates inline en el decorador.

### Target en `angular.json`

```json
"lint": {
  "builder": "@angular-eslint/builder:lint",
  "options": {
    "lintFilePatterns": ["src/**/*.ts", "src/**/*.html"]
  }
}
```

### Scripts en `package.json`

```json
"lint":      "eslint src/",
"lint:fix":  "eslint src/ --fix",
"lint:html": "eslint src/ --ext .html"
```

### Configuración pnpm v12 — `pnpm-workspace.yaml`

pnpm v12 requiere aprobación explícita de build scripts para paquetes nativos. Configurado en `pnpm-workspace.yaml` (ya no en `package.json["pnpm"]`):

```yaml
onlyBuiltDependencies:
  - "@parcel/watcher"
  - esbuild
  - lmdb
  - msgpackr-extract
```

### VS Code — `.vscode/settings.json`

```json
{
  "eslint.useFlatConfig": true,
  "eslint.validate": ["typescript", "html"],
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true
}
```

### Resultado inicial del linting

```
✖ 0 problems (0 errors, 0 warnings)
```

Estado final: **0 errores, 0 warnings** tras crear `LoggerService` y corregir `server.ts`.

---

## Decisiones de Arquitectura

### Angular v21 (LTS)
Versión en LTS activo (lanzada 2025-11-19, soporte hasta 2027-06). Recibe solo fixes críticos y parches de seguridad. Standalone components por defecto (no necesita `standalone: true` explícito).

### SSG con Lazy Loading
Combinación de `outputMode: static` (HTML por ruta) + `loadComponent` (chunks JS por página):
- SEO: cada ruta tiene su propio HTML pre-renderizado
- Performance: el JS de cada página solo se descarga cuando se navega a ella
- Hosting: archivos estáticos, sin servidor Node.js

### Diseño: dark navy + bento grid
- Paleta: fondo `#06080f`, primario `#4f9cf9` (azul eléctrico), secundario `#8b5cf6` (púrpura para IA)
- Home: hero como bento grid dashboard con 7 cards compactas
- Tipografías: Inter (UI) + JetBrains Mono (código), cargadas desde Google Fonts

### SCSS + BEM
- Metodología BEM estricta: `.bloque`, `.bloque__elemento`, `.bloque--modificador`
- Arquitectura SCSS global: `_variables`, `_mixins`, `_reset`, `_typography`, `_page`
- Importación sin rutas relativas via `stylePreprocessorOptions`

### LanguageService — Toggle ES/EN
Servicio reactivo con Angular Signals para soporte bilingüe:

```typescript
@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly current = signal<Lang>('es');
  readonly isEn = computed(() => this.current() === 'en');
  toggle(): void { this.current.update(l => l === 'es' ? 'en' : 'es'); }
}
```

Cada componente inyecta el servicio y usa `lang.isEn()` en el template para mostrar el texto correcto.

### Arquitectura de carpetas — pages/components/services
La estructura final de `src/app/` responde a una separación clara de responsabilidades:
- `pages/` — cada ruta tiene su propio directorio con sus 3 archivos (.ts, .html, .scss). Sin wrappers intermedios.
- `components/` — exclusivamente componentes reutilizados en múltiples páginas (header, footer).
- `services/` — lógica injectable: `LanguageService` (toggle ES/EN) y `LoggerService` (logging centralizado sin violar la regla `no-console`).

### LoggerService — logging sin advertencias de ESLint
La regla `no-console` de ESLint evita el uso directo de `console.*` en componentes. `LoggerService` centraliza el logging con `/* eslint-disable no-console */` a nivel de archivo — el único punto autorizado para interactuar con la consola. Los métodos `log()` y `debug()` solo ejecutan en modo desarrollo (`isDevMode()`).

### Corrección header overlapping content
`app.ts` usaba template inline sin `styleUrl: './app.scss'`. Los estilos de `.app-main { padding-top: 72px }` no se aplicaban, haciendo que el header fijo cubriera el contenido. Solución: agregar `styleUrl: './app.scss'` al decorador `@Component`.

### Foto de perfil — LCP optimizado
La imagen de perfil es el LCP de la página home. Se usó `<img>` nativo con `loading="eager"` y `fetchpriority="high"` para garantizar que el browser la descargue con la máxima prioridad. Dimensiones explícitas (`width/height`) para evitar CLS.

### Responsividad — Mobile-first with breakpoints
Diseño responsivo implementado con mixins SCSS `respond-to` / `respond-from` sobre 4 breakpoints. El `container` mixin ajusta el padding horizontal en cada nivel. El hero bento grid tiene layouts específicos para cada breakpoint usando CSS Grid `grid-template-columns` y posicionamiento explícito de cards.

### Linting — ESLint v10 flat config
- `eslint.config.mjs` (ESM) como formato moderno para ESLint v9+
- `@angular-eslint@22` compatible con Angular v21 (sigue el versionado de Angular)
- `typescript-eslint@8` para reglas type-aware en TypeScript
- `eslint-config-prettier` al final de la config para delegar el formato a Prettier
- El `processInlineTemplates` processor se omite (todos los componentes usan `templateUrl`)
- `pnpm-workspace.yaml` para aprobar builds de paquetes nativos en pnpm v12
