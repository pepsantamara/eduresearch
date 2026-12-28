# José Sánchez-Santamaría · Web académica

Proyecto estático con Astro 5, JavaScript y CSS, sin framework de interfaz adicional. Preparado para GitHub Pages mediante GitHub Actions. Usa una única fuente de datos curriculares: `src/data/cv.json`. La interfaz tiene selector ES/EN, modo claro/oscuro persistente, filtros y búsqueda (sin servicios de análisis ni cookies).

## 1. Publicar en GitHub Pages en 4 pasos

1. **Crea un repositorio público** en GitHub, por ejemplo `web-academica`, con rama `main`. Descomprime el ZIP y sube **el contenido de la carpeta** `cv-academico/` a la raíz del repositorio. Incluye los archivos ocultos `.github/`, `.gitignore` y `.env.example`. No subas el CVN original, `node_modules/`, `dist/` ni `.env`.
2. **Prueba localmente (opcional pero recomendable)** con Node.js 22: `npm ci`, `npm run validate`, `npm run dev`. Visita la URL que muestra Astro en la terminal. La configuración local usa `base: '/'`. Para simular la ruta del repositorio: `BASE_PATH=/web-academica/ SITE_URL=https://TU_USUARIO.github.io npm run build`.
3. **Activa GitHub Pages** en el repositorio: Settings → Pages → Build and deployment → Source → GitHub Actions. Para recibir consultas, crea previamente un formulario en Formspree (o Web3Forms) y añade una **variable del repositorio** en Settings → Secrets and variables → Actions → Variables: `PUBLIC_FORMSPREE_ENDPOINT` (por ejemplo `https://formspree.io/f/TU_ID`) o `PUBLIC_WEB3FORMS_ACCESS_KEY`. Los identificadores públicos de estos proveedores quedan visibles en el sitio estático: no uses secretos privados. Comprueba los términos, política de protección de datos, verificación del correo y control de spam del servicio antes de habilitarlo. Sin configuración, se prepara un correo mediante `mailto:`, que el visitante deberá enviar.
4. **Despliega** al hacer push a `main` o desde Actions → Deploy academic CV to GitHub Pages → Run workflow. Espera el resultado verde. Abre la URL que GitHub muestre en Pages (normalmente `https://TU_USUARIO.github.io/web-academica/`). El workflow lee la ruta real de Pages con `configure-pages`, construye con el `base` adecuado y publica `dist/`. Comprueba navegación, filtros, modo oscuro y formulario. Si se usa un dominio personalizado, configura ese dominio en Pages antes de volver a desplegar.

No hay que modificar el nombre de usuario ni la ruta en el código para una publicación normal mediante el workflow. No se ha creado ni publicado un repositorio real.

## 2. Árbol

```text
cv-academico/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .env.example
├── .gitignore
├── astro.config.mjs
├── package.json
├── package-lock.json
├── README.md
├── DEPURACION.md
├── public/
│   └── favicon.svg
├── scripts/
│   └── validate.mjs
└── src/
    ├── components/
    │   ├── Header.astro
    │   ├── Hero.astro
    │   ├── Catalog.astro
    │   └── Contact.astro
    ├── data/
    │   └── cv.json
    ├── lib/
    │   └── client.js
    ├── pages/
    │   └── index.astro
    └── styles/
        └── global.css
```

## 3. Actualizar el CV

1. Edita **src/data/cv.json** con un editor que valide JSON. Mantén identificadores únicos.
2. En `publications`, cada referencia tiene `id`, `title`, `authors` (forma visible), `authorNames` (given/family), `year`, `type`, `venue`, `publisher`, `volume`, `pages`, `impact`, `url`, `doi`, `isbn`, `issn`, `status`, `sourceRecords` y opcionalmente `note` y `verificationURL`. Usa `null` para datos desconocidos. Tipos: article, editorial, chapter, book, divulgation, review, thesis, proceedings, other. Estados: cvn (registro no futuro), preprint, forthcoming.
3. En `projects`, las dos categorías son competitive y transfer. `kind: mobility` identifica una ayuda de movilidad, excluida del KPI de proyectos competitivos. Los importes se expresan en euros como número, no como cadena. En `events`, usa `mode: keynote` solo si el CVN acredita expresamente esa modalidad; el resto corresponde a general.
4. Revisa los totales de auditoría en `meta` al incorporar datos de una nueva exportación CVN. Actualiza la fecha de fuente en JSON y en los textos ES/EN de `Hero.astro`, `client.js` y `index.astro` si procede. Los recuentos se calculan desde el conjunto de datos, no se escriben como cifras fijas.
5. Ejecuta `npm run validate` y `npm run build` antes de actualizar la rama main. El validador comprueba estructura, identificadores, URLs sintácticas, reconciliación de registros y patrones básicos de privacidad. **No sustituye una revisión humana** ni valida la indexación bibliométrica.

## 4. Componentes y funcionalidades

- `Hero.astro`: cabecera editorial, líneas de investigación, cargos y enlaces institucionales; indicadores animados a partir de los registros.
- `Catalog.astro`: trayectoria con filtros por categoría, formación y movilidad; buscador de proyectos, pestañas de contratos; publicaciones con filtros combinables, detalle modal y copia de citas; congresos con filtros por país, ciudad y modalidad.
- `Contact.astro`: tarjetas de servicios, rápido acceso a correo, formulario válido con Formspree o Web3Forms y fallback a correo.
- `client.js`: render, filtros, recuento de resultados, citas APA/BibTeX, accesibilidad básica, idioma y tema persistentes. Se conserva el idioma original del título bibliográfico y algunos campos históricos del CVN.
- `global.css`: diseño editorial responsive, compatible con preferencia de movimiento reducido, contrastes y foco visible.
- `deploy.yml`: construcción reproducible, validación y despliegue.

La web no incluye foto personal porque no se facilitó un retrato autorizado para esta finalidad. Las áreas de investigación son el elemento visual principal del hero. No se ha añadido rastreo externo ni fuentes remotas.

## 5. Antes de hacer pública la web

- Confirma el número oficial de sexenios/tramos y su fecha. El CVN repite dos registros idénticos; se publica un registro único, no un número confirmado de sexenios.
- Revisa las agrupaciones provisionales, la coautoría de los registros importados y las citas APA/BibTeX. La falta de apellidos, editores, DOI o páginas en la fuente impide certificar todas las referencias.
- Lee DEPURACION.md y valida la información de financiación y los roles no desglosados.
- Configura el proveedor de formulario solo cuando hayas comprobado su política de privacidad y los requisitos de tu institución.
- La información curricular publicada procede del CVN aportado y de contrastes selectivos con páginas editoriales; no es una auditoría bibliométrica mundial.

## 6. Comprobaciones realizadas en esta entrega

- Validación de estructura/privacidad y conciliación de registros con `npm run validate`.
- Compilación Astro con base raíz y con subruta `/academic-cv/`.
- Prueba en Chromium de escritorio y móvil (390 px): filtros de publicaciones, contratos, ponencias por país, modal, portapapeles APA/BibTeX, cambio ES/EN, modo oscuro, menú móvil y ausencia de desbordamiento horizontal en la vista comprobada.
- Simulación del formulario Formspree con una respuesta interceptada localmente (sin enviar datos a un proveedor real). La recepción real requiere un formulario configurado y verificado.
