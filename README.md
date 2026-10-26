# Mateo Ormeño — Portfolio

Portafolio personal construido con [Astro](https://astro.build). Sitio 100 % estático: sin backend, sin CMS y sin JavaScript en el navegador.

## 1. Instalar y ejecutar en local

Requisitos: [Node.js](https://nodejs.org) 22.22 o superior (incluye npm). Versión de Astro: 7.

```bash
npm install
npm run dev
```

Abre <http://localhost:4321>. Los cambios se ven al guardar.

## 2. Dónde se edita cada cosa

| Quiero cambiar…                                   | Archivo                         |
| ------------------------------------------------- | ------------------------------- |
| Textos del Hero, About y Contact                  | `src/site.ts`                   |
| Enlaces de Email, LinkedIn y GitHub               | `src/site.ts` → `contact.links` |
| Colores, tipografía, tamaños y espaciados         | `src/styles/global.css` (bloque *Design tokens* al inicio) |
| Fuentes descargadas (familias y pesos)            | `astro.config.mjs` → `fonts`    |
| Navbar, footer y metadatos SEO                    | `src/layouts/Base.astro`        |
| Estructura de la Home                             | `src/pages/index.astro`         |
| Plantilla de los case studies y CTA final         | `src/pages/work/[slug].astro`   |
| Campos permitidos en cada case study              | `src/content.config.ts`         |

**Enlaces de contacto:** mientras un enlace esté vacío (`''`), no aparece en la web publicada y en local se marca como *Not configured*. Ejemplos: `'mailto:tu@correo.com'`, `'https://www.linkedin.com/in/tu-perfil/'`.

**Colores:** la paleta es Carbon, Paper, Stone y Copper. `--stone-dark` es una variante más oscura de Stone usada para texto pequeño sobre fondo claro (Stone puro no tiene contraste suficiente ahí).

## 3. Crear un nuevo case study

1. Crea un archivo nuevo en `src/content/projects/`, por ejemplo `boost-crm.md` (o copia `tv360-organic-growth.md` como referencia).
   El nombre del archivo define la URL: `/work/boost-crm/`. Usa minúsculas y guiones.
2. Crea una carpeta con el mismo nombre para sus imágenes: `src/content/projects/boost-crm/`.
3. Pega y edita este encabezado (frontmatter):

```yaml
---
title: Título del caso
description: Una o dos frases sobre el problema y el objetivo.
category: Marketing Analytics        # aparece sobre el título
tags: [SQL, Customer Segmentation]   # opcional
cover: ./boost-crm/cover.png
coverAlt: Descripción de la imagen de portada
showCoverOnPage: false               # opcional: oculta la portada dentro del case study (sigue en la tarjeta)
highlights:                          # opcional: 3–4 cifras clave bajo la descripción
  - value: 4.15M
    label: Qué mide la cifra y su periodo
order: 1                             # menor número = aparece primero
draft: true                          # true = borrador, false = publicado
repository: https://github.com/...   # opcional
materials: https://...               # opcional (informe, dashboard, PDF…)
---
```

4. Escribe el contenido en Markdown. Cada título `##` se numera solo (`01 /`, `02 /`…); puedes usar los títulos que necesites. Estructura base sugerida:

```markdown
## Overview
## Approach
## Key Findings
## Impact & Takeaways
```

Guía editorial: 400–600 palabras, 2–3 visualizaciones reales, nada de cifras o resultados inventados.

**CTA final:** se adapta solo. Si hay `repository` enlaza a GitHub; si solo hay `materials`, enlaza a ellos; si no hay ninguno, invita a contactar o volver a Selected Work.

No hay que tocar la Home ni ningún componente: la tarjeta aparece automáticamente en Selected Work.

## 4. Añadir imágenes

- Guarda las imágenes en la carpeta del caso (`src/content/projects/<caso>/`). Formatos: `.png`, `.jpg`, `.webp`, `.svg`.
- Portada: campo `cover` (se muestra en proporción 16:9, idealmente 1600×900 px o mayor).
- Dentro del texto: `![Descripción de la imagen](./<caso>/grafico.png)`
- Pie de figura opcional: una línea en *cursiva* justo debajo de la imagen.
- Astro optimiza y redimensiona las imágenes automáticamente al hacer el build.

## 5. Ver un borrador

Con `draft: true`, el caso **solo** se ve con `npm run dev` (marcado como *Draft* en su tarjeta). No aparece en el build de producción ni genera página pública.

> ⚠️ **Importante:** excluir un borrador del sitio no lo oculta del repositorio. Si el repositorio de GitHub es público, cualquiera puede leer los archivos Markdown y las imágenes, incluidos los borradores. No guardes datos confidenciales de empresas ni estrategias sin autorización en archivos versionados. Si necesitas trabajar en algo sensible, mantenlo fuera del proyecto hasta que esté aprobado para publicarse.
>
> Además, las imágenes de un borrador pueden copiarse igualmente a `dist/` (sin enlace visible, pero accesibles si alguien conoce la URL). Otra razón para no guardar material confidencial en el proyecto.

## 6. Publicar un caso terminado

1. Cambia `draft: true` → `draft: false`.
2. Ejecuta `npm run build` para comprobar que no hay errores.
3. Haz commit y push (ver sección 8). Si la web ya está publicada, vuelve a lanzar el despliegue.

## 7. Build de producción

```bash
npm run build     # genera el sitio en dist/
npm run preview   # sirve dist/ en local para revisarlo
```

## 8. Respaldo en GitHub y publicación

El workflow de despliegue está en `.github/workflows/deploy.yml` y solo se ejecuta manualmente.

Repositorio: `github.com/mateoormenocab/portfolio` → la web quedará en **https://mateoormenocab.github.io/portfolio/** (ya configurado en `astro.config.mjs` con `site` y `base`).

El repositorio es privado y sirve de respaldo: hacer push **no publica nada**. Guardar cambios en GitHub:

```bash
git add .
git commit -m "Describe el cambio"
git push
```

Para publicar la web cuando lo decidas:

1. Con una cuenta gratuita, GitHub Pages exige que el repositorio sea **público**: **Settings → General → Danger Zone → Change visibility**. Antes, revisa que no haya nada confidencial en el repositorio.
2. **Settings → Pages → Source: GitHub Actions**.
3. Pestaña **Actions → Deploy to GitHub Pages → Run workflow**.
4. Opcional: para que cada push a `main` publique automáticamente, descomenta el bloque `push` en `.github/workflows/deploy.yml`.

Antes del primer despliegue, publica al menos un caso.

## 9. Recuperar la versión estable

La V1 está marcada con la etiqueta `v1-baseline`. Ninguno de estos comandos borra historial.

```bash
git status                                   # ver qué has cambiado
git restore .                                # descartar cambios no guardados (sin commit)
git diff v1-baseline                         # comparar el estado actual con la V1
git restore --source v1-baseline -- src/styles/global.css   # recuperar un archivo concreto de la V1
git switch -c rescate v1-baseline            # abrir la V1 completa en una rama nueva para revisarla
```

`git restore .` descarta para siempre los cambios sin commit: úsalo solo si estás seguro. Para volver de la rama `rescate` a tu trabajo: `git switch main`.

## Proyectos previstos (ideas, no publicados)

1. Organic Growth Strategy — Bitel / TV360
2. Customer Satisfaction & CRM — Boost / Eternal Touch
3. Quantitative Research, Backtesting & Automation
4. Commercial / Business Analytics — future projects

Ninguno existe todavía como caso. Para los proyectos con empresas, confirma qué datos puedes publicar antes de crear el archivo.
