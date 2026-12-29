# CampoMonto

Fuente: Figma, Cotizador · 01 Selector segmentado, **Campo de monto** [36:63].

El campo para elegir un monto con botones de disminuir y aumentar, por ejemplo el valor asegurado.

## Anatomía

- Etiqueta arriba, Geist Medium 12/16. [36:63]
- Fila de 48 px: botón «−» de 48×48, campo central y botón «+» de 48×48, con 8 px de separación. [36:63]
- Campo central: radio 16, fondo blanco, borde 1 px `#E0E1DC`, prefijo «US$» y valor Geist Medium 15/20. [36:63]
- Botones: cuadrados con borde, equivalentes a Botón Secundaria · solo ícono Mediano. [158:278]
- Ayuda debajo: «Mín. US$ 100,000 · Máx. US$ 10,000,000». [36:63]

## Estados

| Estado | Aspecto |
|---|---|
| Default | borde `#E0E1DC`, ayuda con mínimo y máximo [36:63] |
| Foco | borde índigo + anillo `Olé v1/Foco` [36:63] |
| Error | fondo `#FDEEF3`, borde `#C41E56`, mensaje «El valor debe estar entre US$ 100,000 y US$ 10,000,000.» [36:63] |

## Reglas

- El mensaje de error repite el rango permitido.
- Los botones cambian el monto de a un paso; el paso no está definido en el Figma.

## Accesibilidad

- Los botones llevan `aria-label` «Disminuir monto» y «Aumentar monto». [158:278]
- El campo con `inputmode="decimal"` y etiqueta asociada.
- El mensaje de error con `aria-describedby`.

## Responsive

Sin variante mobile propia; la fila ocupa el ancho disponible.

## Ejemplo

```tsx
export function CampoMonto({ id, label, valor, onChange, error }: { id: string; label: string; valor: number; onChange: (v: number) => void; error?: string }) {
  return (
    <div className="ole-monto">
      <label htmlFor={id} className="ole-campo__etiqueta">{label}</label>
      <div className="ole-monto__fila">
        <button type="button" aria-label="Disminuir monto" className="ole-monto__paso" onClick={() => onChange(valor - 1)}>−</button>
        <div className={`ole-monto__campo ${error ? "es-error" : ""}`}>
          <span>US$</span>
          <input id={id} inputMode="decimal" value={valor.toLocaleString("en-US")} aria-invalid={!!error}
            aria-describedby={`${id}-ayuda`} onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "")))} />
        </div>
        <button type="button" aria-label="Aumentar monto" className="ole-monto__paso" onClick={() => onChange(valor + 1)}>+</button>
      </div>
      <p id={`${id}-ayuda`} className={`ole-campo__msg ${error ? "es-error" : ""}`}>
        {error ?? "Mín. US$ 100,000 · Máx. US$ 10,000,000"}
      </p>
    </div>
  );
}
```

```css
.ole-monto { display: grid; gap: 7px; }
.ole-monto__fila { display: flex; gap: var(--space-8); }
.ole-monto__paso { width: 48px; height: 48px; border-radius: var(--radius-block); border: 1px solid var(--border-default);
  background: var(--surface-base); font: var(--type-body-medium); cursor: pointer; }
.ole-monto__campo { flex: 1; height: 48px; display: flex; align-items: center; gap: 6px; padding: 0 14px;
  border-radius: var(--radius-block); background: var(--surface-base); border: 1px solid var(--border-default); font: var(--type-body-medium); }
.ole-monto__campo:focus-within { border-color: var(--border-focus); box-shadow: var(--focus-ring); }
.ole-monto__campo.es-error { background: var(--ui-error-bg); border-color: var(--ui-error); }
.ole-monto__campo input { border: 0; outline: 0; background: transparent; font: inherit; width: 100%; }
```

## Tokens

`--surface-base`, `--border-default`, `--border-focus`, `--focus-ring`, `--ui-error`, `--ui-error-bg`, `--radius-block`, `--type-body-medium`.
