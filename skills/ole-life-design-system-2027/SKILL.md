---
name: ole-life-design-system-2027
description: "Implements and reviews Olé Life web UI against the 2027 design system, including tokens, Plus Jakarta Sans, color and grayscale themes, spacing, components, portal navigation, motion, photography, and Spanish copy. Use when building or reviewing portal screens, onboarding, alta, quotes, emails, or when someone mentions the design system, tokens, lima, ink, papel, or the 2027 visual language."
---

# Sistema de diseño Olé Life 2027

Implementa la web de Olé Life con este sistema y comprueba el resultado antes de dar la pantalla por terminada.

## Cuándo usarlo

Úsalo al crear o revisar una pantalla del portal, el alta, el login, el cotizador, un correo del portal, o cualquier UI que tenga que verse como Olé Life. También cuando el pedido nombre tokens, lima, ink, papel o el sistema 2027.

## Dónde está cada cosa

Los textos de `references/` conservan el nombre del sistema. `components/Modal` es `references/components/Modal.md`. `Marca/ole-logo.webp` es `assets/ole-logo.webp`. `Marca/ole-isotipo.webp` es `assets/ole-isotipo.webp`.

Lee solo el archivo de la tarea.

| Tarea | Archivo |
| --- | --- |
| Color, tipo, espacio, radio y sombra | `references/tokens.css` |
| El uso de cada token | `references/tokens.json` |
| Voz, superficies, contraste y las reglas ya repetidas | `references/readme.md` |
| La familia y cómo cargarla | `references/tipografia.md` |
| El menú del portal | `references/navegacion.md`, más `references/components/MenuLateral.md` o `references/components/MenuMobile.md` |
| Animación | `references/movimiento.md` |
| Una foto o un prompt | `references/fotografia.md` y `references/fotografia-usos.md` |
| El logo sobre claro u oscuro | `references/marca.md` |
| Login, contraseña, verificación y recupero | `references/flujo-de-login.md` |
| Invitación con QR | `references/flujo-de-qr.md` |
| Un componente | `references/components/<Nombre>.md` |
| Un hueco que el sistema no cerró | `references/decisiones-abiertas.md` |

`flujo-del-alta.md` y `flujo-de-invitacion.md` no están en este paquete. Para el alta lee `ModuloAlta`, `RielPasos`, `PasoCotizador` y `CampoFormulario`. Para la invitación por formulario lee `Modal` y `CampoFormulario`.

Los componentes están en `references/components/`. Si el nombre no está en esta lista, no inventes la pieza. Parte del componente más cercano y anota qué faltó.

BarraEdicion, BotonPrimario, CabeceraCotizacion, CampoCodigo, CampoFormulario, CampoMonto, CargaRedireccion, ChipInvitacion, CodigoQR, CompartirCotizacion, Desplegable, EmailTransaccional, Filtros, MenuLateral, MenuMobile, Modal, ModuloAlta, PasoCotizador, RequisitosContrasena, ResumenCotizacion, ResumenPrima, RielPasos, SelectorCodigoPais, SelectorColumnas, SelectorIdioma, SelectorSegmentado, SelectorVista, Tabla, TablaDatos, TarjetaAcceso, TarjetaCobertura, TarjetaIncentivo, Toast, Tour.

## Implementar

1. Enlaza `references/tokens.css` o copia sus custom properties. Un color, un espacio, un radio o una sombra nuevos salen de ese archivo.
2. Pon `data-theme="color"` o `data-theme="gris"` en un solo contenedor. Los dos temas usan los mismos nombres. En una foto, `filter: grayscale(1)` es la única excepción al tema.
3. Carga Plus Jakarta Sans como dice `references/tipografia.md`. Cada texto usa un estilo de `tokens.css`. Si un número de `tipografia.md` no coincide con `tokens.css`, implementa `tokens.css`.
4. Abre el archivo del componente y sigue sus medidas, sus estados y sus textos.
5. Si la pantalla necesita un color de éxito, un aviso de error de servidor, el login sobre `ink` como versión final, o el correo de recupero, no lo inventes. Anota el hueco de `references/decisiones-abiertas.md` en la nota de verificación.
6. Una pantalla nueva del portal lleva el menú de `references/navegacion.md`, con ese logo, esos íconos y ese orden.
7. Sobre claro, el logo se pinta con `mask` y `--marca-logo`, usando `assets/ole-logo.webp`. Sobre oscuro se usa el archivo blanco. Hay un solo archivo por marca.
8. Un correo no lee variables CSS. Sigue `references/components/EmailTransaccional.md`. El archivo de implementación lleva `email` en el path.
9. El copy de la interfaz es español neutro de Latinoamérica, con tú. No nombra un país, una moneda ni un documento nacional. El botón dice qué pasa. Varios documentos del sistema le hablan a quien diseña en voseo. Ese voseo queda en el documento.

## Excepciones de color

Los literales de los chips de estado viven en `references/components/Tabla.md` y `references/components/SelectorVista.md`. Ahí se quedan.

El correo usa los literales de `references/components/EmailTransaccional.md`.

La G de Google, en el login, conserva los colores de esa marca. En el tema gris queda en color.

El script acepta los hex de `tokens.css`, los de esos dos archivos de estado, los del correo cuando el path contiene `email`, y los cuatro de la G cuando el archivo nombra a Google.

## Errores que ya ocurrieron

Un botón `--acento` (`#d9ff96`) sobre blanco no llega a 4,5:1. Sobre `papel`, el botón primario es tinta (`--tipo-2` o `--texto`), en píldora (`--radius-full`). El lima va sobre `ink`.

Un "Verificado" en `#22c55e` cierra un hueco que sigue abierto. En este sistema, verificado es un tilde negro.

Una foto de gente sin la línea de casting de `references/fotografia.md` sale con personas del norte de Europa. Una escena rural sale con un entorno que el asesor no reconoce. El prompt nombra el casting y un entorno residencial. Los JPG de ejemplo no están en este skill.

## Verificar

Ejecuta el script sobre el directorio de la UI. La ruta del skill es la carpeta que contiene este archivo.

```bash
python <ruta-del-skill>/scripts/check_implementation.py <directorio-de-la-ui>
```

El script lee `.css`, `.scss`, `.less`, `.html`, `.js`, `.jsx`, `.ts`, `.tsx`, `.vue` y `.svelte`. Ignora `node_modules`, `dist` y archivos de secretos. Sale con código 0 cuando no hay errores. Un warning no cambia el código de salida. Corrígelo, o anota qué excepción de arriba lo cubre.

Comprueba el script antes de fiarte de un directorio vacío de hallazgos.

```bash
python <ruta-del-skill>/scripts/check_implementation.py --self-test
```

Tiene que imprimir `self-test ok`.

El script no ve el layout. Recorre esta lista sobre la pantalla. Si la pantalla todavía no existe, escribe qué ítem quedó sin mirar.

1. Hay un solo botón primario, en píldora. El deshabilitado usa `--fondo-1` y `--inerte-texto`, mide lo mismo y es un `button` con `disabled`.
2. Cada campo muestra la etiqueta arriba. El placeholder es un ejemplo en `--placeholder`. Lo obligatorio lleva `*` en `--error` y el atributo `required`. La validación corre al salir del campo. El error lleva ícono, `--sombra-error`, `--error-fondo` y un mensaje que dice qué escribir.
3. El lima no es texto ni relleno sobre claro. El foco es `--foco` más `--sombra-foco`, en un solo campo.
4. El borde mide 1px y usa `--borde`. El campo inválido suma el anillo y se ve de 2px sin mover el layout.
5. Las sombras usan `--sombra-*`.
6. El gradiente de un título de sección cubre el bloque ajustado al texto, de `--tipo-1` a `--tipo-5`, a 135°.
7. Un panel de vidrio tiene detrás el orbe `--marca-1` o la malla.
8. En mobile el menú es `MenuMobile`, el riel de pasos se acuesta y las tarjetas pueden ir en carrusel. Con el teclado abierto, el campo activo queda visible.
9. El copy usa tú. El botón dice qué pasa. No hay emoji.
10. Una animación de ambiente es una de las tres de `references/movimiento.md`, queda detrás del contenido y escucha `prefers-reduced-motion`. Una transición de interfaz dura como máximo 320ms. Con movimiento reducido, el cambio es instantáneo.
11. Una foto usa un solo modo. Antes de llevar una imagen generada a producción, una persona del equipo confirma que sirve para una aseguradora.
12. Un toast solo confirma el resultado de una acción. El error de un campo queda en el campo. Entra un toast a la vez.
13. Una ventana sobre la pantalla es `Modal`. En mobile se cierra con la X, el velo o Escape.

## Cambiar la marca

Edita el valor en el tema color de `references/tokens.json` y el mismo valor en `references/tokens.css`. El tema gris conserva la luminosidad percibida del color que reemplaza. Si cambia el logo, reemplaza el archivo en `assets/`. Sigue siendo blanco, con transparencia.
