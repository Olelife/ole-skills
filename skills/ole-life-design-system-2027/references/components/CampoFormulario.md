# CampoFormulario

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Un campo de texto con su etiqueta y sus cinco estados, y el bloque de entrada con Google que lo acompaña en el login.

## Reglas

- **La etiqueta va arriba y siempre se ve.** Un placeholder desaparece al escribir y la persona deja de saber qué le pedían. Es el error de formulario más común.
- **Lo obligatorio se marca en la etiqueta.** La etiqueta lleva un `*` pegado, en `error`, con `aria-hidden`, y el campo lleva `required`. Si todos los campos son obligatorios (Crear invitación), todos llevan `*` y no hay leyenda aparte: las acciones deshabilitadas ya dicen que falta completar. Es un carácter y no solo un color, así que se ve igual en la escala de grises.
- **Google va arriba del correo**, separado por un divisor "o con tu correo". No compiten: el primero es la vía rápida.
- El campo mide 48px de alto en escritorio y 50 en mobile, con `radius-md`, fondo `papel` y un `borde` de 1px. El texto escrito va en 14,5px y peso 500, en `texto`.
- El texto legal va debajo del campo, en `legal`, con los dos enlaces en `enlace`.
- La **G de Google es lo único con color fuera de la paleta**, y es a propósito: su logo no se puede recolorear. En la escala de grises queda en color.

## Estados

| Estado | Cómo se ve | Cuándo |
|---|---|---|
| **Vacío** | `borde` 1px. Placeholder en `placeholder`, peso 400. | Antes de tocar el campo. Nunca un campo en blanco: siempre lleva un ejemplo de qué escribir (`nombre@correo.com`, `Repite tu contraseña`). Un desplegable sin elegir ("Selecciona un asesor") lleva su texto igual: `placeholder`, peso 400. En un artboard que no enlaza `--placeholder`, el valor es `color-mix(in srgb, var(--texto-2) 50%, var(--papel))`. |
| **Foco (escribiendo)** | Borde de 1px en `foco` y el anillo `sombra-foco` alrededor. | El campo donde está el cursor. Uno solo por pantalla. En mobile, siempre que el teclado está abierto hay un campo en este estado. |
| **Completo** | Igual que vacío, con el valor en `texto`. | Cuando la persona salió del campo y el valor es válido. |
| **Inválido** | Borde 1px en `error`, más el anillo `sombra-error` (2px en total, sin mover el layout). Fondo `error-fondo`. Debajo, ícono y mensaje en `error`, peso 600. | Se valida al salir del campo, nunca mientras se escribe. El mensaje dice qué escribir, no qué hizo mal: "Agrega al menos un número". |
| **Deshabilitado** | Borde punteado en `marca-2`, fondo papel al 50%, valor en `marca-2`. | Cuando el valor ya no sirve y la persona no puede corregirlo ahí (un código vencido). |

El error manda sobre el foco: un campo inválido no muestra el anillo periwinkle aunque tenga el cursor.

## Contraseña

El campo de contraseña lleva a la derecha un botón de 44×44 con el ojo ("Mostrar contraseña", `aria-label`), en `texto-2`, y 48px de padding derecho para que el texto no lo pise. "Crea tu contraseña" pide dos campos: **Contraseña** y **Confirma tu contraseña**, con la lista de `RequisitosContrasena` debajo.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `placeholder`, `foco`, `enlace`, `volanta`, `tipo-2`, `error`, `error-fondo`, `marca-2`, `radius-md`, `sombra-foco`, `sombra-error`, `sombra-panel`, y los estilos `etiqueta`, `legal` y `titulo-2`.
