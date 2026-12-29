# MenuMobile

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La navegación principal del portal en mobile: una barra fija abajo con las cuatro secciones más usadas y "Más", que abre una hoja con las secciones que no están en la barra, el usuario y "Cerrar sesión".

Es obligatorio: toda pantalla nueva del portal en mobile lleva esta barra y esta hoja. No hay menú superior ni menú hamburguesa. Las reglas que valen para escritorio y mobile están en `navegacion.md`; la versión de escritorio es `MenuLateral`.

Está documentado en el canvas, en su propio frame: "Menú mobile · barra inferior y hoja Más (documentación)". Hay dos pantallas que lo usan con su comportamiento completo: "Mobile-ConContrato" y "Mobile-SinContrato".

## La barra inferior

- Tiene cinco posiciones, con Cotizar al centro, destacado en un botón redondo.
- **Con contrato:** Inicio · Cartera · Cotizar · Comisiones · Más. Un punto azul en "Más" avisa que hay novedades adentro.
- **Sin contrato:** Inicio · Academia · Cotizar · Tu alta · Más. Cartera y Comisiones están bloqueadas, así que la barra no las muestra: **nunca hay una sección bloqueada en la barra**. Cotizar lleva la etiqueta "Práctica". "Tu alta" es un anillo de 24px con el avance ("1/4") en `tipo-4`.
- **Ítem activo:** ícono y texto en `texto`, en 700, y el trazo del ícono pasa de 1,8 a 2,1. Con la hoja abierta, "Más" también se marca como activo.
- Los íconos son los del menú de escritorio, en 22px. Cartera es el maletín, igual que en escritorio.
- La barra queda fija abajo en todas las pantallas y el contenido se desplaza por detrás. El contenido lleva un margen inferior para que la barra no tape nada.

## La hoja "Más"

- Sube desde abajo en 280ms, sobre la misma superficie `ink` del menú de escritorio, con un velo que oscurece la pantalla. Arriba lleva solo la X, a la derecha: sin título y sin línea de agarre (en mobile ningún modal la lleva).
- **La hoja no repite la barra.** Muestra solo las secciones que no están abajo y, al final, separado por una línea, "Cerrar sesión".
- **Con contrato:** el usuario arriba, Mi agencia, Incentivos y Academia, y "Cerrar sesión". Si la página actual es una de esas, lleva el mismo estilo activo que en escritorio: fondo blanco al 8%, más la barra y el ícono en lima.
- **Sin contrato:** el usuario y el grupo "Al terminar tu alta" (Mi Agencia, Cartera, Comisiones, Incentivos), con candado a la derecha, sin navegación y la nota "Se habilitan cuando firmes tu contrato". Al final, "Cerrar sesión". Inicio, Academia, Cotizar y "Tu alta" ya están en la barra, así que no se repiten.
- **Se cierra** con la X, tocando el velo o con Escape.
- **Al elegir una sección**, la hoja se cierra y se navega. Tocar un ítem bloqueado no cierra la hoja. "Cerrar sesión" cierra la hoja y la sesión.

| Elemento | Con contrato | Sin contrato |
|---|---|---|
| Barra inferior | Inicio · Cartera · Cotizar · Comisiones · Más | Inicio · Academia · Cotizar (Práctica) · Tu alta · Más |
| "Tu alta" | No aplica. | En la barra, un anillo de 24px con "1/4". No se repite en "Más". |
| Hoja "Más" | Usuario, Mi agencia, Incentivos, Academia y "Cerrar sesión". | Usuario, "Al terminar tu alta" con candados y la nota, y "Cerrar sesión". |
| Ítem activo | En la barra, `texto` en 700. En la hoja, el estilo activo de escritorio. | Igual. |

**Al firmar el contrato**, la barra cambia Academia y Tu alta por Cartera y Comisiones, y la hoja pasa a la variante completa.

## Medidas

- Barra: fija con `left: 0; right: 0; bottom: 0`, padding de 10 / 6 / 26px (el inferior deja aire para el indicador de inicio del teléfono).
- Cada destino tiene al menos 48px de alto de toque.
- La hoja va sobre el velo y la barra queda debajo. Orden de capas: barra 20, velo 30, hoja 31.
- El margen inferior del contenido es de 120px.

## Accesibilidad

- La barra es un `nav` con nombre ("Navegación principal"). El destino actual lleva `aria-current="page"`.
- "Más" usa `aria-haspopup="dialog"` y `aria-expanded`.
- La hoja es un `dialog` modal (`aria-modal="true"`, con `aria-label="Menú"`, porque no tiene título visible). Recibe el foco al abrirse y lo devuelve a "Más" al cerrarse.
- El anillo de "Tu alta" se anuncia como "Tu alta: paso 1 de 4. Continuar".
- Los ítems bloqueados llevan `aria-disabled="true"`, y su nombre explica cuándo se habilitan.

## Tokens

`ink`, `ink-sidebar`, `ink-bajo`, `ink-alto`, `acento`, `sobre-acento`, `marca-1`, `marca-2`, `papel`, `borde`, `texto`, `texto-2`, `tipo-4`.
