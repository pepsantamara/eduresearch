# Informe de depuración · CVN, 28/12/2026

Fuente: CVN FECYT exportado por la UCLM (41 páginas). El PDF no se incluye en el repositorio ni en el sitio.

## Reconciliación

| Bloque | Registros fuente | Registros web | Criterio |
| --- | ---: | ---: | --- |
| Producción científica y técnica | 140 | 93 | 42 agrupados, 5 descartados; 92 referencias computables en el KPI al excluir una referencia con año 2027 |
| Competitivos | 14 | 13 | 12 proyectos + 1 ayuda de movilidad; registro 10 apartado por coincidencia de título e importe con 12 |
| Contratos / convenios | 12 | 11 | Registro 3 idéntico al 2 |
| Congresos | 27 | 27 | 8 ponencias invitadas / keynote expresamente identificadas |
| Divulgación | 19 | 19 | Modalidad no explicitada: participación general |
| Estancias | 1 | 1 | University of Mons |
| Tramos de investigación | 2 | 1 registro único | Registros idénticos en el CVN; número de reconocimientos no confirmado |

Las cifras de producción son **referencias curriculares**, no artículos arbitrados, y los importes son los totales de cada proyecto o contrato, no remuneraciones. El registro de 2027 permanece visible con estado futuro, fuera del indicador.

## Agrupaciones

El campo `sourceRecords` en cada publicación identifica el número del registro de producción original y los agrupados con él. Se priorizaron las entradas con más metadatos de autoría, fuente, paginación o enlace. Se agruparon versiones bilingües y duplicaciones de importación cuando el título, año o publicación permitían establecer una coincidencia razonable. Ejemplo: las versiones española e inglesa del artículo sobre violencia en la pareja adolescente (registros 10 y 11) se contabilizan una sola vez. Las coincidencias no inequívocas, como las ediciones del capítulo sobre ClassDojo, se indican en la nota de la referencia.

Descartados del catálogo público: registros 45 (listado de revisores), 79 (título no identificable), 83 (reseña genérica), 92 (registro de indexación) y 140 (referencia insuficiente).

Los registros competitivos 11 y 13 permanecen separados debido a diferencias de fechas e importes. La coincidencia entre competitivos 10 y 12 requiere contrastar el expediente: se muestra provisionalmente uno solo, con nota explicativa. Para los roles se utiliza el campo CVN; la presencia de varios nombres en el campo IP/Co-IP no permite afirmar que todos fueran investigadores principales. La financiación no desglosada se presenta como desconocida.

## Correcciones selectivas de enlaces y metadatos

Se normalizaron prefijos duplicados de enlaces DOI, se reconstruyeron URLs partidas por salto de línea, se convirtió DOI desnudo a enlace y se retiraron enlaces truncados o de acceso restringido/no coincidentes que no pudieron resolverse. Las fuentes editoriales y catálogos consultados permitieron corregir:

- Registro 2: DOI [10.7179/PSRI_2026.49.01](https://doi.org/10.7179/PSRI_2026.49.01), autoría.
- Registro 4: DOI [10.12795/revistafuentes.2026.28917](https://doi.org/10.12795/revistafuentes.2026.28917), título y autoría.
- Registro 5: [página del monográfico](https://recyt.fecyt.es/index.php/PSRI/article/view/121798), editorial y DOI.
- Registro 6: se localizó [versión definitiva](https://www.revistas.una.ac.cr/index.php/EDUCARE/article/view/21275), DOI 10.15359/ree.30-2.21275; se elimina la clasificación provisional como preprint.
- Registro 14: [fuente editorial](https://forodeeducacion.com/ojs/index.php/fde/article/view/25), DOI, título completo, volumen y paginación.
- Registro 20: [PDF del blog](https://cuedespyd.hypotheses.org/files/2020/01/Aula-Magna-2.0.-_titular.pdf), sustitución del enlace truncado y coautoría.
- Registros 93/100: [referencia del catálogo](https://agora.edu.es/servlet/articulo?codigo=4524693), título, autoría, volumen, paginación y agrupación.
- Registro 133: transformación del prefijo de URL DOI mal formado a https://doi.org/10.4018/979-8-3693-1614-6 (normalización sintáctica).

No se ha comprobado el estado HTTP de todos los enlaces ni la indexación actual de cada revista. Los datos de impacto se mantienen como declara la fuente CVN; las referencias de tipo editorial y divulgación se separan de los artículos. Las citas de los registros antiguos son borradores que requieren revisión (en particular coautoría completa, apellidos compuestos y editores). Los datos con incertidumbre no se rellenan con valores inventados.

## Privacidad

La fuente íntegra queda fuera del proyecto; solo se publica información profesional seleccionada. No se incluyen campos identificativos privados ni fechas personales. La web únicamente muestra el correo institucional indicado y el ORCID. Los cargos y colaboraciones del resumen CVN se conservan sin atribuirles fechas no documentadas.
