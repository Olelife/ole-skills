---
name: ole-life-design-system-2027
description: "Implements and reviews Olé Life web UI against the 2027 design system after the Olé v1 rebranding: brand colors (indigo, plum, lilac, mint, sand, stone), Geist and Editorial Today typography, the new Olé logo with the spark inside the O, spacing, and usage guides for buttons, fields, cards, tables, badges, tabs, toast, modal, navigation, icons, footer, motion and photography. Contains only the shared design system; each screen's layout comes from its own Figma handoff. Use when building or reviewing any Olé Life web UI or email, or when someone mentions the design system, tokens, índigo, ciruela, spark or the 2027 visual language."
---

# Sistema de diseño Olé Life 2027 · rebranding Olé v1

Implementa la web de Olé Life con el sistema del rebranding (Olé v1, diciembre 2026) y comprueba el resultado antes de dar la pantalla por terminada.

## Alcance

**Esto es el design system; el diseño de pantallas se toma del handoff de Figma de cada pantalla.** La skill contiene fundamentos, tokens, componentes reutilizables con sus guías de uso y patrones genéricos de UI. No define el layout, el contenido ni los pasos de pantallas, documentos o flujos concretos. Al mantenerla, se agrega aquí solo lo que sirve para más de una pantalla.

**Fuente de verdad:** Figma «Olé Life New Design System 2027», https://www.figma.com/design/GAJ4L2QX88FOk5fQSaioNp/Ol%C3%A9-Life-New-Design-System-2027. El índice de nodos está en `references/fuentes.md`. Cada dato de esta skill cita su nodo entre corchetes, por ejemplo [75:10].

## Cuándo usarlo

Al crear o revisar cualquier pantalla del portal, un correo, un documento PDF o cualquier UI que tenga que verse como Olé Life. También cuando el pedido nombre tokens, índigo, ciruela, menta, spark, Geist o el sistema 2027.

## Dónde está cada cosa

| Tarea | Archivo |
| --- | --- |
| Fuentes y nodos de Figma | `references/fuentes.md` |
| Color, tipo, espacio, radio y sombra | `references/tokens.css` |
| El uso de cada token y su nodo | `references/tokens.json` |
| Guías de uso por componente (cuándo usar cada variante, estados, tamaños, sí/no, accesibilidad) | `references/guias-de-uso.md` |
| Logo y spark | `references/marca.md` |
| Familias y escala tipográfica | `references/tipografia.md` |
| Voz y reglas de contenido | `references/readme.md` |
| Navegación: menú lateral, barra mobile y cabeceras | `references/navegacion.md`, más `references/components/MenuLateral.md` o `references/components/MenuMobile.md` |
| Animación | `references/movimiento.md` |
| Fotografía | `references/fotografia.md` y `references/fotografia-usos.md` |
| Tramas de marca Rayos y Cortes | `references/patrones-graficos.md` |
| Documentos impresos y PDF (reglas generales) | `references/documentos-pdf.md` |
| Banners, primitivos de formulario (tarjeta seleccionable, carga de archivos), tooltips y estados vacíos y de carga | `references/guias-de-uso.md` |
| Un componente | `references/components/<Nombre>.md`, contrastado con `references/guias-de-uso.md` |
| Huecos y contradicciones abiertas del Figma | `references/decisiones-abiertas.md` |

Componentes: Acordeon, BarraEdicion, BotonPrimario, CabeceraOscura, CampoCodigo, CampoFormulario, CampoMonto, CargaRedireccion, Carrusel, ChipPersona, CodigoQR, Desplegable, EmailTransaccional, FilaNavegable, Filtros, MenuLateral, MenuMobile, Modal, ModalCompartir, PasoAcordeon, ProgresoAnillos, RequisitosContrasena, ResumenImportes, RielPasos, SelectorCodigoPais, SelectorColumnas, SelectorIdioma, SelectorSegmentado, SelectorVista, Tabla, TablaDatos, TarjetaAcceso, TarjetaDestacada, TarjetaKPI, TarjetaOpcion, TarjetaProgreso, Toast, Tour.

Los archivos de `components/`, `navegacion.md`, `movimiento.md` y `fotografia-usos.md` están reescritos contra el Figma del rebranding, con el nodo citado en cada dato. Lo que no existe en ese Figma está marcado «sin fuente en Figma». Si hay diferencia con `guias-de-uso.md` o `tokens.css`, mandan estos dos.

## Fundamentos en una línea cada uno

- **Color** [75:5]: Indigo `#2C90FF`, Ciruela `#2C104D`, Lila `#BA9FDC`, Menta `#6FF4AE`, Arena `#F6F6F3`, Piedra `#E0E1DC`, Negro, Blanco. Se usan por la capa semántica (`surface/*`, `action/*`, `text/*`, `border/*`, `ui/*`). Texto solo negro o blanco con opacidad. Ya no hay lima, periwinkle, `ink` azulado ni tema gris.
- **Tipografía** [75:222]: Editorial Today para titulares y caption; Geist para la interfaz. Mientras Editorial Today no esté cargada, los titulares van en Geist (ver `references/tipografia.md`).
- **Logo** [1379:10769]: «Olé» con la spark dentro de la O, cuatro variantes (Black, White, MonoBlack, MonoWhite), proporción 120:60,5. Nunca en lima.
- **Forma** [75:340]: radios 20 panel, 18 tarjeta, 16 bloque, 999 píldora; espaciado 4, 8, 12, 16, 24, 32, 40; grilla de 12 columnas.

## Implementar

1. Abre el handoff de Figma de la pantalla para tomar su layout y su contenido. Después enlaza `references/tokens.css`. Un color, un espacio, un radio o una sombra nuevos salen de ese archivo, con los nombres vigentes (no los alias anteriores).
2. Carga Geist como dice `references/tipografia.md`. Cada texto usa un estilo `--type-*`.
3. Abre `references/guias-de-uso.md` en la sección del componente y sigue cuándo usar cada variante, sus estados, tamaños y reglas de sí/no. Después lee `references/components/<Nombre>.md` para medidas y comportamiento.
4. Usa el logo según el fondo con los SVG de `assets/`: `ole-logo-black.svg` sobre claro, `ole-logo-white.svg` sobre oscuro, `ole-logo-monoblack.svg` sobre índigo, lila o menta, `ole-logo-monowhite.svg` a una tinta sobre oscuro. En el menú contraído, `ole-spark.svg` de 31 × 31 px.
5. Una pantalla nueva del portal lleva el menú Light de `references/guias-de-uso.md`, con ese logo y esos estilos de íconos; los destinos y su orden salen del handoff de Figma.
6. Un correo no lee variables CSS. Sigue `references/components/EmailTransaccional.md` con la variante Editorial de [1099:592].
7. Si falta una definición (ver `references/decisiones-abiertas.md`), no la inventes: anótala en la nota de verificación.
8. El copy de la interfaz es español neutro de Latinoamérica, con tú. No nombra un país, una moneda ni un documento nacional. El botón dice qué pasa. «Asesor», no «agente».

## Verificar

```bash
python <ruta-del-skill>/scripts/check_implementation.py <directorio-de-la-ui>
python <ruta-del-skill>/scripts/check_implementation.py --self-test
```

El script marca colores fuera de `tokens.css`, tipografías que no sean Geist, Geist Mono o Editorial Today, Plus Jakarta Sans, Outfit, voseo y emoji. Un warning no cambia el código de salida.

El script no ve el layout. Recorre esta lista sobre la pantalla:

1. Hay un solo botón primario, en píldora: negro sobre claro, índigo sobre oscuro. El no disponible es negro al 40 %, mide lo mismo y es un `button` con `disabled`. [135:116]
2. La secundaria es blanca con borde piedra; la espera tiene borde negro al 40 %. Acento Ahorro nunca sobre blanco o arena. [135:143]
3. Un botón de solo ícono tiene nombre accesible. [158:174]
4. Cada campo muestra la etiqueta arriba, alto 48 y radio 16. Foco con borde índigo y anillo `Olé v1/Foco`. Inválido con fondo `#FDEEF3`, borde `#C41E56` y mensaje que dice qué escribir. [5:85]
5. Los títulos de pantalla van en la cabecera; los de modal, hoja y paneles usan Modal title 32/36. [1282:151]
6. El logo es una de las cuatro variantes oficiales, según el fondo, con respiro de media altura. [1379:11024]
7. Fondo de página arena; tarjetas y tablas blancas con borde piedra. Encabezado de tabla negro; totales en piedra, nunca negro. [1282:186]
8. Sobre fondos oscuros el texto es blanco puro. Barras de progreso en índigo. [1282:182]
9. Menú lateral Light, activo con fondo `#E8F3FF` y barra índigo. [53:32]
10. Modal centrado de 440 px en escritorio; hoja inferior en mobile. Toast negro, uno a la vez. [1282:143]
11. En mobile el menú es la barra inferior, el riel de pasos se acuesta y las tarjetas pueden ir en carrusel.
12. El copy usa tú. El botón dice qué pasa. No hay emoji.
13. Ninguna transición dura más de 320 ms; con movimiento reducido, el cambio es instantáneo. [53:76]
14. Una foto sigue una línea del Imaginario de [70:6]. Antes de llevar una imagen generada a producción, una persona del equipo confirma que sirve para una aseguradora.

## Cambiar la marca

Edita el valor en `references/tokens.json` y el mismo valor en `references/tokens.css`, y anota el nodo de Figma. Si cambia el logo, reemplaza los SVG de `assets/` exportándolos del componente oficial Logo [70:15].
