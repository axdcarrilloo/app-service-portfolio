# Referencia de Comandos

Todos los comandos disponibles para desarrollo, build y despliegue del portafolio.

---

## Comandos pnpm

| Comando | Script | Descripción |
|---------|--------|-------------|
| `pnpm install` | — | Instalar dependencias del proyecto |
| `pnpm start` | `ng serve` | Servidor de desarrollo en `http://localhost:4200` |
| `pnpm run build` | `ng build` | Build SSG de producción (6 páginas pre-renderizadas) |
| `pnpm run watch` | `ng build --watch --configuration development` | Build en modo watch |
| `pnpm run lint` | `eslint src/` | Linting de TypeScript y HTML templates |
| `pnpm run lint:fix` | `eslint src/ --fix` | Auto-corregir problemas de linting |
| `pnpm test` | `ng test` | Tests unitarios con Vitest |

---

## Desarrollo

### Servidor de desarrollo

```bash
pnpm start
# → http://localhost:4200
# → Hot reload activado
# → Lazy loading activo (chunks cargados al navegar)
```

### Build de producción

```bash
pnpm run build
# → Genera dist/app-services-portfolio/browser/
# → 6 páginas HTML pre-renderizadas (SSG)
# → 6 chunks JS lazy (uno por página)
# → Hashes en nombres de archivo para cache-busting
```

Output esperado:
```
Lazy chunk files   | Names           | Raw size
chunk-*.js         | contact-page    | ~46 kB
chunk-*.js         | home            | ~22 kB
chunk-*.js         | experience-page | ~15 kB
chunk-*.js         | stack-page      | ~9 kB
chunk-*.js         | services-page   | ~9 kB
chunk-*.js         | ai-lab-page     | ~9 kB

Prerendered 6 static routes.
```

### Preview del build localmente

```bash
# Opción recomendada: serve
npx serve dist/app-services-portfolio/browser

# Alternativa: http-server
npx http-server dist/app-services-portfolio/browser -p 8080
```

---

## Linting

### Ejecutar análisis de código

```bash
pnpm run lint
# → Analiza src/**/*.ts y src/**/*.html
# → Muestra errores (bloquean CI) y warnings (informativos)
# → Sin salida = código limpio ✅
```

### Auto-corregir problemas

```bash
pnpm run lint:fix
# → Corrige automáticamente:
#   · Comillas simples vs dobles
#   · Punto y coma faltante
#   · Imports no usados
#   · Orden de propiedades
# → Problemas complejos requieren corrección manual
```

### Via Angular CLI (equivalente)

```bash
ng lint
# → Usa el target configurado en angular.json
# → @angular-eslint/builder:lint sobre src/**/*.ts y src/**/*.html
```

### Estado del código

```
✖ 2 problems (0 errors, 2 warnings)
```
El proyecto arrancó con solo 2 warnings en `console.log` — ningún error de Angular ni TypeScript.

### Configuración

| Archivo | Propósito |
|---------|-----------|
| `eslint.config.mjs` | Flat config ESLint v10 con todas las reglas |
| `.prettierrc` | Formateo (singleQuote, trailingComma, endOfLine lf) |
| `.vscode/settings.json` | Auto-fix ESLint on save + Prettier como formatter |
| `pnpm-workspace.yaml` | pnpm v12: builds aprobados para paquetes nativos |

### Reglas configuradas

**TypeScript (`.ts`):**
```
@angular-eslint/component-selector     → error  (prefix app, kebab-case)
@angular-eslint/directive-selector     → error  (prefix app, camelCase)
@angular-eslint/no-output-native       → error
@angular-eslint/use-lifecycle-interface → warn
@typescript-eslint/no-explicit-any     → warn
@typescript-eslint/no-unused-vars      → warn
no-console                             → warn (solo warn/error permitidos)
```

**HTML Templates (`.html`):**
```
@angular-eslint/template/alt-text                    → error
@angular-eslint/template/valid-aria                  → error
@angular-eslint/template/label-has-associated-control → warn
@angular-eslint/template/click-events-have-key-events → warn
@angular-eslint/template/interactive-supports-focus   → warn
@angular-eslint/template/no-negated-async             → warn
@angular-eslint/template/use-track-by-function        → warn
```

---

## Angular CLI

> Usar `pnpm dlx @angular/cli@21` si no tienes Angular CLI v21 instalado globalmente.

### Generar componentes

```bash
# Componente de contenido (sección)
ng g c features/home/sections/nombre-seccion

# Page wrapper (lazy route)
ng g c features/nombre-pagina/nombre-pagina-page --flat

# Componente de layout
ng g c core/layout/nombre-componente

# Servicio
ng g s core/services/nombre-servicio
```

### Actualizar Angular (dentro del mismo LTS v21)

```bash
ng update @angular/core @angular/cli
```

### Analizar bundle

```bash
ng build --stats-json
# → Abrir dist/.../stats.json en https://bundlephobia.com o https://esbuild.github.io/analyze/
```

---

## Git

```bash
git status
git add src/
git commit -m "feat: add nueva-seccion component"
git push origin main
```

### Convención de commits

| Prefijo | Uso |
|---------|-----|
| `feat:` | Nueva funcionalidad o página |
| `fix:` | Corrección de bug |
| `style:` | Cambios de estilos/SCSS (sin lógica) |
| `refactor:` | Refactorización sin cambio de comportamiento |
| `docs:` | Cambios en documentación |
| `chore:` | Dependencias, configuración, tareas de mantenimiento |

---

## Despliegue

### GitHub Pages — Manual

```bash
pnpm run build
npx gh-pages -d dist/app-services-portfolio/browser
```

### GitHub Pages — Automático (GitHub Actions)

Ver workflow completo en [`README.md`](../../README.md#despliegue--github-pages).

### Vercel

```bash
pnpm add -g vercel
vercel --prod
# Output directory: dist/app-services-portfolio/browser
```

---

## Verificación del output SSG

Tras `pnpm run build`, verificar que cada ruta tiene su HTML pre-renderizado:

```bash
# PowerShell: verificar que el index.html tiene contenido pre-renderizado
Select-String -Path "dist\app-services-portfolio\browser\index.html" -Pattern "ng-server-context"
# Debe mostrar: ng-server-context="ssg"

# Verificar que existen los 6 directorios de rutas:
Get-ChildItem "dist\app-services-portfolio\browser" -Directory
# Debe mostrar: services, experience, stack, ai-lab, contact
```

### Estructura del output esperada

```
dist/app-services-portfolio/browser/
├── index.html              # / → Home (hero dashboard)
├── services/
│   └── index.html          # /services
├── experience/
│   └── index.html          # /experience
├── stack/
│   └── index.html          # /stack
├── ai-lab/
│   └── index.html          # /ai-lab
├── contact/
│   └── index.html          # /contact
├── icons/
│   └── logo-portafolio.png # Logo / favicon
├── main-*.js               # Bundle inicial (router + app shell)
├── chunk-*.js              # Chunks lazy (uno por página)
└── styles-*.css            # Estilos globales
```
