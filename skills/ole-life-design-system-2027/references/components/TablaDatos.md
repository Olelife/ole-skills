# TablaDatos

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La lista de datos que el proveedor de identidad leyó del documento, para que la persona los revise antes de seguir.

## Reglas

- **Etiqueta a la izquierda, valor en negrita a la derecha.** Se lee de un vistazo.
- **Mide 560px como máximo, no todo el ancho.** Con la etiqueta en una punta y el valor en la otra, a 1100px el ojo tiene que cruzar la pantalla para unirlos.
- **Cinco filas, ni una más.** Nombre, fecha de nacimiento, nacionalidad, documento y vigencia. El número de documento va enmascarado: alcanza para que se reconozca y no lo expone entero.
- **El chip de arriba es un chip, no una pantalla de festejo.** La persona no terminó: está a mitad del paso 1.
- **El botón secundario dice qué cuesta**: "Volver a escanear mi documento". Y debajo se aclara que corregir después obliga a mandar el documento de nuevo. Es el momento más barato para encontrar un error.
- **En mobile la etiqueta va arriba del valor**, porque un nombre completo no entra al lado de su etiqueta en 390px.
- Si se rehace la lectura, el esqueleto tiene las mismas cinco filas que el resultado, para que la tabla no salte al llegar.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `tipo-2`, `radius-lg`, `radius-md`, `sombra-tarjeta`, y el estilo `dato`.
