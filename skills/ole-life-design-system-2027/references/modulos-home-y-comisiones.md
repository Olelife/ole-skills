# Módulos de la Home y de Comisiones

Componentes de las páginas Modules [4:34], Cards [4:33] y Forms [4:32] que la skill todavía no describía. Cada dato cita su nodo.

## Módulo de comisiones · Home

**Módulo de comisiones · Home** [569:2038], Modules 01 [1098:3711].

- Fila de la Home de escritorio, junto a «Tu progreso semanal». Dos zonas: panel izquierdo ciruela con la comisión acumulada y la spark decorativa, y bloque derecho blanco con «Comisión pagada» y «Comisión pendiente», separadas por un divisor de 1 px. [569:2038]
- Responsivo: el panel izquierdo absorbe el ancho extra (FILL); el bloque de métricas mantiene su ancho (HUG). La spark queda anclada al borde derecho del panel izquierdo. [569:2038]
- `Tema=Light` para las Homes claras; `Tema=Dark` para la Home · Dark Ciruela (fondo `#1E1330`, panel `#321459`). [569:2038]
- **Spark · Animado · Comisiones** [604:1728]: spark decorativa del panel ciruela. En el prototipo gira en bucle continuo, Ángulo 0 → 90 → 180 → 270 → 0, con Smart Animate lineal de 5 s por paso: una vuelta cada 20 s. Es decorativa; con movimiento reducido queda quieta. [604:1728] [53:72]
- El set **Módulo de comisiones** [358:2032] tiene 8 variantes (A · Degradé Indigo, B · Editorial, C · Arena, D · Indigo profundo, E · Noche, F · Bicolor, F2 · Bicolor Spark, G · Pills) que corresponden a las propuestas de Modules 09 [1098:3719]. Son propuestas: el módulo vigente de la Home es [569:2038].

## Tu progreso semanal

**Tu progreso semanal** [374:845], Modules 02 [1098:3712].

- Tarjeta blanca de radio 20 con tres anillos concéntricos y una leyenda de tres hitos: «Ingresó al portal», «Crea un prospecto», «Haz una venta». [374:845]
- `Layout`: Vertical (232 × 260, título arriba y anillos al centro) u Horizontal (296 × 155, anillos a la izquierda y texto a la derecha). [374:845]
- `Estado`: 0 · Sin iniciar, 1 · Ingreso, 2 · Prospecto en curso, 3 · Venta en curso, 4 · Completo. Cada anillo tiene pista, tramo en curso y tramo completo. [374:845]
- Color de cada hito en la leyenda: ingreso ciruela `#2C104D`, prospecto índigo `#2C90FF`, venta verde `#5C9F1C`. Ese verde no está en la paleta de Fundamentos [75:10] ni en los colores de UI [136:180]; queda anotado en `decisiones-abiertas.md`.
- Es una pieza de progreso con tres series: la regla «barras de progreso siempre en índigo» [1282:184] no la cubre tal cual. No cambiar los colores hasta que diseño lo confirme.

## Carruseles de la Home

Modules 03 [1098:3713].

| Carrusel | Set | Medida | Variantes |
|---|---|---|---|
| Tus indicadores | [593:4227] | 1112 × 202 | Tema Light / Dark; Posición 1 / 2 |
| Tus incentivos | [593:5210] | 544 × 379 | Tema Light / Dark; Slide 1 / 2 |
| Novedades | [593:5211] | 544 × 379 | Tema Light / Dark / Ciruela; Slide 1 / 2 |

- Encabezado de sección con el título («Tus indicadores», «Tus incentivos», «Novedades»), el link de texto «Ver todos» o «Continuar» y las flechas del carrusel. [1098:3713]
- **Botón · Flecha carrusel** [615:13537]: círculo de 38 × 38. `Tema` Light / Dark, `Dirección` Izquierda / Derecha, `Estado` Default, Hover, Inactivo. La flecha del extremo se muestra Inactiva, no se oculta. Necesita nombre accesible («Anterior», «Siguiente»).
- **Link · Texto** [615:13439]: «Ver todos». Light en `text/link` `#0A5BC0`; Dark en `#6CB4FF`. Estados Default y Hover. [615:13439]
- Las tarjetas de indicadores son la «Tarjeta de indicador · Minimal» [385:1567] (Indicadores [379:1468]): etiqueta, número, unidad, prima y botón circular negro con chevron blanco, sin «Ver detalle». El set publicado tiene 2 variantes (D2 · Chevron outline y su Hover); su descripción nombra otras (A, B, C, D). La página se llama «Exploración»: tomarla como propuesta.

## Tarjeta de novedades

**Tarjeta de novedades** [408:860], Cards 04 [1098:1162].

- La novedad destacada de la Home (hoy, el webinar). 544 × 325 en la Home de escritorio, radio `radius/panel`. [408:860]
- Contenido abajo a la izquierda con 32 px de padding: volanta (Eyebrow, `text/inverse-secondary`), título (`Olé v1/Modal title`, Editorial Today SemiBold 32/36, `text/inverse`), descripción (Body Regular, `text/inverse-body`) y CTA con el componente Botón, Tamaño Mediano, Contenido Texto. [408:860]
- `Fondo`: **Patrón** (ciruela `surface/deep` con la trama Rayos · Indigo Blue / Night Garden y scrim `surface/scrim` al 54 %) o **Foto completa** (foto editorial a sangre con scrim degradado negro del 80 % abajo a la izquierda al 0 % arriba a la derecha). Para cambiar la foto se reemplaza el relleno de la capa «Foto». [408:860]
- `CTA`: Secundaria · salida (blanca), Principal · fondo oscuro (índigo con texto blanco) o Acento Ahorro · producto (menta con texto oscuro). [408:860]

## Módulos de Comisiones

Modules 13 [1289:1848], Cards 09 [1290:437], Pop ups 04 [1290:1662].

- **Módulo de ciclo actual · Comisiones** [1289:2379]: tarjeta bicolor con el monto acumulado sobre panel ciruela y spark decorativa, barra de progreso azul `surface/brand`, fechas de cierre y depósito, y CTA negro «Ver pólizas». `Dispositivo` Escritorio (1112 × 263) / Mobile (358 × 375, panel ciruela arriba). `Estado`: Acumulando («Te faltan US$ 150 para alcanzar el mínimo de depósito.»), Mínimo alcanzado («Alcanzaste el mínimo. Sigue acumulando comisiones hasta la fecha de cierre.»), Depósito confirmado («¡Felicitaciones! Este viernes recibirás el depósito de tu comisión.») y Pasa al próximo cierre («Este viernes no recibirás un depósito, pero sigues acumulando comisión para el próximo cierre.»). [1289:1848]
- **Módulo · Información bancaria** [1289:2460]: Con cuenta, con CTA secundario; Sin cuenta, con aviso y CTA primario azul. «La necesitamos para depositar tus comisiones.» Escritorio y Mobile. [1289:2460]
- **Historial de comisiones · Fila** [1289:2494]: fila navegable con fecha, cantidad de pólizas, monto, badge Depositado y chevron. Escritorio y Mobile. [1289:2494]
- **Resumen de comisión pagada** [1289:2561]: desglose con la fila de total «Comisión depositada» en `surface/block` (piedra), según la regla de totales [1282:104]. [1289:2561]
- **Acordeón de detalle · Comisiones** [1289:2748]: sección plegable de pólizas de una comisión pagada; Cerrado y Abierto (con tabla y totales). [1289:2748]
- **Resumen de métricas del ciclo** [1290:482]: 4 KPIs del ciclo actual (Pólizas, Pagos incluidos, Asesores de tu equipo, Cierre). Fila de 4 columnas en escritorio, grilla 2 × 2 en mobile. [1290:482]
- **Selector segmentado de monto** [1290:1598]: 3 montos en píldora; el elegido en negro `surface/deep-black` con texto blanco («US$ 2,000»). Se usa en la calculadora de comisiones. [1290:1598]
- **Resultado · Calculadora de comisiones** [1290:506]: pólizas necesarias, métricas secundarias, nota («Es una estimación con la prima promedio de las pólizas de Olé y tu esquema de comisión actual…») y CTA «Cotiza ahora». [1290:506]
- **Tarjeta de movimiento · Mobile** [1290:1152]: tarjeta mobile de póliza o movimiento del detalle de comisiones, con filas clave-valor y pie de total en `surface/block`. [1290:1152]
- Modales: Calculadora [1290:1758] (Al abrir / Con resultado), Informativo [1290:1834] (fecha de cierre, fecha de depósito, información bancaria) y Editar información bancaria [1290:2042] (selector de tipo de cuenta en negro). En mobile, hoja inferior. Ver `components/Modal.md`.

## Hero de onboarding

**Hero de onboarding** [1148:3285], Modules 10 [1148:3286]: el módulo de la Home mientras la solicitud de alta está en curso. Estilo «Negro profundo, Editorial blanco, Split editorial». Escritorio: 1128 px (columna de contenido del Home). Mobile: 358 px. Usa `Olé v1/Sombra editorial` [1155:1840]. Ver `components/ModuloAlta.md`.

Las secciones «08 · Propuestas · Módulos del alta» [1098:3718] y «09 · Propuestas · Módulo de comisiones» [1098:3719] son exploraciones de color: no se toman como componentes.
