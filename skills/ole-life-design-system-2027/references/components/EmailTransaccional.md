# EmailTransaccional

Fuente: Figma, Emails · Variante C · Editorial [153:345], sección [1099:592].

El correo transaccional de Olé (verificación, contraseña, invitaciones). Un correo no lee variables CSS: los valores van escritos en línea.

## Anatomía

- Contenedor de 600 px, radio 24, sobre fondo arena. [153:345]
- Encabezado blanco con el logo Black de 72×36,3 px y una línea de acento índigo de 48×4 px. [153:345]
- Volanta en mayúsculas («VERIFICACIÓN»). [153:345]
- Título en Editorial Today (H3, 60 px). Mientras Editorial Today no esté disponible en el cliente de correo, se usa Geist. [153:345]
- Cuerpo en Geist. [153:345]
- Caja de código con el código en Geist Mono 40 px («482719»), cuando corresponde. [153:345]
- CTA negro en píldora («Crear contraseña») y, debajo, el link alternativo en texto. [153:345]
- Aviso en piedra y texto legal. [153:345]
- Pie: «CONOCE TODO LO QUE OLÉ LIFE TIENE PARA TI», píldora www.olelife.com, redes en círculos, ayuda y legales. [153:345]

## Reglas

- Se usa la variante Editorial; otras variantes del archivo no son la vigente.
- El CTA dice qué pasa.
- El copy es español neutro con tú.

## Accesibilidad

- Texto real, no imágenes de texto.
- El logo con texto alternativo «Olé».
- Contraste: texto negro sobre blanco; sobre el pie oscuro, texto blanco.

## Responsive

El contenedor de 600 px se adapta al ancho del cliente; en mobile, padding lateral de 24 px.

## Ejemplo

```html
<table role="presentation" width="600" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:24px;font-family:Geist,Arial,sans-serif;color:#000000;">
  <tr><td style="padding:32px;">
    <img src="https://…/ole-logo-black.png" alt="Olé" width="72" height="36">
    <div style="width:48px;height:4px;background:#2C90FF;margin:24px 0;"></div>
    <p style="font-size:12px;letter-spacing:1px;text-transform:uppercase;margin:0 0 8px;">Verificación</p>
    <h1 style="font-family:'Editorial Today',Geist,Arial,sans-serif;font-weight:600;font-size:60px;line-height:1.05;margin:0 0 16px;">Crea tu contraseña</h1>
    <p style="font-size:15px;line-height:20px;">Usa este código para verificar tu cuenta.</p>
    <p style="font-family:'Geist Mono',monospace;font-size:40px;background:#F6F6F3;border-radius:16px;padding:16px;text-align:center;">482719</p>
    <a href="{{link}}" style="display:inline-block;background:#000000;color:#ffffff;border-radius:999px;padding:16px 30px;text-decoration:none;font-weight:500;">Crear contraseña</a>
  </td></tr>
</table>
```

## Tokens (valores en línea)

`#FFFFFF`, `#F6F6F3`, `#2C90FF`, `#000000`, radio 24, radio 999.

## Colores anteriores

El correo anterior al rebranding usaba el azul de enlace `#7FB0FF`, que ya no se usa: los enlaces van en `#0A5BC0` (`text/link`).
