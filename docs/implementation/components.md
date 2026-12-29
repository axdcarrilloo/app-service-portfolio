# Guía de Componentes, Rutas y BEM

Convenciones y guía de implementación para todos los componentes del portafolio.

---

## Arquitectura de Carpetas

```
src/app/
│
├── pages/                     ← Páginas independientes (una por ruta)
│   ├── home/                  → /          (bento grid dashboard)
│   │   ├── home.component.ts
│   │   ├── home.component.html
│   │   └── home.component.scss
│   ├── services/              → /services
│   ├── experience/            → /experience
│   ├── stack/                 → /stack
│   ├── ai-lab/                → /ai-lab
│   └── contact/               → /contact
│
├── components/                ← Solo componentes reutilizables
│   ├── header/                # Usado en app.ts (todas las páginas)
│   │   ├── header.component.ts
│   │   ├── header.component.html
│   │   └── header.component.scss
│   └── footer/                # Usado en app.ts (todas las páginas)
│       ├── footer.component.ts
│       ├── footer.component.html
│       └── footer.component.scss
│
└── services/
    ├── language.service.ts    # Toggle ES/EN con Angular Signals
    └── logger.service.ts      # Logging centralizado (sin warnings ESLint)
```

**Regla clave**: `pages/` contiene el código completo de cada página (.ts + .html + .scss). No existen wrappers intermedios ni componentes duplicados.

---

## Rutas (Lazy Loading)

Configuradas en `app.routes.ts`. Cada ruta carga directamente el componente de su página:

```typescript
{ path: '',           loadComponent: () => import('./pages/home/home.component').then(m => m.Home) },
{ path: 'services',   loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesPage) },
{ path: 'experience', loadComponent: () => import('./pages/experience/experience.component').then(m => m.ExperiencePage) },
{ path: 'stack',      loadComponent: () => import('./pages/stack/stack.component').then(m => m.StackPage) },
{ path: 'ai-lab',     loadComponent: () => import('./pages/ai-lab/ai-lab.component').then(m => m.AiLabPage) },
{ path: 'contact',    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactPage) },
```

---

## Crear una Nueva Página

### 1. Crear la carpeta con sus 3 archivos en `pages/`

```typescript
// src/app/pages/nueva-pagina/nueva-pagina.component.ts
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-nueva-pagina',
  templateUrl: './nueva-pagina.component.html',
  styleUrl: './nueva-pagina.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuevaPagina {
  protected readonly lang = inject(LanguageService);
}
```

### 2. Registrar la ruta en `app.routes.ts`

```typescript
{
  path: 'nueva-pagina',
  loadComponent: () =>
    import('./pages/nueva-pagina/nueva-pagina.component')
      .then(m => m.NuevaPagina),
  title: 'Nueva Página | Alex Carrillo',
},
```

### 3. Registrar en `app.routes.server.ts` para SSG

```typescript
{ path: 'nueva-pagina', renderMode: RenderMode.Prerender },
```

### 4. Agregar al menú en `header.component.ts`

```typescript
{ labelEs: 'Nueva',  labelEn: 'New',  path: '/nueva-pagina', exact: false },
```

> **NO** crear componentes en `components/` para páginas. El código vive en `pages/`.

---

## Convenciones del componente

```typescript
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-mi-pagina',
  templateUrl: './mi-pagina.component.html',
  styleUrl: './mi-pagina.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,  // Siempre OnPush
})
export class MiPagina {
  protected readonly lang = inject(LanguageService);  // Para soporte bilingüe

  // Usar signal() para estado local
  // Usar inject() en lugar de constructor injection
  // NO declarar standalone: true (es el default en Angular v20+)
}
```

### Soporte bilingüe (ES/EN)

```html
<!-- En el template: -->
{{ lang.isEn() ? 'Title in English' : 'Título en español' }}

[attr.aria-label]="lang.isEn() ? 'English label' : 'Etiqueta en español'"
```

---

## LoggerService

Para logging en componentes y servicios, usar `LoggerService` en lugar de `console.*`:

```typescript
import { LoggerService } from '../../services/logger.service';

export class MiComponente {
  private readonly logger = inject(LoggerService);

  doSomething(): void {
    this.logger.log('Acción ejecutada');       // solo en desarrollo
    this.logger.debug('Detalle técnico');      // solo en desarrollo
    this.logger.warn('Algo a revisar');        // siempre visible
    this.logger.error('Error inesperado');     // siempre visible
  }
}
```

---

## Metodología BEM

```
.bloque
.bloque__elemento
.bloque--modificador
.bloque__elemento--modificador
```

### Ejemplos reales del proyecto

```scss
// Home — bento dashboard
.hero__card { ... }
.hero__card--main { ... }
.hero__btn { ... }
.hero__btn--accent { ... }

// Services
.services__card { ... }
.services__card--purple { ... }

// Contact
.contact__card { ... }
.contact__card--highlight { ... }
```

---

## SCSS del componente

```scss
@use 'variables' as *;   // Disponible sin ruta relativa via stylePreprocessorOptions
@use 'mixins' as *;

.mi-pagina {
  @include section-base;    // padding-block estándar por breakpoint

  &__container {
    @include container;     // max-width: 1240px centrado
  }

  // Responsive:
  @include respond-to('tablet')    { ... }   // ≤ 768px
  @include respond-to('mobile')   { ... }   // ≤ 480px
  @include respond-from('desktop') { ... }  // ≥ 1024px
}
```

---

## Convenciones TypeScript

| Regla | Correcto | Incorrecto |
|-------|---------|-----------|
| Estado local | `signal()`, `computed()` | variables mutables |
| Inyección | `inject(Service)` | constructor injection |
| Change detection | `OnPush` siempre | `Default` |
| Clases condicionales | `[class.my-class]="cond"` | `[ngClass]` |
| Estilos inline | `[style.width.%]="val"` | `[ngStyle]` |
| Control flow | `@if`, `@for`, `@switch` | `*ngIf`, `*ngFor` |
| Logging | `inject(LoggerService)` | `console.log(...)` |

---

## Variables SCSS disponibles

```scss
@use 'variables' as *;

.mi-componente {
  color:      var(--color-primary);       // #4f9cf9
  background: var(--color-bg-card);       // #0c1120
  border:     1px solid var(--color-border);

  font-size:  $text-lg;      // 1.125rem
  padding:    $space-6;      // 24px

  @include container;         // max-width: 1240px
  @include flex-center;
  @include flex-column;
  @include grid-auto(300px, 24px);
  @include section-base;
}
```

---

## Responsividad

| Breakpoint | Variable | Dispositivos |
|-----------|---------|-------------|
| Mobile | `$bp-mobile: 480px` | Smartphones portait |
| Tablet | `$bp-tablet: 768px` | Tablets portait |
| Laptop | `$bp-desktop: 1024px` | Portátiles |
| Desktop | default (`> 1024px`) | Escritorios |

**Convención: diseñar desde Desktop hacia abajo:**

```scss
.mi-componente {
  // Desktop (default): más complejo
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  @include respond-to('desktop') {
    grid-template-columns: repeat(2, 1fr);
  }

  @include respond-to('tablet') {
    grid-template-columns: 1fr 1fr;
  }

  @include respond-to('mobile') {
    grid-template-columns: 1fr;
  }
}
```
