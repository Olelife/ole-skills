# El flujo de invitación con QR

Fuente: Figma, Guías 04 · Flujos [1099:596]; componente `Modal` [10:2] y `CodigoQR` [22:87].

Cómo un asesor o una agencia comparte un QR para que otras personas se registren en la red de Olé. Es una sola pieza: el modal **Invita a nuevos asesores**, en escritorio y en mobile, con el patrón `components/Modal.md`.

## Qué muestra

- De quién es el QR: una píldora lo dice («QR de Carlos Méndez»).
- El QR, en negro sobre blanco y sin logo en el centro. 200 px en escritorio, 220 px en mobile. Debajo, «Únete como asesor».
- Tres acciones, en este orden: **Descargar QR** (Principal · fondo claro), **Enviar por WhatsApp** y **Copiar QR** (Secundaria). [135:116]
- Al pie: «Este QR no vence: puedes compartirlo siempre.»

El QR es fijo, sin vencimiento y no dinámico.

## Qué hace cada acción

- **Descargar QR** guarda la imagen. El botón pasa a «QR descargado».
- **Enviar por WhatsApp** abre WhatsApp con un mensaje y el link. El botón pasa a «Abrimos WhatsApp».
- **Copiar QR** copia la imagen. El botón pasa a «QR copiado» y vuelve a los 2 segundos.
- Si el navegador no deja copiar, el botón se marca en `ui/error` y debajo dice: «Tu navegador no permitió copiar. Descarga el QR y compártelo.»

## Decisiones del flujo

- Sin «CNSF»: el portal internacional no nombra al regulador de México.
- «Asesor», no «agente».
- Descargar es la acción principal: es la que siempre funciona.
- El nivel de comisión no se muestra.

## Lo que todavía no se sabe

- Si el nivel «máximo posible» es el del sistema o el del asesor que invita.
- Cómo se invalida un QR filtrado.
- Quién puede ver el QR de otro asesor.
- A qué pantalla lleva el QR.
- El texto del mensaje de WhatsApp.
- Idiomas del modal (ES / EN / PT).

No confundir con la verificación de identidad con QR (`components/CodigoQR.md`), que sí vence. [22:87]
