# CodigoQR

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

El código que la persona escanea con su celular para verificar su identidad, y los cuatro estados por los que pasa.

## Los cuatro estados

| Estado | Qué se ve | Por qué existe |
|---|---|---|
| Esperando | El QR con el pulso detrás, "Esperando a que escanees" y un reloj | Sin reloj, un código muerto se ve igual que uno nuevo. |
| Conectado | El QR desaparece y entra un ícono de documento | Si no, la persona se queda mirando un código que ya no sirve. |
| Verificado | Un tilde sobre fondo suave; avanza solo | No hace falta botón. |
| Vencido | El QR atenuado y borroso, con "Generar otro código" | El caso que siempre se olvida. |

## Reglas

- **El QR tiene que ser lo más nítido de la pantalla.** El pulso es tenue a propósito: si le compite, la cámara puede fallar en leerlo.
- **El estado cambia la palabra, no solo la imagen.** El pulso acompaña al texto, no lo sustituye.
- El código mide 214px. Va a la derecha del texto en escritorio.
- **En mobile no hay QR.** Escanear un código desde el celular con el mismo celular es absurdo: ahí se muestra un botón que abre la cámara directo.
- El reloj corre solo mientras el código sirve. Vencido, se detiene.
- Hereda el color del texto: en el tema gris se pinta solo.

## Lo que depende de otra decisión

Los estados "conectado" y "verificado" existen solo si el proveedor avisa al escritorio en vivo. Si no, hay que poner un botón "Ya lo hice". Ver `decisiones-abiertas.md`.

## Tokens

`texto`, `texto-2`, `papel`, `borde`, `malla-linea`, `tipo-2`, `radius-lg`, `radius-md`.
