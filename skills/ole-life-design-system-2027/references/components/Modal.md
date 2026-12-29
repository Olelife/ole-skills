# Modal

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

El patrón para cualquier ventana que se abre encima de la pantalla: un formulario corto, una confirmación, una elección. Es el mismo patrón en toda la web; lo que cambia es el contenido.

Hoy lo usan la invitación por formulario (`flujo-de-invitacion.md`) y la invitación con QR (`flujo-de-qr.md`). Están dibujados en el canvas, en "Crear invitación" y en "Invitar con QR", en escritorio y mobile.

## Escritorio: modal centrado

- Ancho de **440px**, centrado en la pantalla, sobre un velo de `ink` al 62%.
- Fondo `papel`, `radius-2xl` (20px) y `sombra-panel`. Relleno de 28px arriba y 32px a los lados.
- **Cabecera:** el título en `titulo-2` pintado con `tipo-2`, y debajo una bajada de una o dos líneas en `cuerpo` y `texto-2`. A la derecha, una X de 44px de zona táctil.
- Entre la cabecera y el contenido, 24px. Entre los campos, 16px.

## Mobile: hoja inferior

- Ancho completo de la pantalla, pegada abajo, con esquinas superiores de **24px**. **Nunca lleva línea de agarre arriba:** se cierra con la X (44px de zona táctil, arriba a la derecha) o tocando el velo.
- Alto máximo de 780px. **La cabecera y las acciones no se mueven; lo que scrollea es el contenido.** Así las acciones siempre están a la vista.
- El pie lleva las acciones, un `borde` arriba de 1px y 24px de margen inferior.
- Los campos van en una sola columna.

## Desplegable con búsqueda

- **Escritorio:** una lista flotante bajo el campo, a su mismo ancho, con una caja de búsqueda arriba y las opciones abajo. La opción resaltada va en `fondo-3` y en 700. La elegida lleva un tilde.
- **Mobile:** el desplegable se convierte en una hoja propia con la búsqueda y la lista. Una lista flotante sobre el teclado no se puede tocar bien.
- Un desplegable sin búsqueda (una lista corta y cerrada) se abre igual, pero sin la caja.

## Botones

- **Las acciones están desde el principio.** Si el modal termina en varias formas de salir (copiar el link, mandarlo por mail, mandarlo por WhatsApp), las tres se ven desde que se abre, deshabilitadas. No hay un paso intermedio de "crear" y después "elegir": el formulario y las acciones viven en la misma pantalla (04/11, "Crear invitación").
- **Mientras falten datos** las acciones quedan en gris (`borde` de fondo y `texto-2` de texto), con `aria-disabled`. No llevan texto de ayuda: los asteriscos de los campos ya dicen qué falta (ver `CampoFormulario`). No cambian de color para avisar: cambian cuando se puede.
- **Con los datos completos** la acción principal pasa a `tipo-2` ("Copiar link") y las alternativas a `papel` con `borde` de 1px, apiladas debajo y con el mismo alto. Una sola principal.
- **Alto:** 52px en escritorio y 48px en mobile. En mobile, con el teclado abierto, bajan a 44px (el mínimo táctil) para que la hoja no quede aplastada.
- **Una acción que se completó** pasa a un tilde con fondo `fondo-3` y un texto en pasado ("Link copiado", "Enviado a …"). Si es reversible, vuelve sola a los 2 segundos. El formulario no se cierra ni se reemplaza.
- **Un vínculo de salida** va centrado y en `enlace`, sin botón. "Crear otra invitación" se quitó (04/11): la invitación se manda desde el mismo formulario.

## Estados

- **Enfocado:** borde `tipo-4` y un anillo suave de `marca-1`.
- **Inválido:** ver `CampoFormulario`. Borde y anillo en `error`, fondo `error-fondo`, ícono y mensaje.
- **Cerrar:** la X, tocar el velo o la tecla Escape cierran el modal. Si hay datos cargados, no se cierra sin avisar (pendiente de definir).

## Tokens

`papel`, `borde`, `fondo-3`, `texto`, `texto-2`, `tipo-2`, `tipo-4`, `enlace`, `error`, `error-fondo`, `ink`, `marca-1`, `radius-md`, `radius-2xl`, `sombra-panel`, y los estilos `titulo-2`, `cuerpo`, `etiqueta` y `legal`.
