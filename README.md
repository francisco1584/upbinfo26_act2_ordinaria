# upbinfo26_act2_ordinaria · Galería de arte generativo (Angular)

SPA en Angular 22 para la Actividad 2 de Desarrollo de Aplicaciones en Red (UniPro).
Autor: Francisco Martín Moreno.

## Qué hace
- 3 componentes standalone: `Gallery` (principal), `GalleryItem` (cada imagen) y `Lightbox` (visor ampliado).
- Las 12 imágenes salen de un array en `gallery.ts`, no del HTML.
- Filtro por categoría, visor con animación, navegación con ← → y Esc, contador y carga diferida.
- Rejilla CSS Grid responsive (`auto-fill` + `minmax`), una columna en móvil.

## Comandos
```bash
npm ci                                   # instala dependencias exactas
npx ng serve                             # http://localhost:4200
npx ng test --watch=false                # 3 pruebas unitarias (Vitest)
npx ng build --base-href /upbinfo26_act2_ordinaria/
npx ng deploy --base-href=/upbinfo26_act2_ordinaria/   # publica en la rama gh-pages
```

## Despliegue en GitHub Pages
Usa `deploy.ps1` (Windows) o `deploy.sh` (Linux/macOS) (usuario francisco1584, repositorio upbinfo26_act2_ordinaria).
URL final: https://francisco1584.github.io/upbinfo26_act2_ordinaria/

## Imágenes
Elaboración propia: generadas por código (Python + cairo), sin derechos de terceros.
