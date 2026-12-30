# SelectorIdioma

Origen de extracción: Figma, Navegación · 04 Selector de idioma, **Selector de idioma** [10:186], **Menú de idiomas** [10:187], compacto [51:296] y **Lista de idiomas · compacta** [51:303].

El selector para cambiar el idioma del portal (ES / EN / PT).

## Anatomía

- Píldora de 40 px con bandera, nombre del idioma y chevron. [10:186]
- Banderas de 22 × 15 px con radio 3 px: Español usa `assets/banderas/es.svg`, English `assets/banderas/us.svg` y Português `assets/banderas/br.svg`. [10:187]
- Menú de idiomas con radio 16, que se abre hacia arriba; el actual con fondo `#E8F3FF` y tilde. [10:187]
- Compacto: solo el código («ES») con chevron. [51:296]
- Lista compacta: cada idioma escrito en su propio idioma; el activo en negrita con tilde. [51:303]

## Reglas

- Pendiente: las banderas representan países, no idiomas; falta definir si se mantienen. [54:135]
- En una página sin menú, puede ir al pie. [54:18]

## Accesibilidad

- `aria-label` «Idioma», `aria-haspopup="listbox"` y `aria-expanded`.
- Cada opción con `lang` del idioma que nombra.

## Responsive

Normal en escritorio; compacto en espacios chicos y en mobile.

## Ejemplo

```tsx
const idiomas = [{ code: "es", nombre: "Español" }, { code: "en", nombre: "English" }, { code: "pt", nombre: "Português" }];

export function SelectorIdioma({ valor, onChange, compacto }: { valor: string; onChange: (c: string) => void; compacto?: boolean }) {
  const [abierto, setAbierto] = React.useState(false);
  const actual = idiomas.find((i) => i.code === valor)!;
  return (
    <div className="ole-idioma">
      <button type="button" aria-label="Idioma" aria-haspopup="listbox" aria-expanded={abierto} className="ole-idioma__boton" onClick={() => setAbierto(!abierto)}>
        {compacto ? actual.code.toUpperCase() : actual.nombre} <span aria-hidden="true">⌄</span>
      </button>
      {abierto && (
        <ul role="listbox" className="ole-idioma__menu">
          {idiomas.map((i) => (
            <li key={i.code} role="option" lang={i.code} aria-selected={i.code === valor} onClick={() => { onChange(i.code); setAbierto(false); }}>{i.nombre}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

```css
.ole-idioma { position: relative; display: inline-block; }
.ole-idioma__boton { height: 40px; padding: 0 14px; display: inline-flex; align-items: center; gap: var(--space-8);
  border-radius: var(--radius-pill); background: var(--surface-base); border: 1px solid var(--border-default); font: var(--type-label); }
.ole-idioma__menu { position: absolute; bottom: 44px; right: 0; margin: 0; padding: 6px; list-style: none; min-width: 160px;
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-block); box-shadow: var(--shadow-raised); }
.ole-idioma__menu li { height: 40px; display: flex; align-items: center; padding: 0 12px; border-radius: var(--radius-fantasma-md); cursor: pointer; }
.ole-idioma__menu li[aria-selected="true"] { background: var(--action-indigo-tint); }
```

## Tokens

`--surface-base`, `--border-default`, `--action-indigo-tint`, `--radius-pill`, `--radius-block`, `--shadow-raised`, `--type-label`.
