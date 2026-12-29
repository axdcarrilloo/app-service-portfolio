# Despliegue en GitHub Pages — app-services-portfolio

Planificación del despliegue continuo del portafolio en GitHub Pages
mediante GitHub Actions.

---

## Contexto

| Item | Valor |
|------|-------|
| Repositorio | `https://github.com/axdcarrilloo/app-service-portfolio` |
| URL de producción | `https://axdcarrilloo.github.io/app-service-portfolio/` |
| Rama de producción | `master` |
| Rama de desarrollo | `develop` |
| Tipo de build | SSG — `outputMode: static` (6 páginas pre-renderizadas) |
| Package manager | pnpm v12 |

---

## Consideraciones críticas

### 1. `baseHref` para GitHub Pages

GitHub Pages sirve proyectos en una sub-ruta:
```
https://axdcarrilloo.github.io/app-service-portfolio/
                               ^^^^^^^^^^^^^^^^^^^^
                               sub-ruta del repositorio
```

Angular necesita conocer esta sub-ruta en build-time para que el `<base href>`,
el Router y los assets apunten a la URL correcta. Sin esto, la app carga en
`/app-service-portfolio/` pero los recursos se buscan en `/` → pantalla en blanco.

**Solución:** pasar `--base-href /app-service-portfolio/` al comando de build.
No se hardcodea en `angular.json` para mantener el build local como `/`.

### 2. Rutas SSG y `404.html`

GitHub Pages sirve `404.html` cuando una ruta no existe como archivo.
Con `outputMode: static`, Angular genera:
```
/index.html          → ruta /
/services/index.html → ruta /services
/experience/index.html → ruta /experience
...
```

GitHub Pages sirve `directorio/index.html` por defecto ✅ — las 6 rutas
funcionarán sin configuración adicional.

### 3. Estrategia de ramas

```
develop  → trabajo diario, PRs, features
   ↓
  PR (revisión)
   ↓
master   → rama de producción, trigger del workflow
   ↓
GitHub Actions → build + deploy → GitHub Pages
```

---

## Desglose de Tareas

---

### Task A1 — Activar GitHub Pages en el repositorio

**Objetivo:** Habilitar GitHub Pages con fuente "GitHub Actions" en el repositorio remoto.

**Pasos manuales en GitHub:**
1. Ir a `https://github.com/axdcarrilloo/app-service-portfolio`
2. `Settings` → `Pages` (menú lateral izquierdo)
3. En **Source** seleccionar: `GitHub Actions`
4. Guardar — no seleccionar rama ni carpeta (Actions manejará el upload)

**Verificación:**
- La sección Pages muestra: `Your site will be deployed from a GitHub Actions workflow`
- La URL aparece como: `https://axdcarrilloo.github.io/app-service-portfolio/`

**Demo:** La configuración de Pages está activa y esperando el primer workflow.

---

### Task A2 — Crear el workflow de GitHub Actions

**Objetivo:** Crear `.github/workflows/deploy.yml` que compile y despliegue
automáticamente en cada push a `main`.

**Implementación:**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [master]
  workflow_dispatch:   # Permite disparar manualmente desde GitHub UI

permissions:
  contents: read
  pages: write        # Permiso para escribir en GitHub Pages
  id-token: write     # Permiso OIDC para autenticación segura

concurrency:
  group: "pages"
  cancel-in-progress: false   # No cancela deploy en curso

jobs:
  # ── Job 1: Build ───────────────────────────────────────────────
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout código
        uses: actions/checkout@v4

      - name: Instalar pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 12

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - name: Instalar dependencias
        run: pnpm install --frozen-lockfile

      - name: Build de producción (SSG con baseHref para GitHub Pages)
        run: pnpm run build -- --base-href /app-service-portfolio/

      - name: Upload del artifact a GitHub Pages
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist/app-services-portfolio/browser

  # ── Job 2: Deploy ──────────────────────────────────────────────
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build          # Espera a que build termine con éxito
    steps:
      - name: Deploy a GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**Verificación:**
- El archivo existe en `.github/workflows/deploy.yml`
- La sintaxis YAML es válida

**Demo:** El workflow aparece en la pestaña `Actions` del repositorio en GitHub.

---

### Task A3 — Verificar build con baseHref localmente

**Objetivo:** Confirmar que el build con la sub-ruta de GitHub Pages genera HTML correcto
antes de hacer el primer deploy real.

**Implementación:**
```bash
# Build local simulando GitHub Pages
pnpm run build -- --base-href /app-service-portfolio/

# Verificar que el baseHref quedó en el HTML generado
# PowerShell:
Select-String -Path "dist\app-services-portfolio\browser\index.html" -Pattern "base href"
# Debe mostrar: <base href="/app-service-portfolio/">
```

**Verificar también:**
- Las 6 páginas se generaron: `index.html`, `services/`, `experience/`, `stack/`, `ai-lab/`, `contact/`
- Los assets apuntan a `/app-service-portfolio/icons/...` (no a `/icons/...`)

**Demo:** `dist/app-services-portfolio/browser/index.html` contiene
`<base href="/app-service-portfolio/">` y los 6 `index.html` de rutas existen.

---

### Task A4 — Crear PR de develop → main y disparar el primer deploy

**Objetivo:** Mergear `develop` a `main` para activar el workflow de despliegue
por primera vez.

**⚠️ Los PRs los crea el desarrollador manualmente desde GitHub. Kiro nunca genera PRs.**

**Pasos manuales en GitHub:**
1. Ir a `https://github.com/axdcarrilloo/app-service-portfolio`
2. `Pull requests` → `New pull request`
3. Base: `master` ← Compare: `develop`
4. Revisar los cambios y mergear
5. Ir a `Actions` → ver el workflow corriendo
6. Esperar a que los dos jobs (`build` y `deploy`) terminen en verde ✅

**Verificación:**
- El workflow completa sin errores (ambos jobs en verde)
- GitHub muestra la URL del despliegue en el job `deploy`

**Demo:** El workflow termina con:
```
✅ build    — 1m 30s
✅ deploy   — 0m 15s
```
Y la URL `https://axdcarrilloo.github.io/app-service-portfolio/` está activa.

---

### Task A5 — Verificar el despliegue en producción

**Objetivo:** Confirmar que el portafolio funciona correctamente en la URL de GitHub Pages.

**Checklist de verificación:**
```
[ ] La URL base carga: https://axdcarrilloo.github.io/app-service-portfolio/
[ ] El Hero bento dashboard se ve correctamente
[ ] La foto de perfil carga
[ ] El favicon (logo AxDC) aparece en la pestaña del navegador
[ ] Navegación a /services funciona
[ ] Navegación a /experience funciona
[ ] Navegación a /stack funciona
[ ] Navegación a /ai-lab funciona
[ ] Navegación a /contact funciona
[ ] Los lazy chunks cargan al navegar (no hay 404 en Network)
[ ] El toggle ES/EN funciona
[ ] El formulario de contacto se muestra
[ ] Responsive: se ve bien en móvil (DevTools 375px)
[ ] Responsive: se ve bien en tablet (DevTools 768px)
```

**Demo:** Todos los items del checklist marcados ✅ en la URL de producción.

---

### Task A6 — Protección de rama main (recomendado)

**Objetivo:** Configurar reglas en `main` para que solo pase código que haya pasado
por PR y no se pueda hacer push directo.

**Pasos en GitHub:**
1. `Settings` → `Branches` → `Add rule`
2. Branch name pattern: `master`
3. Activar:
   - ✅ `Require a pull request before merging`
   - ✅ `Require status checks to pass before merging`
   - ✅ `Do not allow bypassing the above settings`

**Demo:** Intentar hacer `git push origin master` directamente devuelve un error
de protección de rama.

---

## Flujo de trabajo post-despliegue

Una vez configurado todo, el flujo diario es:

```
1. Trabajar en rama develop (o feature branches)
2. git add . && git commit -m "feat: descripción"
3. git push origin develop
4. Crear PR en GitHub: develop → master
5. Revisar, aprobar y mergear el PR
6. GitHub Actions despliega automáticamente
7. Verificar en https://axdcarrilloo.github.io/app-service-portfolio/
```

---

## Archivos involucrados

| Archivo | Cambio |
|---------|--------|
| `.github/workflows/deploy.yml` | Nuevo — workflow de CI/CD |
| `angular.json` | Sin cambios — el `--base-href` se pasa en el workflow |
| `README.md` | Actualizar sección de despliegue con la URL real |

---

## Estado de las tareas

| Task | Descripción | Estado |
|------|-------------|--------|
| A1 | Activar GitHub Pages en Settings | ✅ Completa |
| A2 | Crear workflow `.github/workflows/deploy.yml` | ✅ Completa |
| A3 | Verificar build con baseHref localmente | ✅ Completa |
| A4 | PR develop → master + primer deploy | ⏳ Pendiente |
| A5 | Verificar despliegue en producción | ⏳ Pendiente |
| A6 | Protección de rama master | ⏳ Pendiente |
