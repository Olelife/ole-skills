# Flujo de acceso: login, contraseña y verificación

Fuente: Figma, Guías 04 · Flujos [1099:596], pantallas del flujo de acceso [54:11] a [54:20]. Componentes: `CampoFormulario`, `CampoCodigo`, `RequisitosContrasena`, `ChipInvitacion`, `SelectorIdioma`.

Cómo se arma la entrada al portal de quien llega invitado: escribe su correo, crea su contraseña y verifica la cuenta con un código.

## Las pantallas

| # | Pantalla | Qué pide | Botón |
|---|---|---|---|
| 1 | Login · inicio | El correo, con placeholder `nombre@correo.com`. [54:11] | «Continuar», no disponible hasta que hay algo escrito. |
| 2 | Login · escribiendo | El mismo campo en foco. | «Continuar» habilitado. |
| 3 | Crea tu contraseña | Contraseña y Confirma tu contraseña, con `RequisitosContrasena`. [54:12] | «Crear cuenta», no disponible hasta cumplir los requisitos. |
| 4 | Verifica tu cuenta | `CampoCodigo` con el código de 6 dígitos. [54:13] | «Verificar cuenta», o «Enviar código nuevo» si venció. |
| 5 | ¡Tu cuenta fue creada! | Nada: confirma y lleva al inicio. | «Ir a mi inicio». |

Debajo del correo, en «Crea tu contraseña», va «Para … · Cambiar», que vuelve al login. [54:12]

## Escritorio

- Dos columnas: el formulario a la izquierda (ancho máximo 384 px) y la foto a la derecha. [54:18]
- Arriba, el logo Black y debajo el `ChipInvitacion`. Al pie, «¿Ya tienes cuenta? Inicia sesión» y el `SelectorIdioma`. [54:18]
- El botón principal es negro (Principal · fondo claro). [135:130]

## Mobile

- Arriba la foto; el logo y el chip van fuera de la foto, arriba del contenido. [54:19]
- El botón al pie, en píldora.

### El teclado

- Se muestra solo cuando hay un campo en foco. [54:20]
- Teclado de letras para correo y contraseña; numérico para el código. [54:20]
- Al abrirse, el contenido sube el alto de la foto y el campo activo queda visible. [54:20]

## Recuperar la contraseña

Usa los mismos componentes que el alta, sin piezas nuevas.

| # | Pantalla | Qué pide | Botón |
|---|---|---|---|
| 1 | ¿Olvidaste tu contraseña? | El correo o el usuario. | «Enviar código» |
| 2 | Revisa tu correo | `CampoCodigo`; «El código vence en 10:00 min.» | «Verificar código»; «Reenviar en 0:45» en espera [135:151] |
| 3 | Código incorrecto | Casillas en estado incorrecto y un solo mensaje. [6:45] | «Verificar código» |
| 4 | Código vencido | Casillas deshabilitadas y el mensaje de vencido, no en rojo. [6:60] | «Enviar código nuevo» |
| 5 | Crea tu nueva contraseña | Dos campos y `RequisitosContrasena`. | «Cambiar contraseña» |
| 6 | ¡Cambiaste tu contraseña! | Nada. | «Iniciar sesión» |

Decisiones del flujo:

- Es un código y no un link.
- La pantalla no dice si la cuenta existe.
- Termina en el login, no en el inicio.

## Pendientes

- Si se valida que la contraseña nueva no sea igual a la anterior, falta definir cómo se muestra. [54:143]
- Las banderas del selector de idioma representan países, no idiomas. [54:135]
- La versión del login sobre oscuro con malla animada es anterior al rebranding y no tiene fuente en el Figma vigente.
