# TarjetaIncentivo

Fuente: Figma, Incentivos: **Tarjeta de incentivo** [30:95], **Marcador de meta** [23:9] y **Booster** [182:171]. Las exploraciones [409:293], [428:231] y [447:830] no son finales.

La tarjeta de un incentivo con sus metas y el avance del asesor.

## Anatomía

- Tarjeta de 360 px de ancho, radio 16, fondo blanco, borde. [30:95]
- Foto de 168 px con velo; encima, el booster, la volanta y el título en blanco. [30:95]
- «Llevas acumulando» y el chip «Meta 1 de 5». [30:95]
- Barra de progreso con degradado de `#1F0B38` a `#2C90FF`, con un marcador por meta ubicado por monto. [30:95]

## Variantes

- Metas: 5 o 3. [30:95]

## Marcador de meta

| Estado | Aspecto |
|---|---|
| Alcanzada | círculo negro con tilde blanco [23:9] |
| Siguiente | blanco, aro negro y halo de 3 px índigo, con el número [23:9] |
| Pendiente | blanco, aro `#E0E1DC`, número en negro al 75 % [23:9] |

Marcadores de 18 px. [30:95]

## Booster

Destacado: menta. Oscuro: ciruela. [182:171]

## Reglas

- Toda la tarjeta es el enlace al detalle: sin flecha ni botones. En hover sube 2 px y pasa a sombra elevada; con movimiento reducido no se mueve. [30:95]
- Foto de 168 px con velo de negro del 0 % (hasta el 30 % del alto) al 78 % abajo; nunca texto sobre la foto sin velo. Encima, tipo y periodo («Viaje · 01/Jul – 31/Dic») y nombre de hasta dos líneas. [30:95]
- Chip de estado en palabras: «Meta N de M», «En curso», «Próximo», «Ganado», «Finalizado». [30:95]
- Booster: «Booster ×N · hasta dd/Mmm». Sin booster no hay píldora ni espacio reservado. [182:171]
- Grilla de 2 columnas con 24 px de separación y mínimo de 330 px por tarjeta; 1 columna en mobile. Todas las tarjetas de una fila miden lo mismo. [30:95]
- No mezclar con la tarjeta de acceso: esa lleva foto de 104 px. [30:95]
- La descripción del componente todavía nombra tokens anteriores (ink, acento, tipo-2, tipo-5); los colores vigentes son los de `tokens.css`.

## Accesibilidad

- La barra con `role="progressbar"`, `aria-valuenow`, `aria-valuemin` y `aria-valuemax`.
- El estado de cada meta en texto oculto.

## Responsive

En mobile la tarjeta ocupa el ancho disponible.

## Ejemplo

```tsx
export function TarjetaIncentivo({ foto, titulo, acumulado, metaActual, metas }: {
  foto: string; titulo: string; acumulado: string; metaActual: number; metas: number;
}) {
  return (
    <article className="ole-incentivo">
      <div className="ole-incentivo__foto" style={{ backgroundImage: `url(${foto})` }}>
        <h3>{titulo}</h3>
      </div>
      <div className="ole-incentivo__cuerpo">
        <span>Llevas acumulando</span><strong>{acumulado}</strong>
        <span className="ole-incentivo__chip">Meta {metaActual} de {metas}</span>
        <div className="ole-incentivo__barra" role="progressbar" aria-valuenow={metaActual} aria-valuemin={0} aria-valuemax={metas}>
          {Array.from({ length: metas }, (_, i) => (
            <span key={i} className={`ole-incentivo__meta ${i + 1 < metaActual ? "alcanzada" : i + 1 === metaActual ? "siguiente" : ""}`}>{i + 1}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
```

```css
.ole-incentivo { width: 360px; max-width: 100%; overflow: hidden; background: var(--surface-base);
  border: 1px solid var(--border-default); border-radius: var(--radius-block); }
.ole-incentivo__foto { height: 168px; padding: var(--space-16); display: flex; align-items: flex-end; background-size: cover;
  color: var(--text-inverse); background-color: var(--brand-plum); }
.ole-incentivo__foto h3 { margin: 0; font: var(--type-card-title); }
.ole-incentivo__cuerpo { padding: var(--space-16); display: grid; gap: 6px; font: var(--type-small); }
.ole-incentivo__chip { justify-self: start; padding: 4px 10px; border-radius: var(--radius-pill); background: var(--surface-section); font: var(--type-label); }
.ole-incentivo__barra { position: relative; display: flex; justify-content: space-between; align-items: center; height: 8px; margin-top: 12px;
  border-radius: 4px; background: linear-gradient(90deg, #1f0b38, var(--brand-indigo)); }
.ole-incentivo__meta { width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-base);
  border: 1px solid var(--border-default); font: 600 10px/1 var(--font-sans); }
.ole-incentivo__meta.alcanzada { background: var(--brand-black); color: var(--brand-white); border-color: var(--brand-black); }
.ole-incentivo__meta.siguiente { border-color: var(--brand-black); box-shadow: 0 0 0 3px rgba(44,144,255,.22); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--brand-indigo`, `--brand-black`, `--brand-plum`, `--radius-block`, `--radius-pill`.
