> **Rebranding Olé v1 (diciembre 2026).** Este documento conserva la voz y las reglas de contenido, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

# Olé Life New Design System 2027

Un solo sistema para toda la web de Olé Life.

Este es el sistema de diseño de la web de Olé Life: el color, la tipografía, los componentes y las reglas que comparten todas las pantallas. Esto es el design system; el layout y el contenido de cada pantalla se toman del diseño de esa pantalla (handoff). Está pensado para que quien retome el trabajo no tenga que preguntarle a nadie por qué algo se ve como se ve.

## Cómo leerlo

La entrada principal es `../SKILL.md`. Después se leen los fundamentos y los tokens, las guías de uso y el componente que corresponda:

1. **Tokens** (`tokens.css`, `tokens.json`). El color, la tipografía, los espacios, los radios y las sombras.
2. **Guías de uso** (`guias-de-uso.md`). Cuándo usar cada componente y variante.
3. **Componentes** (`components/`). Los que se repiten entre pantallas.
4. **Navegación** (`navegacion.md`), **movimiento** (`movimiento.md`) y **fotografía** (`fotografia.md`, `fotografia-usos.md`).
5. **Decisiones abiertas** (`decisiones-abiertas.md`). Lo que el sistema todavía no resuelve.

La fuente de verdad es esta skill, que empieza en [`SKILL.md`](../SKILL.md), con el rebranding Olé v1 de diciembre 2026. Figma «Olé Life New Design System 2027» ([Figma](https://www.figma.com/design/GAJ4L2QX88FOk5fQSaioNp/Ol%C3%A9-Life-New-Design-System-2027)) es el origen de extracción, en construcción. Si hay diferencia, vale la skill. El índice temporal de nodos está en `fuentes.md`; esas referencias se quitarán cuando se cierren las decisiones abiertas. Las guías de uso por componente están en `guias-de-uso.md`. La fuente anterior, el canvas de Claude Design «New Onboarding flow — Petra», queda solo como historia.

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

**Navegación.** Todas las pantallas del portal llevan el mismo menú, con el mismo logo, los mismos íconos y el mismo comportamiento. En escritorio es `MenuLateral`, sobre `ink`, a la izquierda: ampliado (248px) o contraído (76px). En mobile es `MenuMobile`: una barra inferior de cinco posiciones con la acción principal al centro y "Más", que abre una hoja con las secciones que no caben en la barra y "Cerrar sesión". Cada uno tiene dos variantes, acceso completo y acceso limitado. No se dibujan menús a medida. Detalle en `navegacion.md`.

**Mobile no es escritorio achicado.** El menú lateral pasa a la barra inferior con la hoja "Más", el riel de pasos se acuesta y las tarjetas pasan a carrusel. Cuando el módulo se despliega en mobile, la nav bar se esconde: es una tarea, no una sección. Con el teclado abierto, el contenido sube hasta que el campo activo queda visible.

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

Los tamaños vigentes del logo están en `marca.md`.

## Iconografía

Trazo de 1,7 a 2,4px según el tamaño, puntas y uniones redondeadas, sobre una grilla de 24×24, siempre `currentColor`. No se usan emoji ni íconos rellenos.

Cada sección del portal tiene un solo ícono, el mismo en el menú lateral, en la barra mobile y en la hoja "Más". Ver `navegacion.md`.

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
- **Estados cerrados sin éxito:** desde el 18/11, el estado rechazado usa este mismo rojo: badge con `error-fondo` y texto `error`, y la marca "Corrección requerida" va en `error` con ícono de bandera. Los demás colores de estado están en `components/SelectorVista`. "Vencido" sigue sin diseñar.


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


