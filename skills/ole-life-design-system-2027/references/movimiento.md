# Movimiento

Origen de extracción: Figma, Guías 02 · Movimiento [1099:594]; duraciones de componentes en sus descripciones.

El movimiento acompaña un cambio que hizo la persona o una espera. No decora.

## Reglas

1. Ninguna transición dura más de 320 ms. [53:76]
2. Con `prefers-reduced-motion`, el cambio es instantáneo. [53:76]
3. El movimiento no reemplaza al texto: si cambia el estado, cambia la palabra.
4. Mientras alguien completa un formulario no se mueve nada detrás.
5. **Transiciones de interfaz nuevas: 150–250 ms, easing de salida** `--ease-out` `cubic-bezier(.2,.8,.2,1)`. Tokens: `--motion-fast` 150 ms (hover, feedback, fade), `--motion-base` 200 ms (popovers, tabs, contenido tras skeleton), `--motion-slow` 250 ms (modales, hojas, cambio de pantalla, sidebar). Las duraciones del Figma de la tabla siguiente se conservan para esas piezas.
6. Librerías: `motion` para transiciones y `vaul` para hojas.

## Qué se anima

- Apertura y cierre de modales y hojas.
- Cambio de pantalla: transición suave, sin remontar ni recargar dos veces; los cambios de query (`?tab`, `?page`) no disparan la transición.
- Colapso y expansión del sidebar, indicador activo que se desplaza y drawer mobile.
- Popovers y desplegables: fade + escala.
- Indicador de tabs al cambiar de tab.
- Hover de botones y filas.
- Entrada del contenido después de un skeleton.
- Feedback de copiado y de acciones.

## Qué no se anima

- Nada detrás de un formulario en curso.
- El movimiento no reemplaza al texto.
- Nada decorativo que distraiga; animar con criterio, sin exagerar.
- Las animaciones de ambiente anteriores.

## Transiciones de la interfaz

| Pieza | Movimiento |
|---|---|
| Menú lateral, ampliar y contraer | 320 ms; los textos se desvanecen y los íconos quedan quietos |
| Hoja «Más» mobile | sube en 280 ms, con velo |
| Panel de filtros | entra en 280 ms [51:1368] |
| Lista desplegable | pop de 160 ms [37:96] |
| Filas de tabla | fade de 240 ms escalonado [34:191] |
| Toast | entra deslizándose; se va sin animación a los 5 s (éxito) u 8 s (error) |
| Carga de redirección | spinner que gira; quieto con movimiento reducido [42:32] |
| Tarjeta de pipeline, hover | sube 2 px [20:142] |

## Animaciones de ambiente

La malla, el pulso y la lectura del sistema anterior (malla animada sobre oscuro, pulso del QR, barra de lectura del documento) no tienen fuente en el Figma rebrandeado. **Sin fuente en Figma**: no se usan en pantallas nuevas hasta que diseño las confirme.
