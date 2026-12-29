> **Rebranding Olé v1 (diciembre 2026).** Este documento conserva la voz y las reglas de contenido, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

# Olé Life New Design System 2027

Un solo sistema para toda la web de Olé Life.

Este es el sistema de diseño de la web de Olé Life: el color, la tipografía, los componentes y las reglas que comparten todas las pantallas. El primer flujo que se diseñó con él es el alta del asesor, y por eso casi todos los ejemplos salen de ahí, pero el sistema no es del alta: es de la web entera. Está pensado para que quien retome el trabajo no tenga que preguntarle a nadie por qué algo se ve como se ve.

## Cómo leerlo

Este documento es la puerta de entrada. El resto se lee en este orden:

1. **Este README.** La voz, las reglas visuales y por qué existen.
2. **Tokens.** El color en dos temas (color y escala de grises), la tipografía, los espacios, los radios y las sombras. Es la fuente de verdad: ningún valor de color vive fuera de ahí.
3. **Flujos de referencia.** Cómo se aplica el sistema en pantallas reales: el alta del asesor (`flujo-del-alta.md`), la invitación por formulario (`flujo-de-invitacion.md`), la invitación con QR (`flujo-de-qr.md`) y el acceso: login, contraseña y verificación (`flujo-de-login.md`). Cada uno lleva sus propias decisiones y sus pendientes. Los flujos que vengan se suman al lado.
4. **Navegación** (`navegacion.md`). El menú del portal: uno solo, obligatorio en todas las pantallas nuevas, en escritorio (`MenuLateral`) y en mobile (`MenuMobile`), con y sin contrato.
5. **Componentes.** Los que se repiten, con vista previa. Incluye `MenuLateral` y `MenuMobile`, la navegación de todo el portal. Incluye `Modal`, el patrón para cualquier ventana sobre la pantalla, y `Tour`, el recorrido guiado de una pantalla. Incluye también los del acceso: `CampoFormulario` con sus cinco estados, `CampoCodigo`, `RequisitosContrasena`, `SelectorIdioma` y `ChipInvitacion`. Y los controles de lista que nacieron en Mi cartera: `Filtros` (botón, panel y filtros aplicados), `SelectorColumnas` y `SelectorVista` (Tabla / Pipeline, con la tarjeta de Pipeline y los colores de estado).
6. **Movimiento** (`movimiento.md`). Las tres animaciones y qué dice cada una.
7. **Fotografía** (`fotografia.md`). Los cuatro modos de imagen y los prompts para generarlas.
8. **Decisiones del sistema** (`decisiones.md`) y **lo que el sistema todavía no resuelve** (`decisiones-abiertas.md`). Las decisiones de producto de cada pantalla no están acá: están en su flujo.

Las pantallas y los lineamientos vigentes viven en el Figma «Olé Life New Design System 2027» ([abrir el Figma](https://www.figma.com/design/GAJ4L2QX88FOk5fQSaioNp/Ol%C3%A9-Life-New-Design-System-2027)), con el rebranding Olé v1 de diciembre 2026. Si hay diferencia, el Figma es lo más reciente. El índice de nodos está en `fuentes.md` y las guías de uso por componente en `guias-de-uso.md`. La fuente anterior, el canvas de Claude Design «New Onboarding flow — Petra», queda solo como historia.

## La regla que sostiene todo

**El color vive en la oscuridad.** El lima, el periwinkle y la salvia solo funcionan sobre `ink`, la superficie oscura. Sobre fondo claro, el único color que lee es `texto`. De ahí salen casi todas las decisiones de abajo:

- El módulo cerrado es oscuro porque ahí vive el color: Olé te está hablando.
- El módulo desplegado es **blanco**: ahora trabajás vos, y el color se retira.
- El botón principal es **lima sobre oscuro** y **tinta sobre blanco**. Mismo peso, misma jerarquía, color opuesto. Siempre píldora.
- Las tarjetas de acceso no usan ni oscuro ni lima: esos dos quedan reservados al módulo y ahí se sostiene la jerarquía.

Un cambio de superficie es la forma más barata de avisar un cambio de modo. No hace falta explicarlo.

## Voz y contenido

- **Español neutro de Latinoamérica, con "tú".** Completa, Puedes, Ingresa. Nunca voseo.
- **El portal es internacional.** El copy no asume país, moneda ni documento. Se dice "tu pasaporte, tu licencia o la identificación oficial de tu país", nunca el nombre de un documento nacional.
- **Se nombra lo que la persona reconoce.** "Datos fiscales", no "formulario impositivo". "Verifica tu identidad", no "proceso KYC".
- **Una acción por pantalla.** El titular dice qué hacer y una línea debajo dice lo único que hace falta saber antes de hacerlo.
- **Los botones dicen qué pasa.** "Volver a escanear mi documento", no "No". "Generar otro código", no "Reintentar".
- **Un error es un desvío, no una falta.** "Ese código ya no sirve" explica y ofrece la salida; no culpa.
- **Las etiquetas siempre se ven.** Un campo tiene su etiqueta arriba, visible. Un placeholder desaparece al escribir y la persona deja de saber qué le pedían.
- **Nada de emoji.**

## Fundamentos visuales

**Superficies.** Hay tres: el fondo de página (un gradiente vertical de `fondo-1` a `fondo-4`, con un toque de lima casi al final), el papel blanco de las tarjetas y el `ink` del módulo y el sidebar.

**Tipografía.** Plus Jakarta Sans, una sola familia, pesos de 400 a 800. Los titulares van en 700 con interlineado cerrado y tracking negativo; las volantas en versalitas, 700, 0,16em de tracking y nunca por debajo de 10,5px. Detalle en `tipografia.md`.

**El gradiente tipográfico** pinta los encabezados de sección sobre claro, de `tipo-1` a `tipo-5` a 135°. Se aplica **al bloque**, no a cada línea: si el contenedor mide 1100px y el texto 350, el texto cae entero en el tramo más oscuro y el efecto desaparece. Siempre con el bloque ajustado al texto.

**El vidrio** es el panel del riel de pasos: blur de 22px, saturación 180%, un borde de 1px de gradiente por fuera y una luz interior arriba. Necesita algo que refractar. Sobre negro plano es invisible, por eso el módulo tiene un orbe difuminado de `marca-1` y la malla detrás. No son decoración.

**Bordes.** Uno solo, `borde`, 1px. Nunca más grueso, con una excepción: un campo inválido lleva un segundo anillo de 1px en `error`, que se ve de 2px sin mover el layout.

**Campos.** Un campo tiene cinco estados: vacío (con placeholder en `placeholder`), foco (borde `foco` y anillo `sombra-foco`, periwinkle), completo, inválido (`error`) y deshabilitado (punteado en `marca-2`). La etiqueta siempre se ve arriba. Detalle en `components/CampoFormulario`.

**Sombras.** Todas del color `sombra`, que es frío. Una sombra negra pura ensucia el gradiente de página.

**Radios.** De 10 a 20px según el tamaño del objeto, y `radius-full` para todo lo que es píldora: el CTA, los chips y los círculos de paso.

**Navegación.** Todas las pantallas del portal llevan el mismo menú, con el mismo logo, los mismos íconos y el mismo comportamiento. En escritorio es `MenuLateral`, sobre `ink`, a la izquierda: ampliado (248px) o contraído (76px). En mobile es `MenuMobile`: una barra inferior de cinco posiciones con Cotizar al centro y "Más", que abre una hoja con las secciones que no caben en la barra y "Cerrar sesión". Cada uno tiene dos variantes, con contrato y sin contrato (en alta). No se dibujan menús a medida. Detalle en `navegacion.md`.

**Mobile no es escritorio achicado.** El menú lateral pasa a la barra inferior con la hoja "Más", el riel de pasos se acuesta y las tarjetas pasan a carrusel. Cuando el módulo se despliega en mobile, la nav bar se esconde: es una tarea, no una sección. Con el teclado abierto, el contenido sube hasta que el campo activo queda visible; ver `flujo-de-login.md`.

## Los dos temas

Todo el sistema existe en **color** y en **escala de grises**, con los mismos nombres en el mismo orden. Un artboard pasa de uno a otro cambiando una sola línea: cuál de las dos hojas de tokens enlaza.

La escala de grises existe porque durante un tiempo el foco del trabajo es la experiencia y no la interfaz; mirar la estructura sin color evita discutir color antes de tiempo. Además es una prueba: **todo lo que se rompe en grises dependía del color y no del contraste.**

Las fotos son la única excepción: se desaturan con `filter: grayscale(1)`, porque una foto no es un color y no puede ser un token.

El resto no usa un filtro `grayscale()`. Cada gris es el neutro con la **misma luminosidad percibida (L\* de CIELAB)** que el color que reemplaza, así que los contrastes coinciden hasta la segunda cifra (19,31 contra 19,30; 6,72 contra 6,69).

## Cómo se cambia la marca

1. Editar los valores del tema `color` en `tokens.json`. Nada más: no hay colores sueltos.
2. Recalcular el tema `gris` con la regla de arriba.
3. Si cambia el logo, reemplazar el archivo del grupo Marca. El logo no necesita una versión en grises: es monocromo y se pinta con `marca-logo`.

## Logo

El wordmark es **una sola imagen con transparencia**, blanca. Sobre oscuro se usa tal cual. Sobre claro se pinta con CSS `mask`, usando el token `marca-logo` como color de relleno, así que **no hay una segunda versión del archivo** y un cambio de marca es un solo reemplazo.

| Dónde | Ancho |
|---|---|
| Login, escritorio | 235px |
| Login, mobile | 180px |
| Menú lateral | 26px de alto; oculto con el menú contraído |

El logo lleva siempre 32px de aire respecto de lo que tenga arriba. En mobile, donde la hoja se monta 24px sobre la foto, el padding superior tiene que sumar esos 24: de lo contrario quedan 2px de aire y el logo parece pegado.

## Iconografía

Trazo de 1,7 a 2,4px según el tamaño, puntas y uniones redondeadas, sobre una grilla de 24×24, siempre `currentColor`. No se usan emoji ni íconos rellenos.

Cada sección del portal tiene un solo ícono, el mismo en el menú lateral, en la barra mobile y en la hoja "Más": casa para Inicio, hoja con renglones para Cotizador, maletín para Mi cartera, edificio para Mi agencia, pila de monedas para Comisiones, copa para Incentivos y birrete para Academia. Los trazados están en `navegacion.md`.

## Contraste

Los pares que se usan y lo que miden:

| Texto | Sobre | Contraste |
|---|---|---|
| `texto` | `papel` | 19,3:1 |
| `texto-2` | `papel` | 6,7:1 |
| `volanta` | `papel` | 7,8:1 |
| `enlace` | `papel` | 5,7:1 |
| `error` | `papel` | 6,5:1 |
| `error` | `error-fondo` | 5,7:1 |
| blanco | `ink` | 19,7:1 |
| `acento` | `ink` | 17,5:1 |

Lo que **no** llega: el lima sobre blanco. Por eso no se usa.

## El rojo de error

Se definió el 30/10 para el primer formulario con validación. Son dos tokens, `error` y `error-fondo`, y existen en los dos temas.

- **Dónde va:** el borde, el ícono y el mensaje de un campo inválido, y el relleno tenue `error-fondo` del campo. Solo sobre claro. No hay error sobre `ink`.
- **Cómo es:** un carmín que tira a magenta (`#B3213F`), no el rojo de semáforo. Convive con el periwinkle y no compite con el lima.
- **Nunca solo.** En la escala de grises `error` cae al mismo gris que `texto-2`. Por eso el error siempre lleva ícono, un borde de 2px y un mensaje que dice qué escribir. La persona que no distingue el rojo ve lo mismo.
- **El mensaje corrige, no culpa:** "Escribe un correo válido, como nombre@correo.com". Se valida al salir del campo, no mientras se escribe.
- **Estados cerrados sin éxito:** desde el 18/11, "Rechazada" (Mi cartera) usa este mismo rojo: badge con `error-fondo` y texto `error`, y la marca "Corrección requerida" va en `error` con ícono de bandera. Los demás colores de estado están en `components/SelectorVista`. "Vencido" sigue sin diseñar.


## Reglas que costaron una iteración cada una

1. **El color vive en la oscuridad.** (Arriba.)
2. **El gradiente es del bloque, no de la línea.** (Arriba.)
3. **El vidrio necesita algo que refractar.** (Arriba.)
4. **Mobile no es escritorio achicado.** (Arriba.)
5. **Un margen se mide, no se mira.** Cuando una hoja se monta sobre una foto, el padding interno tiene que incluir lo que queda tapado. Medirlo con las herramientas, no a ojo.
6. **Un problema no se viene con la solución.** Si una solución se mueve de contexto (un degradado que apagaba una animación hacia un lado), revisar si el problema sigue ahí. Ese error ya costó un círculo cortado.
7. **El entorno manda sobre el casting.** En las imágenes, nombrar el lugar pesa más que describir a la persona. Ver `fotografia.md`.
8. **Lo que no se nombra, el modelo lo inventa.** Vale para los prompts de imagen y para cualquier especificación: lo no dicho se llena con el default de quien lo completa.
9. **Un tour no depende de cuánto contenido hay.** Para llevar un módulo a su lugar, la pantalla necesita recorrido de scroll; el último módulo no lo tiene. Mientras dura el tour se agrega espacio al final y se quita al cerrarlo, en vez de aceptar que esa parada quede en otro lugar que las demás. Ver `components/Tour`.


