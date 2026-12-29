# Toast

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Un aviso breve que confirma el resultado de una acción que la persona acaba de hacer: se guardó o no se pudo guardar. Aparece arriba a la derecha, no interrumpe y se va solo.

Hoy lo usan las 14 pantallas de Comisiones que abren "Editar información bancaria", en escritorio y en mobile, con y sin cuenta bancaria. Está dibujado en el canvas de "New Onboarding flow — Petra": página "[Handoff] Comisiones", frame "Documentación · Toasts de información bancaria", y en la sección "Design system", frame "Design system · Toast".

## Variantes

Dos tipos, cada uno con o sin acción:

- **Éxito.** Círculo `acento` con tilde en `sobre-acento`. Se cierra solo a los 5 segundos.
- **Error.** Círculo `error-fondo` con "!" en `error`. Se cierra solo a los 8 segundos, porque pide una decisión. Normalmente ofrece "Reintentar".

El texto de apoyo es opcional: un toast puede llevar solo el título ("Guardamos tus cambios").

## Medidas y tokens

| Parte | Regla |
|---|---|
| Contenedor | Fondo `ink`, radio 16px, padding 10px arriba, a la derecha y abajo, y 12px a la izquierda, gap 12px. Alto mínimo 60px, ancho máximo 440px. Sombra `0 16px 40px` de `sombra` al 28%. |
| Ícono | Círculo de 32px con un glifo de 16px y trazo de 2,6. |
| Título | 14px/700, interlineado 1,3, blanco. Obligatorio. |
| Apoyo | 12,5px/500, interlineado 1,4, blanco al 70%. Opcional, máximo dos líneas. |
| Acción | Píldora de 36px de alto, padding de 0 14px, fondo blanco al 8% (14% en hover), texto `acento` 13,5px/700. Opcional, una sola. |
| Cerrar | 36×36px, radio 10px, X de 18px en blanco al 60%. En hover, blanco con fondo blanco al 6%. Siempre presente. |
| Foco | Contorno de 2px en `acento`, separado 2px. |

Contraste: blanco sobre `ink` 19,7:1, `acento` sobre `ink` 17,5:1, `error` sobre `error-fondo` 5,7:1. En el tema gris los valores se mantienen.

## Comportamiento

| | Escritorio y tablet | Mobile (≤ 600px) |
|---|---|---|
| Posición | Fijo arriba a la derecha, a 24px de los bordes. | Arriba, a 16px de los bordes y a todo el ancho, para no tapar la hoja inferior ni la barra de navegación. La acción baja a una segunda línea. |
| Capa | Por encima de todo, incluso del velo de un `Modal` (`z-index: 300`). | Igual. |
| Entrada | Se desliza 16px desde la derecha en 320ms con `cubic-bezier(.2,.8,.2,1)`. | Baja 12px desde arriba, con el mismo tiempo y la misma curva. |
| Cierre | Cuando vence el tiempo, con la X o con la acción. | Igual. |
| Uno a la vez | Un toast nuevo reemplaza al anterior: nunca se apilan. | Igual. |
| Con un modal abierto | Éxito: el modal se cierra y aparece el toast. Error: el modal queda abierto con los datos intactos. | Igual, con la hoja inferior. |
| Botón que lo dispara | Mientras espera la respuesta dice "Guardando…", con `aria-busy="true"` y opacidad al 72%. | Igual. |
| Movimiento reducido | Aparece sin animación. | Igual. |

## Reglas

- **Solo para el resultado de una acción.** Confirma algo que la persona acaba de hacer. Un aviso que no viene de una acción (un pago en espera, un documento por vencer) va dentro de la página, no en un toast.
- **Nunca es el único aviso de un error de campo.** Si falla la validación, el error va en el campo: borde, ícono y mensaje (ver `CampoFormulario`). El toast es para fallas al guardar, no para corregir datos.
- **El error no pierde lo escrito.** Si algo falla, el formulario queda abierto con lo que la persona escribió, y el toast ofrece "Reintentar".
- **Una acción como máximo.** Un verbo corto ("Reintentar", "Deshacer", "Ver"), sin enlaces dentro del texto. Lo que necesite más de una acción es un `Modal`.
- **El color vive en la oscuridad.** El toast es `ink` para que el lima se lea. El rojo de error nunca va directo sobre `ink`: va dentro del círculo `error-fondo`.
- **El estado nunca depende solo del color.** Cada tipo tiene su glifo (tilde o "!") y su texto, así que funciona igual en grises.

## Textos

- **Título:** qué pasó, en primera persona del plural y en pasado. "Actualizamos tu información bancaria", "No pudimos guardar los cambios". Sin punto final.
- **Apoyo:** qué significa para la persona o qué puede hacer. "Tus próximas comisiones se depositarán en esta cuenta." "Tus datos no cambiaron. Inténtalo de nuevo en unos minutos."
- **Nunca:** códigos técnicos, culpar a la persona ("Ingresaste mal…"), signos de exclamación ni mayúsculas sostenidas.

## Accesibilidad

- Éxito: `role="status"` y `aria-live="polite"`. Error: `role="alert"`, que se anuncia de inmediato.
- El toast no toma el foco: quien usa el teclado sigue donde estaba. La acción y la X se alcanzan con Tab.
- La X lleva `aria-label="Cerrar aviso"` y los íconos van con `aria-hidden`.

## Código

Las pantallas usan estas clases:

```html
<div class="ole-toast" data-tipo="ok" role="status" aria-live="polite">
  <span class="ole-toast-ic" aria-hidden="true">…tilde…</span>
  <span class="ole-toast-t"><b>Título</b><span>Apoyo</span></span>
  <button type="button" class="ole-toast-x" aria-label="Cerrar aviso">…X…</button>
</div>
<!-- Error: data-tipo="error", role="alert" y, antes de la X,
     <button type="button" class="ole-toast-acc">Reintentar</button> -->
```

```css
.ole-toast{position:fixed;top:24px;right:24px;z-index:300;width:max-content;max-width:min(440px,calc(100% - 48px));min-height:60px;padding:10px 10px 10px 12px;gap:12px;display:flex;align-items:center;border-radius:16px;background:var(--ink);color:#fff;box-shadow:0 16px 40px rgba(24,37,44,.28);animation:oleToast .32s cubic-bezier(.2,.8,.2,1) both}
.ole-toast[data-tipo="ok"] .ole-toast-ic{background:var(--acento);color:var(--sobre-acento)}
.ole-toast[data-tipo="error"] .ole-toast-ic{background:var(--error-fondo);color:var(--error)}
@keyframes oleToast{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
@media (max-width:600px){.ole-toast{top:16px;left:16px;right:16px;width:auto;max-width:none;flex-wrap:wrap}}
@media (prefers-reduced-motion:reduce){.ole-toast{animation:none}}
```

## Tokens

`ink`, `acento`, `sobre-acento`, `error`, `error-fondo`, `sombra`, `radius-full`, y la familia `font-sans`.
