# Filtros

Fuente: Figma, Mi cartera · Filtros: **Panel de filtros** [51:1368], filtros aplicados [19:148], **Píldora de filtro** [18:84], chip [18:85] y **Botón de lista** [18:77].

Los controles para filtrar una tabla o un pipeline: el botón que abre el panel, el panel y los filtros aplicados.

## Botón de lista

- Píldora blanca de 46 px. Con filtros activos: borde negro de 2 px y contador negro. Apagado: 40 %. En mobile: 44×44, solo ícono. [18:77] [158:242]

## Píldora de filtro

El único control de selección de los filtros, para selección única o múltiple. 38 px, píldora, borde, texto 13,5/600. Elegida: fondo y borde negros, texto blanco y tilde de 14 px. No se mezcla con casillas, radios ni segmentados. [18:84]

## Panel de filtros

- Escritorio: panel de 420 px a la derecha. Mobile: hoja inferior a todo el ancho, hasta 92 % del alto, esquinas superiores de 24 px y agarradera. [51:1368]
- Los cambios quedan en borrador hasta aplicar. Entra en 280 ms. [51:1368]
- Error de rango: si «Desde» supera a «Hasta», los dos campos pasan a error, debajo dice «El monto “Desde” debe ser menor que “Hasta”.» y el botón principal se apaga como «Revisa los rangos». [51:1368]
- Pie: «Limpiar todo» (Secundaria) y «Ver 4 resultados» (Principal · fondo claro). [51:1368]

## Filtros aplicados

Chips en piedra con el filtro y una × para quitarlo, y «Quitar todos» en `#0A5BC0`. [19:148] [18:85]

## Accesibilidad

- El botón de filtros con `aria-expanded` y `aria-controls`.
- Cada píldora con `aria-pressed`.
- El panel es un `dialog`; el error de rango con `aria-describedby` en los dos campos.

## Responsive

Ver panel. En mobile, el botón de filtros es de solo ícono. [158:242]

## Ejemplo

```tsx
export function Filtros({ activos, onAbrir }: { activos: number; onAbrir: () => void }) {
  return (
    <button type="button" className={`ole-filtros ${activos ? "es-activo" : ""}`} aria-haspopup="dialog" onClick={onAbrir}>
      Filtros {activos > 0 && <span className="ole-filtros__contador">{activos}</span>}
    </button>
  );
}

export function PildoraFiltro({ texto, elegida, onToggle }: { texto: string; elegida: boolean; onToggle: () => void }) {
  return <button type="button" className="ole-pildora" aria-pressed={elegida} onClick={onToggle}>{elegida && "✓ "}{texto}</button>;
}
```

```css
.ole-filtros { height: 46px; padding: 0 18px; display: inline-flex; align-items: center; gap: var(--space-8);
  border-radius: var(--radius-pill); background: var(--surface-base); border: 1px solid var(--border-default); font: var(--type-body-medium); }
.ole-filtros.es-activo { border: 2px solid var(--brand-black); }
.ole-filtros__contador { min-width: 20px; height: 20px; border-radius: 10px; display: grid; place-items: center;
  background: var(--brand-black); color: var(--brand-white); font: var(--type-label); }
.ole-pildora { height: 38px; padding: 0 14px; border-radius: var(--radius-pill); background: var(--surface-base);
  border: 1px solid var(--border-default); font: 600 13.5px/18px var(--font-sans); }
.ole-pildora[aria-pressed="true"] { background: var(--brand-black); border-color: var(--brand-black); color: var(--brand-white); }
.ole-panel-filtros { position: fixed; top: 0; right: 0; bottom: 0; width: 420px; background: var(--surface-base); box-shadow: var(--shadow-raised); }
@media (max-width: 767px) {
  .ole-filtros { width: 44px; height: 44px; padding: 0; }
  .ole-panel-filtros { top: auto; left: 0; width: 100%; max-height: 92vh; border-radius: 24px 24px 0 0; }
}
```

## Tokens

`--surface-base`, `--surface-block`, `--border-default`, `--brand-black`, `--brand-white`, `--text-link`, `--radius-pill`, `--shadow-raised`.
