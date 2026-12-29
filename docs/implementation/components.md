# Guía de Componentes, Rutas y BEM

Convenciones y guía de implementación para todos los componentes del portafolio.

---

## Arquitectura de Rutas (Lazy Loading)

Cada página es un componente standalone cargado dinámicamente con `loadComponent`:

```
Ruta            Componente Page          Componente de contenido
──────────────────────────────────────────────────────────────────
/               Home                   → Hero (bento dashboard)
/services       ServicesPage           → Services
/experience     ExperiencePage         → Experience
/stack          StackPage              → TechStack
/ai-lab         AiLabPage              → AiLab
/contact        ContactPage            → Contact
```

**Patrón Page component:** cada `*-page.ts` es un wrapper mínimo que importa y renderiza el componente de contenido:

```typescript
// features/services/services-page.ts
@Component({
  selector: 'app-services-page',
  imports: [Services],
  template: `<app-services></app-services>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesPage {}
```

---

## Arquitectura de Carpetas

```
src/app/
├── core/
│   ├── layout/
│   │   ├── header/
│   │   │   ├── header.ts         # Nav + RouterLinkActive + toggle ES/EN
│   │   │   ├── header.html
│   │   │   └── header.scss
│   │   └── footer/
│   │       ├── footer.ts
│   │       ├── footer.html
│   │       └── footer.scss
│   └── services/
│       └── language.service.ts   # Toggle bilingüe (signal<Lang>)
└── features/
    ├── home/                     # Ruta: /
    │   ├── home.ts               # Wrapper que carga Hero
    │   └── sections/
    │       └── hero/             # Bento grid dashboard
    │           ├── hero.ts
    │           ├── hero.html
    │           └── hero.scss
    │   sections/ (contenido reutilizado como páginas):
    │       ├── services/         # Usado por /services
    │       ├── tech-stack/       # Usado por /stack
    │       ├── experience/       # Usado por /experience
    │       ├── ai-lab/           # Usado por /ai-lab
    │       ├── projects/         # Visible en hero (card preview)
    │       └── contact/          # Usado por /contact
    ├── services/
    │   └── services-page.ts      # Lazy page wrapper
    ├── experience/
    │   └── experience-page.ts
    ├── stack/
    │   └── stack-page.ts
    ├── ai-lab/
    │   └── ai-lab-page.ts
    └── contact/
        └── contact-page.ts
```

---

## Crear una Nueva Página

### 1. Crear el componente de contenido (si no existe)

```bash
ng generate component features/home/sections/nueva-seccion
```

### 2. Crear el page wrapper

```typescript
// src/app/features/nueva-seccion/nueva-seccion-page.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NuevaSeccion } from '../home/sections/nueva-seccion/nueva-seccion';

@Component({
  selector: 'app-nueva-seccion-page',
  imports: [NuevaSeccion],
  template: `<app-nueva-seccion></app-nueva-seccion>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NuevaSecccionPage {}
```

### 3. Registrar la ruta en `app.routes.ts`

```typescript
{
  path: 'nueva-seccion',
  loadComponent: () =>
    import('./features/nueva-seccion/nueva-seccion-page')
      .then(m => m.NuevaSeccionPage),
  title: 'Nueva Sección | Alex Carrillo',
},
```

### 4. Registrar en `app.routes.server.ts` para SSG

```typescript
{ path: 'nueva-seccion', renderMode: RenderMode.Prerender },
```

### 5. Agregar al menú en `header.ts`

```typescript
{ labelEs: 'Nueva',  labelEn: 'New',  path: '/nueva-seccion', exact: false },
```

---

## Convenciones del componente de contenido

```typescript
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-nueva-seccion',
  templateUrl: './nueva-seccion.html',
  styleUrl: './nueva-seccion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,  // Siempre OnPush
})
export class NuevaSeccion {
  protected readonly lang = inject(LanguageService); // Para soporte bilingüe

  // Usar signal() para estado local
  // Usar inject() en lugar de constructor injection
  // NO declarar standalone: true (es el default en Angular v20+)
}
```

### Soporte bilingüe (ES/EN)

```typescript
// En el template:
{{ lang.isEn() ? 'Title in English' : 'Título en español' }}

// Para atributos:
[attr.aria-label]="lang.isEn() ? 'English label' : 'Etiqueta en español'"
```

---

## Metodología BEM

BEM (Block Element Modifier) es la convención de nomenclatura para todas las clases CSS del proyecto:

```
.bloque
.bloque__elemento
.bloque--modificador
.bloque__elemento--modificador
```

### Ejemplos reales del proyecto

```scss
// Hero — bento dashboard
.hero { ... }
.hero__card { ... }
.hero__card--main { ... }         // Modificador: card principal
.hero__card--ai { ... }           // Modificador: card de IA
.hero__btn { ... }
.hero__btn--accent { ... }        // Modificador: botón naranja CTA
.hero__tech-pill { ... }
.hero__tech-pill--java { ... }    // Modificador: pill de categoría Java

// Services
.services__card { ... }
.services__card--purple { ... }   // Modificador: color púrpura (IA)

// Tech Stack
.tech-stack__item { ... }
.tech-stack__item--featured { ... }  // Modificador: tecnología destacada
.tech-stack__filter-btn { ... }
.tech-stack__filter-btn--active { ... }

// Contact
.contact__input { ... }
.contact__input--error { ... }    // Modificador: campo con error de validación
```

### Reglas BEM
- Nunca anidar bloques BEM entre sí en el CSS (`.hero .services` ❌)
- Los modificadores siempre acompañan al bloque o elemento base: `class="item item--featured"`
- Los modificadores expresan estado o variante, no estructura

---

## SCSS del componente

```scss
@use 'variables' as *;   // Disponible sin ruta relativa via stylePreprocessorOptions
@use 'mixins' as *;

.nueva-seccion {
  @include section-base;    // padding-block estándar por breakpoint

  &__container {
    @include container;     // max-width: 1240px centrado
  }

  &__heading {
    // Usar clases de _typography.scss:
    // .section-label, .section-heading, .card-heading
  }

  // Responsive con mixin:
  @include respond-to('tablet') {
    // Estilos para ≤ 768px
  }

  // Elementos BEM anidados (con &):
  &__item { ... }
  &__item--active { ... }
}
```

---

## Componentes del Proyecto

### Layout (persistentes en todas las páginas)

| Componente | Selector | Descripción |
|-----------|---------|-------------|
| `Header` | `app-header` | Navegación con `RouterLinkActive`, toggle ES/EN, menú móvil |
| `Footer` | `app-footer` | Pie de página con copyright dinámico |

### Home — Hero bento dashboard (`/`)

| Componente | Selector | Descripción |
|-----------|---------|-------------|
| `Hero` | `app-hero` | 7 cards compactas: perfil, AI, servicios preview, tech pills, exp stats, proyectos, contacto |

### Páginas independientes (Lazy Loaded)

| Ruta | Page Component | Componente de contenido | Descripción |
|------|---------------|------------------------|-------------|
| `/services` | `ServicesPage` | `Services` | 6 tarjetas de servicios profesionales con tags |
| `/experience` | `ExperiencePage` | `Experience` | Timeline alternado de 7 posiciones (2018–presente) |
| `/stack` | `StackPage` | `TechStack` | Grid filtrable de 30+ tecnologías con niveles |
| `/ai-lab` | `AiLabPage` | `AiLab` | 4 herramientas IA + callout del portfolio IA-asistido |
| `/contact` | `ContactPage` | `Contact` | Formulario reactivo + 5 redes/medios de contacto |

---

## Convenciones TypeScript

Seguir las reglas definidas en `AGENTS.md` en la raíz del proyecto:

| Regla | Correcto | Incorrecto |
|-------|---------|-----------|
| Estado local | `signal()`, `computed()` | variables mutables |
| Inyección | `inject(Service)` | constructor injection |
| Inputs/Outputs | `input()`, `output()` | `@Input()`, `@Output()` |
| Change detection | `OnPush` siempre | `Default` |
| Clases condicionales | `[class.my-class]="cond"` | `[ngClass]` |
| Estilos inline | `[style.width.%]="val"` | `[ngStyle]` |
| Control flow | `@if`, `@for`, `@switch` | `*ngIf`, `*ngFor` |

### Ejemplo completo

```typescript
@Component({
  selector: 'app-tech-stack',
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechStack {
  protected readonly lang           = inject(LanguageService);
  protected readonly activeCategory = signal<string>('all');

  protected get filteredTechs(): Tech[] {
    if (this.activeCategory() === 'all') {
      return this.categories.flatMap(c => c.techs);
    }
    return this.categories.find(c => c.id === this.activeCategory())?.techs ?? [];
  }

  protected setCategory(id: string): void {
    this.activeCategory.set(id);
  }
}
```

```html
<!-- Control flow moderno -->
@for (tech of filteredTechs; track tech.name) {
  <div
    class="tech-stack__item"
    [class.tech-stack__item--featured]="tech.featured"
  >
    <span class="tech-stack__item-name">{{ tech.name }}</span>
  </div>
}
```

---

## Variables SCSS disponibles

```scss
@use 'variables' as *;

.mi-componente {
  // Custom properties (en tiempo de ejecución, themeable)
  color:      var(--color-primary);       // #4f9cf9
  background: var(--color-bg-card);       // #0c1120
  border:     1px solid var(--color-border); // rgba(255,255,255,0.07)

  // Variables SCSS (en build-time)
  font-size:  $text-lg;      // 1.125rem
  padding:    $space-6;      // 24px
  gap:        $space-4;      // 16px

  // Responsive
  @include respond-to('tablet')  { ... }   // ≤ 768px
  @include respond-to('mobile')  { ... }   // ≤ 480px
  @include respond-from('desktop') { ... } // ≥ 1024px

  // Layouts
  @include container;         // max-width: 1240px centrado
  @include flex-center;       // display: flex, align/justify: center
  @include flex-between;      // display: flex, justify: space-between
  @include flex-column;       // display: flex, flex-direction: column
  @include grid-auto(300px, 24px); // CSS Grid auto-fill
  @include section-base;      // padding-block con breakpoints
}
```

Ver lista completa en [`src/styles/_variables.scss`](../../src/styles/_variables.scss) y [`src/styles/_mixins.scss`](../../src/styles/_mixins.scss).

---

## Responsividad

### Breakpoints del proyecto

| Nombre | Variable SCSS | Valor | Dispositivos target |
|--------|--------------|-------|---------------------|
| Mobile | `$bp-mobile` | `480px` | Smartphones portait |
| Tablet | `$bp-tablet` | `768px` | Tablets portait, smartphones landscape |
| Laptop | `$bp-desktop` | `1024px` | Portátiles, tablets landscape |
| Desktop | — (default) | `> 1024px` | Escritorios estándar y grandes |

### Uso de los mixins en SCSS

```scss
@use 'variables' as *;
@use 'mixins' as *;

.mi-componente {
  // Estilos por defecto: Desktop (>1024px)
  grid-template-columns: repeat(3, 1fr);

  // Laptop (769px – 1024px)
  @include respond-to('desktop') {
    grid-template-columns: repeat(2, 1fr);
  }

  // Tablet (481px – 768px)
  @include respond-to('tablet') {
    grid-template-columns: repeat(2, 1fr);
    gap: $space-4;
  }

  // Mobile (≤ 480px)
  @include respond-to('mobile') {
    grid-template-columns: 1fr;
    gap: $space-3;
  }
}
```

### Comportamiento responsivo por página

| Sección | Desktop | Laptop | Tablet | Mobile |
|---------|---------|--------|--------|--------|
| **Hero** | 3 col bento | 2 col asimétrico | 2 col: main+AI full, services+stack lado a lado | 1 col apilado |
| **Services** | 3 col | 2–3 col auto | 2 col | 1 col |
| **Tech Stack** | 3+ col | 3 col | 2 col | 1 col |
| **Experience** | Timeline alternado | Timeline alternado | Timeline izq. | 1 col, header apilado |
| **Projects** | 3 col | 2–3 col | 2 col | 1 col |
| **AI Lab** | 2 col | 2 col | 2 col | 1 col, callout apilado |
| **Contact** | Form + Info (2 col) | 1 col | 1 col | 1 col, submit full-width |

### Convención para nuevos componentes

Siempre diseñar desde Desktop hacia abajo y usar `@include respond-to()` para reducir:

```scss
.nuevo-componente {
  // 1. Estilos base = Desktop (más complejo)
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  // 2. Laptop: mismo o reducido
  @include respond-to('desktop') {
    grid-template-columns: repeat(2, 1fr);
  }

  // 3. Tablet: simplificado
  @include respond-to('tablet') {
    grid-template-columns: 1fr 1fr;
    padding: $space-5;
  }

  // 4. Mobile: 1 columna siempre
  @include respond-to('mobile') {
    grid-template-columns: 1fr;
    padding: $space-4;
  }
}
```

### Foto de perfil en hero

La imagen de perfil usa atributos de optimización para el LCP (Largest Contentful Paint):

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

Estilo de la imagen:
```scss
&__avatar-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top; // Encuadra la cara correctamente
  display: block;
}
```
