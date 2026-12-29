# CampoCodigo

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Las seis casillas donde la persona escribe el código que le llegó por correo para verificar su cuenta.

## Anatomía

- Etiqueta "Código de verificación" arriba (`etiqueta`), siempre visible.
- Seis `<input inputmode="numeric" maxlength="1">` en una grilla de seis columnas iguales con 8px de separación, cada uno con su `aria-label` ("Dígito 1" … "Dígito 6").
- Cada casilla mide 56px de alto en escritorio y 50 en mobile, `radius-md`, el dígito centrado en 22px (20 en mobile) y peso 700.
- Debajo, en `cuerpo-chico` y `texto-2`: "El código vence en 10:00 min."

## Estados

| Estado | Cómo se ve |
|---|---|
| **Recién enviado** | Todas vacías con placeholder "0" en `placeholder`. La primera en foco (`foco` + `sombra-foco`). Arriba, un aviso: "Código enviado. Revisa tu bandeja de entrada." |
| **Escribiendo** | Las completas en `borde` con su dígito; la siguiente en foco; el resto vacías con "0". |
| **Completo** | Las seis con dígito, ninguna en foco. El botón "Verificar cuenta" se habilita. |
| **Incorrecto** | Las seis en el estado inválido de `CampoFormulario` (borde y anillo `error`, fondo `error-fondo`) y un solo mensaje para el grupo: "El código no es correcto. Revísalo e inténtalo de nuevo." |
| **Vencido** | Las seis deshabilitadas (borde punteado `marca-2`) y el mensaje "Este código venció. Pide uno nuevo para activar tu cuenta." en `texto`, con ícono de reloj. **No va en rojo**: "Vencido" todavía no tiene color (ver decisiones abiertas). La acción pasa a "Enviar código nuevo". |

## Reglas

- En mobile el teclado es el numérico del sistema y aparece solo en recién enviado y escribiendo.
- El reenvío pasa por la variante inerte del botón ("Reenviar en 0:45") hasta que termina la cuenta regresiva.
- El mensaje de error es uno solo para las seis casillas, con `aria-describedby` en cada una.

## Tokens

`papel`, `borde`, `texto`, `texto-2`, `placeholder`, `foco`, `error`, `error-fondo`, `marca-2`, `radius-md`, `sombra-foco`, `sombra-error`.
