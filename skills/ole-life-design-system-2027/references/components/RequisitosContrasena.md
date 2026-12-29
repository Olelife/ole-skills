# RequisitosContrasena

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La lista que acompaña a "Crea tu contraseña" y dice, mientras la persona escribe, qué le falta a la contraseña.

## Anatomía

- Una `<ul aria-label="Requisitos de la contraseña">` debajo de los dos campos, con 14px por 16px de padding, `radius-md`, fondo papel al 70% y `borde` de 1px.
- Tres ítems fijos, en este orden: **Mínimo 8 caracteres**, **Al menos un número**, **Las contraseñas coinciden**. 12,5px.
- A la izquierda de cada ítem, un círculo de 18px que dice el estado. El estado también se dice en texto para lectores de pantalla (" · Pendiente", " · Cumplida", " · No cumplida", oculto a la vista).

## Estados de cada ítem

| Estado | Círculo | Texto |
|---|---|---|
| **Pendiente** | Aro de 1,5px en `marca-2`, vacío | `texto-2`, peso 500 |
| **En progreso** | Igual que pendiente | Suma el conteo en `texto` y peso 700: "Mínimo 8 caracteres · 6/8" |
| **Cumplida** | Relleno `tipo-2` con un tilde blanco | `texto`, peso 600 |
| **No cumplida** | Aro de 2px en `error` con una cruz en `error` | `error`, peso 700 |

## Reglas

- La lista se evalúa en vivo, a diferencia de los campos, que se validan al salir. Un ítem solo pasa a "No cumplida" después de que la persona salió del campo; mientras escribe, queda pendiente.
- Con los tres cumplidos, "Crear cuenta" se habilita.
- El ítem no cumplido va acompañado del mensaje de error en el campo correspondiente: "Agrega al menos un número." o "Las contraseñas no coinciden."

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `tipo-2`, `marca-2`, `error`, `radius-md`.
