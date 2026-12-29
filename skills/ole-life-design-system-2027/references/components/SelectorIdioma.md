# SelectorIdioma

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La píldora con la bandera y el nombre del idioma que permite cambiar el idioma del portal desde el pie del login.

## Anatomía

- **Cerrado:** un `<details>` cuyo `<summary>` es una píldora de 40px de alto, `radius-full`, fondo `papel`, `borde` de 1px y `sombra-tarjeta`. Adentro, la bandera (22×15, esquinas de 3px y un filo de 1px en `sombra` al 10%), el nombre del idioma en 14px y peso 600 y una flecha hacia abajo en `texto-2`. El `summary` lleva `aria-label="Idioma: Español"`.
- **Abierto:** una lista de 188px de ancho mínimo que abre **hacia arriba** (el selector vive al pie de la pantalla), con `radius-lg`, `borde` y `sombra-panel`. Un ítem por idioma: bandera, nombre en su propio idioma y, en el activo, fondo `fondo-2` y un tilde en `tipo-4`.

## Idiomas y banderas

| Idioma | Se escribe | Bandera |
|---|---|---|
| Español | Español | España |
| Inglés | English | Estados Unidos |
| Portugués | Português | Brasil |

Cada idioma se nombra en su propio idioma (`lang="en"`, `lang="pt"`), para que quien no lee español encuentre el suyo.

## Reglas

- Va a la derecha de "¿Ya tienes cuenta? Inicia sesión", en escritorio y en mobile.
- Las banderas son SVG dibujados, nunca emoji, y son lo único con color fuera de la paleta además de la G de Google.
- Sobre `ink` (login oscuro) la píldora pasa a vidrio: fondo blanco al 8%, borde blanco al 16%, texto blanco.

## Variante compacta (cotizador cliente)

En la `CabeceraCotizacion` el selector va arriba a la derecha, sobre `ink`, y abre **hacia abajo**.

- **Cerrado:** píldora de vidrio de 40px (fondo blanco al 6%, borde blanco al 22%, texto blanco 13,5px en 600) con un globo de 17px, el código del idioma (ES, EN, PT) y la flecha. Hover: fondo blanco al 12%. Sin bandera: el espacio es chico y el código alcanza.
- **Abierto:** lista clara de 180px alineada a la derecha, radio 14px, `sombra-panel`, con los idiomas escritos en su propio idioma; el activo con tilde.
- `aria-label="Idioma: Español"`, lista `role="listbox"`.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `fondo-2`, `tipo-4`, `sombra`, `sombra-tarjeta`, `sombra-panel`, `radius-full`, `radius-lg`.
