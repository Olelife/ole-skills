# BotonCopiar

Origen de extracción: Icon/Copy [972:2008]; botones «Copiar código» y «Copiar correo» de 24 × 24 junto al dato en las pantallas del portal; feedback de Ale del 30/12/2026.

Copia un código, identificador, correo, teléfono o enlace al portapapeles.

## Anatomía

- Botón de solo ícono de 22–24 px junto al dato; ícono Icon/Copy de 14–15 px en \`--text-tertiary\` o \`--text-link\`. En mobile, área táctil de 44 px aunque el ícono mida menos.
- Ícono SVG del DS, nunca un carácter.

## Reglas

- Todo código o identificador visible lleva acción de copiar. (Ale)
- Al copiar da **feedback**: el ícono pasa a tilde durante unos 1,5 s o aparece un aviso breve. Vuelve solo al estado inicial.
- Si falla, lo dice; no finge éxito.

## Accesibilidad

- \`aria-label\` que nombra qué se copia: «Copiar código», «Copiar correo».
- El resultado se anuncia **una sola vez**: una única región viva (\`role="status"\`), no \`aria-live\` y \`role="status"\` a la vez.
