# Acordeon

Origen de extracción: Figma, Modules, **Acordeón de detalle** [1289:2748].

La sección plegable que oculta un detalle extenso hasta que la persona lo pide. Se usa para contenido complementario; lo que hay que ver siempre queda abierto. Para un formulario en pasos se usa `PasoAcordeon.md`.

## Estados

| Estado | Qué muestra |
|---|---|
| Cerrado | Solo el encabezado de la sección [1289:2748] |
| Abierto | El encabezado y el contenido, por ejemplo una tabla con sus totales [1289:2748] |

## Reglas

- El encabezado nombra el contenido que despliega.
- La tabla y los totales de adentro siguen `Tabla.md`: totales en piedra. [1282:104]

## Accesibilidad

- El encabezado es un `button` dentro de un encabezado, con `aria-expanded` y `aria-controls` apuntando al contenido. (Implementación recomendada; el Figma no lo especifica.)
