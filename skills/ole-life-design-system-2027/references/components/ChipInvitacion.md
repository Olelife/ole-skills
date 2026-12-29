# ChipInvitacion

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La píldora "Te invitó Laura Méndez" que aparece junto al logo en el login y le recuerda a la persona quién la trajo a Olé.

## Anatomía

- Píldora `radius-full`, fondo `papel`, `borde` de 1px. Escritorio: 6px de padding (15 a la derecha) y avatar de 26px. Mobile: 4px de padding (11 a la derecha) y avatar de 22px.
- Avatar circular con las iniciales de quien invitó, en un gradiente de `marca-1` a `marca-2` a 135°, texto en `sobre-acento` y peso 800.
- "Te invitó" en `texto-2`, peso 500; el nombre en `texto`, peso 700.

## Dónde va

- **Escritorio:** debajo del logo (235px), con 22px de separación, en la columna del formulario.
- **Mobile:** en una fila con el logo (140px, en `marca-logo`), **fuera de la foto**, arriba del contenido: logo a la izquierda, chip a la derecha, 28px hasta la volanta. La foto queda limpia, con un velo `velo-2` suave abajo (de 0 al 55% a 28% al final).
- **Sobre `ink`:** fondo blanco al 8%, borde blanco al 16% y desenfoque de 12px; el texto pasa a blanco.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `marca-1`, `marca-2`, `sobre-acento`, `radius-full`.
