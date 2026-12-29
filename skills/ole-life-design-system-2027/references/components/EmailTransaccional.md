# EmailTransaccional

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La plantilla de los correos que el portal envía al asesor: códigos de verificación (OTP), invitaciones, accesos a equipo, recuperación de contraseña y usuario. Todos comparten la misma estructura, así que un correo nuevo se arma cambiando el contenido del cuerpo, no el marco.

La guía completa vive en el canvas, en el frame "Documentación · Maquetación de mailings" (página Mails). Los ejemplos están en los frames "Email · Recupero de contraseña", "Email OTP" (opción 2, marca fuerte), "Email invitación", "Email invitación · equipo administrativo" y "Email · Olvidé mi usuario".

## Estructura

1. **Contenedor:** 600px en escritorio y 375px en móvil. Fondo exterior `fondo-1` (#e3e6f3) en claro y `ink` (#070b12) en oscuro, con 32px de aire arriba del header (16px a los lados en móvil).
2. **Header ink:** fondo `ink` (#070b12) en claro y `ink-alto` (#141b2b) en oscuro, radio 20px arriba, padding 36 / 40 / 40px (36 / 24 / 40px en móvil).
   - Logo blanco de Olé Life (`Marca/ole-logo.webp`), 150 × 37px.
   - Volanta en `acento` (#d9ff96): 10,5px / 12px, 700, mayúsculas, tracking 0,16em. Ej.: "Verificación", "Invitación", "Recuperar contraseña".
   - Título blanco: 26px / 30px, 700, tracking −0,03em (24px en móvil).
   - Opcional: ícono de 56px en un círculo lima al 12% con borde lima al 45% (escudo, candado o usuario), o el avatar de quien invita (círculo lima de 28px con iniciales).
3. **Cuerpo:** fondo `papel` (#fff) en claro y `ink-sidebar` (#0d1422) en oscuro, **sin radio abajo** (se une al pie sin corte), mismo padding que el header.
   - Saludo: "Hola, {{params.FIRSTNAME}}:" en 16px / 24px, 600, `texto`.
   - Texto principal: 15px / 24px, `texto-2`. El nombre de quien invita va en 600.
   - Botón principal: uno solo por correo. Pastilla de 48px, radio 999px, 15px en 700. Claro: fondo `texto` (#0a0e16), texto blanco. Oscuro: fondo `acento`, texto `sobre-acento`. En móvil va a todo el ancho.
   - Enlace de respaldo debajo del botón: 12–12,5px, `texto-2`, con el enlace en `enlace` (#0565c5; #7fb0ff en oscuro). Ej.: "¿El botón no funciona? Abre el enlace aquí".
   - Recuadros: código OTP en un borde de 1px `borde` y radio 14px (monoespaciada de 42px, tracking 14px; 36px en móvil). Avisos en un panel `fondo-1` (#e3e6f3; #141b2b en oscuro) de radio 12px, padding 16 / 20px, 13px / 20px, con la primera frase en negrita `texto`.
   - Disclaimer del enlace: 12px, `texto-2`, centrado y separado por una línea de 1px `borde`. Ej.: "Por seguridad, este enlace vence en 72 horas y solo puede usarse una vez."
4. **Pie:** fondo `fondo-2` (#eff3f1) en claro y el fondo exterior (#070b12) en oscuro, centrado, padding 36 / 40 / 40px (36 / 24 / 40px en móvil). En orden:
   - Volanta en `volanta` (#3f4a9e; #a9b4ee en oscuro): "Conoce todo lo que Olé Life tiene para ti" (10px / 12px, 700, tracking 0,14em).
   - Botón secundario "www.example.com": 48px, borde 1px #c9cde0, fondo blanco, 17px en 700 (oscuro: fondo #141b2b, borde #263047, texto blanco).
   - Redes sociales (ver abajo), 20px debajo del botón.
   - "¿Necesitas ayuda? Escríbenos" en 12px / 18px, `texto-2`, con el enlace en `enlace` 600.
   - Texto legal obligatorio y copyright en 11,5px / 17px, `texto-2`.

## Texto legal obligatorio

Va debajo de "¿Necesitas ayuda? Escríbenos" en todos los mailings nuevos, seguido de una línea en blanco y "© 2026 Olé Life. Todos los derechos reservados.":

> Este mensaje y los archivos contenidos en esta transmisión son información confidencial destinada únicamente a ti. Si recibiste este mensaje por error o no eres la persona a quien está dirigido, te informamos que está estrictamente prohibido divulgar, distribuir o copiar esta comunicación. En ese caso, te pedimos que notifiques al remitente y elimines toda la información. Gracias.

Reemplaza al texto anterior ("Recibiste este correo porque…"). Los correos ya publicados se actualizan cuando se vuelvan a editar.

## Redes sociales

Cinco íconos circulares de 36px, separados 10px, en este orden. Claro: fondo blanco, borde 1px #c9cde0, ícono #0a0e16. Oscuro: fondo #141b2b, borde #263047, ícono blanco. Cada uno con texto alternativo "Olé Life en [red]".

| Red | Enlace |
|---|---|
| Facebook | perfil público |
| Instagram | perfil público |
| X | perfil público |
| YouTube | perfil público |
| LinkedIn | perfil público |

## Modo oscuro

Se diseña con valores fijos para ambos modos (los clientes de correo no leen tokens). En oscuro, el header pasa a `ink-alto`, el cuerpo a `ink-sidebar`, los textos secundarios a #aab0c4, las líneas a #263047, los enlaces a #7fb0ff y el botón principal a lima.

## Copy

- Español neutro con tú, sentence case, sin emoji y sin mayúsculas sostenidas fuera de las volantas.
- Un solo llamado a la acción por correo, con verbo + objeto ("Crear contraseña", "Aceptar invitación"); nunca "Clic aquí". No se repite el mismo verbo en el texto, el botón, el respaldo y el aviso.
- Asunto de hasta 50 caracteres, con el dato principal ("Tu código de verificación de Olé Life", "{{params.INVITER_NAME}} te dio acceso a su equipo en Olé Life"), y un preheader que lo complemente.

## Variables

Siempre en MAYÚSCULAS y con guion bajo entre palabras: `{{params.FIRSTNAME}}`, `{{params.INVITER_NAME}}`, `{{params.CREATE_PASSWORD_LINK}}`, `{{params.OTP_CODE}}`. Cada variable se documenta como `PARAMETRO` / qué devuelve (ej.: `FIRSTNAME` / Devuelve el nombre del destinatario) y define qué pasa si falta el dato (sin nombre, el saludo queda "Hola:"). El enlace de baja es `{{ unsubscribe }}` (lo genera Brevo).

## Para producción

- HTML en tablas de 600px con estilos en línea; botones con versión VML para Outlook; una media query para móvil (≤ 620px: padding de 24px, título de 24px, botón a todo el ancho).
- El logo y los íconos de redes se suben a la biblioteca de imágenes de Brevo; los íconos van en PNG de 72 × 72px (se muestran a 36px), porque muchos clientes no muestran SVG. No se usan imágenes del canvas.
- Sin textos dentro de imágenes, sin JavaScript ni formularios.
- Plus Jakarta Sans con Helvetica y Arial como respaldo.
- Antes de enviar, probar en Gmail, Outlook y Apple Mail, en claro y oscuro.
