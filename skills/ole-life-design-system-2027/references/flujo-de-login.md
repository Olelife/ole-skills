# Flujo de acceso: login, contraseña y verificación

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Cómo se arma la entrada al portal de quien llega invitado: escribe su correo, crea su contraseña y verifica la cuenta con un código. Las pantallas están en el canvas, fila "Crear cuenta — alta fidelidad (color)", en escritorio y mobile.

## Las pantallas

| # | Pantalla | Qué pide | Botón |
|---|---|---|---|
| 1 | **Login · inicio** | El correo. Campo vacío con placeholder `nombre@correo.com`. | "Continuar", deshabilitado hasta que hay algo escrito. |
| 2 | **Login · escribiendo** | El mismo campo en foco. | "Continuar" habilitado. |
| 3 | **Crea tu contraseña** | Dos campos (Contraseña y Confirma tu contraseña) y `RequisitosContrasena`. Estados: vacío, escribiendo, completo, falta el número, no coinciden. | "Crear cuenta", deshabilitado hasta cumplir los tres requisitos. |
| 4 | **Verifica tu cuenta** | `CampoCodigo` con el código de 6 dígitos que llegó al correo. Estados: recién enviado, escribiendo, completo, incorrecto, vencido. | "Verificar cuenta" (o "Enviar código nuevo" si venció). |
| 5 | **¡Tu cuenta fue creada!** | Nada: confirma y lleva al inicio en 3 segundos. | "Ir a mi inicio". |

Debajo del correo, en "Crea tu contraseña", va "Para mariano.zarate@gmail.com · Cambiar", que vuelve al login.

## Escritorio

- Dos columnas: el formulario a la izquierda (padding 52/56/44/104, ancho máximo 384px) sobre el gradiente de página, y la foto a la derecha con un velo `velo-1` suave desde el borde.
- Arriba, el logo de 235px en `marca-logo` y debajo el `ChipInvitacion`. Al pie, "¿Ya tienes cuenta? Inicia sesión" y el `SelectorIdioma`.
- El título va en `titulo-1` (30px) con el gradiente tipográfico aplicado al bloque.

## Mobile

- Arriba la foto (199px de alto), limpia, con un velo `velo-2` suave abajo. **El logo y el chip van fuera de la foto**, en una fila arriba del contenido, con 32px de aire bajo la foto y 28px hasta la volanta.
- El título en `titulo-2` (26px). El botón al pie, siempre píldora.
- Entre el texto legal ("Al continuar aceptas los Términos…") y "¿Ya tienes cuenta?" van 32px.

### El teclado

- Se muestra el teclado del sistema **solo cuando hay un campo en foco**. Una pantalla con teclado tiene siempre un campo en el estado foco; una sin campo activo no lleva teclado.
- Teclado de letras para correo y contraseña (la tecla de acción dice "Siguiente", o "Listo" en el último campo); teclado numérico para el código.
- **Al abrirse, el contenido sube exactamente el alto de la foto**: la foto sale de la pantalla y arriba queda el logo, con el campo activo visible por encima del teclado.
- Completo, cuenta creada, código incorrecto y código vencido no llevan teclado: ahí el siguiente paso es un botón o el campo no se puede editar.

## Recuperar la contraseña

Para quien ya tiene cuenta y no recuerda su contraseña. Se llega desde "¿Olvidaste tu contraseña?" en el login. Las pantallas están en el canvas, página "[WIP] Recupero de contraseña", en escritorio y mobile. Usa los mismos componentes que el alta (`CampoFormulario`, `CampoCodigo`, `RequisitosContrasena`), sin piezas nuevas.

| # | Pantalla | Qué pide | Botón |
|---|---|---|---|
| 1 | **¿Olvidaste tu contraseña?** | El correo o el usuario, con la misma etiqueta del login. Estados: vacío y escribiendo. | "Enviar código", deshabilitado hasta que hay algo escrito. |
| 2 | **Revisa tu correo** | `CampoCodigo` con el código de 6 dígitos. Recién enviado, con "El código vence en 10:00 min." | "Verificar código", deshabilitado hasta completar las seis casillas. Debajo, "Reenviar en 0:45" (inerte) y "¿Otro correo? Cámbialo". |
| 3 | **Código incorrecto** | El mismo campo en estado inválido, con un solo mensaje. | "Verificar código". Debajo, "reenvía el código". |
| 4 | **Código vencido** | Las seis casillas deshabilitadas y el mensaje con ícono de reloj, no en rojo. | "Enviar código nuevo". |
| 5 | **Crea tu nueva contraseña** | Dos campos (Nueva contraseña y Confirma tu nueva contraseña) y `RequisitosContrasena`. | "Cambiar contraseña", deshabilitado hasta cumplir los tres requisitos. |
| 6 | **Nueva contraseña, completo** | Los tres requisitos cumplidos. | "Cambiar contraseña", habilitado. |
| 7 | **¡Cambiaste tu contraseña!** | Nada. | "Iniciar sesión". |

Decisiones del flujo:

- **Es un código y no un link.** Mismo mecanismo que verificar la cuenta: el asesor ya sabe qué hacer y no depende de abrir el correo en el mismo dispositivo.
- **La pantalla no dice si la cuenta existe.** "Si mariano.zarate@gmail.com está asociado a una cuenta, te enviamos un código…" se muestra igual exista o no. Por eso no hay un estado "correo no registrado" en este flujo, a diferencia del login.
- **El correo que se escribió viaja con la persona.** En el paso 5 va "Para mariano.zarate@gmail.com · Cambiar", como en "Crea tu contraseña".
- **Termina en el login, no en el inicio.** Cambiar la contraseña no inicia sesión: el último paso lleva al login. No hay cuenta regresiva.
- **El pie dice "¿Ya la recordaste? Inicia sesión"** en lugar de "¿Aún no tienes cuenta?".
- **El teclado sigue las reglas de arriba.** Letras en el paso 1 (con "Listo") y en el 5 (con "Siguiente"), numérico en el 2. Los pasos 3, 4, 6 y 7 no llevan teclado.

## Versión sobre oscuro (exploración)

Hay una variante del login de escritorio con el panel del formulario en `ink`: la malla animada detrás (nodos que derivan, uno de cada cinco en lima que late, ondas desde un nodo), un halo `marca-1` difuminado y uno `marca-2` abajo. Sobre oscuro: logo y título en blanco, volanta en `acento`, campos y chips en vidrio, y "Continuar" en lima con `sombra-cta`. Con reducir movimiento, todo queda quieto. Todavía no reemplaza a la versión clara (ver decisiones abiertas).

## Pendientes del flujo

- "Iniciar sesión" para quien ya tiene cuenta no está diseñado.
- El cambio de idioma solo se muestra: elegir otro idioma no cambia la pantalla.
- El error de servidor (correo ya registrado, sin conexión) no está diseñado.
- **Recupero:** falta el correo con el código (hoy solo existe el del alta), el límite de códigos pedidos y qué pasa con las sesiones abiertas al cambiar la contraseña. Ver decisiones abiertas.
- El "¿Olvidaste tu contraseña?" de las pantallas de login todavía no enlaza al recupero.
