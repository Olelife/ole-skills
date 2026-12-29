# Movimiento

Origen de extracción: Figma, Guías 02 · Movimiento [1099:594]; duraciones de componentes en sus descripciones.

El movimiento acompaña un cambio que hizo la persona o una espera. No decora.

## Reglas

1. Ninguna transición dura más de 320 ms. [53:76]
2. Con `prefers-reduced-motion`, el cambio es instantáneo. [53:76]
3. El movimiento no reemplaza al texto: si cambia el estado, cambia la palabra.
4. Mientras alguien completa un formulario no se mueve nada detrás.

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
