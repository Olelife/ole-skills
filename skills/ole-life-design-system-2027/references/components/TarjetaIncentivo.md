# TarjetaIncentivo

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La card de un incentivo en las listas de Incentivos: qué se puede ganar, cuánto lleva la persona y qué le falta para la próxima meta.

Se usa en la vista asesor, en "Mis incentivos" de la vista agencia y en sus versiones mobile. Está dibujada en el canvas, página "[Handoff] Incentivos", con su documentación en el frame "6 · Reglas de diseño de la card de incentivo".

## Estructura

De arriba abajo:

1. **Foto de 168px** con un velo de `ink`. Arriba a la izquierda, la píldora de booster si la hay. Abajo, sobre el velo, el tipo y el periodo y el nombre del incentivo.
2. **Cuerpo**, con 18px de padding arriba y 20px a los lados y abajo, y 16px entre bloques:
   - lo acumulado (etiqueta y valor) con el chip de estado a la derecha;
   - la barra de metas con un marcador por meta;
   - debajo de cada marcador, el monto y el premio.

No lleva flecha ni botones: **toda la card es el enlace al detalle**.

## Medidas y tokens

| Parte | Regla |
|---|---|
| Contenedor | `papel`, `borde` de 1px, `radius-lg`, `sombra-tarjeta`, overflow oculto. Hover: sube 2px y pasa a `sombra-panel` (200ms). |
| Foto | 168px de alto, `object-fit: cover`, `object-position: 50% 40%`, fondo `fondo-1` mientras carga. |
| Velo | Gradiente de `ink` de 0% (hasta el 30% del alto) a 78% abajo. |
| Booster | Píldora de 26px, `radius-full`, fondo `ink`, texto `acento` 12px/700, rayo de 13px; a 16px del borde superior e izquierdo. |
| Tipo y periodo | `volanta-chica`, tracking 0,14em, blanco al 82%: "Viaje · 01/Jul – 31/Dic". |
| Nombre | 20px/700, interlineado 1,15, tracking −0,02em, blanco; máximo dos líneas. A 18px de los lados y 14px del borde inferior de la foto. |
| Acumulado | Etiqueta en `etiqueta` / `texto-2`; valor en 22px/700 / `texto`, sin cortar. |
| Chip de estado | 28px, `radius-full`, aro de 1px en `borde`, 12px/700, `texto`. |
| Barra | Pista de 6px en `fondo-1`; relleno de `tipo-2` a `tipo-5` hasta el valor actual. |
| Marcadores | 18px, uno por meta y ubicado por monto. Alcanzada: `tipo-2` con tilde blanco. Siguiente: `papel`, aro de 1px en `texto` y halo de 3px de `marca-1` al 22%, con el número. Pendiente: `papel`, aro en `borde`, número en `texto-2`. |
| Metas y premios | Alineados a la derecha bajo cada marcador. Monto 11px/600 en `texto-2` ("US$ 25K"). Premio 11px/700: `texto` si la meta está alcanzada o es la siguiente, `texto-2` si no. |

## Reglas

- **El lima solo vive en la píldora de booster, sobre `ink`.** Es la única excepción a "las tarjetas no usan ni oscuro ni lima" y se sostiene porque la píldora es una superficie oscura propia. No se pinta nada más en lima.
- **Nunca texto sobre la foto sin el velo.** El velo es lo que garantiza el contraste del blanco sobre cualquier foto.
- **El booster se resume en una línea:** "Booster ×N · hasta dd/Mmm". Fechas, condiciones y estados (activo, muy pronto, finalizado) van en el detalle. Sin booster no hay píldora ni espacio reservado.
- **El periodo se escribe dd/Mmm – dd/Mmm.** El año va solo en el detalle.
- **La etiqueta del acumulado depende de la métrica:** prima ("Llevas acumulando" / "Acumulaste"), pólizas ("Llevas" / "Vendiste"), persistencia ("Persistencia actual" / "final"), subasesores ("Calificaron").
- **El chip dice el estado en palabras:** "Meta N de M", "En curso", "Próximo", "Ganado" (con tilde) o "Finalizado". Nunca solo un color.
- **Premios cortos**, de una o dos palabras ("2 cupos", "US$ 500", "ROYAL"). Si no entra, se resume y el detalle lo explica.
- **En la grilla:** dos columnas con 24px de separación y un mínimo de 330px por card; una columna en mobile. Todas las cards miden lo mismo hasta la barra.
- **En el tema gris** la foto va con `filter: grayscale(1)`.
- **No se mezcla con `TarjetaAcceso`:** esa no usa oscuro ni lima y su foto mide 104px.

## Tokens

`papel`, `borde`, `ink`, `acento`, `texto`, `texto-2`, `fondo-1`, `tipo-2`, `tipo-5`, `marca-1`, `radius-lg`, `radius-full`, `sombra-tarjeta`, `sombra-panel`, y los estilos `volanta-chica` y `etiqueta`.
