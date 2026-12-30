# SelectorSegmentado

Origen de extracción: Figma, **Selector segmentado** [36:32] y selector segmentado en píldora [1290:1598].

Dos o más opciones excluyentes en un mismo riel. Se usa para elegir entre pocas opciones que conviene ver todas a la vez, en un formulario o en un modal (por ejemplo, E-mail / WhatsApp / Copiar link). [45:112]

## Anatomía

- Riel con radio 16 y padding 4; cada opción con radio 12. [36:10]
- Texto Geist Medium 14/19. [36:12]

## Variantes

| Variante | Alto | Riel | Elegida | Sin elegir |
|---|---|---|---|---|
| Formulario | 48 px | `#F6F6F3` | fondo negro, texto blanco | texto negro [36:10] |
| Compacto | 44 px | `#F6F6F3` | fondo negro, texto blanco | texto negro [36:18] |
| Término claro | 48 px | `#F6F6F3` | fondo negro, texto blanco | texto negro [36:24] |
| Término oscuro | 48 px | blanco al 8 % | fondo índigo `#2C90FF`, texto blanco | texto blanco al 75 % [36:28] |

«Término» es la variante para elegir un plazo o término.

## Reglas

- Una sola opción elegida a la vez.
- En filtros no se usa: el único control de selección de los filtros es la Píldora de filtro. [18:84]

## Accesibilidad

- `role="radiogroup"` con `aria-label`; cada opción `role="radio"` con `aria-checked`.
- Flechas para cambiar de opción; foco visible con `Olé v1/Foco`.

## Variante en píldora

Para valores cortos, por ejemplo tres montos: opciones en píldora; la elegida en negro `surface/deep-black` con texto blanco. [1290:1598] [1290:1585]

- Riel arena `#F6F6F3`, radio 999, padding 4; opciones de 44 px. Elegida: negra con texto blanco Geist 700 14/18,2 y sombra `--shadow-portal`. No elegidas: Geist 600 14/18,2 negro 75 %. Etiqueta arriba con `*` en `#9E1543`. [1290:1591] [1290:1594]

## Responsive

Las opciones se reparten el ancho del riel; en mobile el riel ocupa todo el ancho disponible.

## Ejemplo

```tsx
export function SelectorSegmentado({ label, opciones, valor, onChange, variante = "formulario" }: {
  label: string; opciones: string[]; valor: string; onChange: (v: string) => void;
  variante?: "formulario" | "compacto" | "termino-claro" | "termino-oscuro";
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`ole-segmentado ole-segmentado--${variante}`}>
      {opciones.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={o === valor} className="ole-segmentado__opcion" onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}
```

```css
.ole-segmentado { display: flex; gap: 4px; padding: 4px; height: 48px; border-radius: var(--radius-block); background: var(--surface-section); }
.ole-segmentado--compacto { height: 44px; }
.ole-segmentado--termino-oscuro { background: rgba(255,255,255,.08); }
.ole-segmentado__opcion { flex: 1; border: 0; border-radius: var(--radius-fantasma-md); background: transparent;
  font: 500 14px/19px var(--font-sans); color: var(--text-primary); cursor: pointer; }
.ole-segmentado--termino-oscuro .ole-segmentado__opcion { color: var(--text-inverse-body); }
.ole-segmentado__opcion[aria-checked="true"] { background: var(--action-cta); color: var(--action-cta-text); }
.ole-segmentado--termino-oscuro .ole-segmentado__opcion[aria-checked="true"] { background: var(--action-indigo); color: var(--action-indigo-text); }
.ole-segmentado__opcion:focus-visible { outline: none; box-shadow: var(--focus-ring); }
```

## Tokens

`--surface-section`, `--action-cta`, `--action-cta-text`, `--action-indigo`, `--action-indigo-text`, `--radius-block`, `--radius-fantasma-md`, `--focus-ring`.
