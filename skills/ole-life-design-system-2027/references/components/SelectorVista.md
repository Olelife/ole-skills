# SelectorVista

Origen de extracción: Figma, **Selector de vista** [19:261]. Pipeline [20:173] [20:142].

El control para cambiar la presentación de una misma colección entre la vista Tabla y la vista Pipeline.

## Anatomía

- Grupo de dos botones de solo ícono, 38×36 cada uno. [19:261] [158:254]
- Activa: fondo blanco con borde (Secundaria · Chico), ícono negro. [158:254]
- Inactiva: sin fondo (Fantasma · Chico). [158:254]

## Reglas

- En Pipeline, el botón Columnas se apaga. [19:180]
- La tarjeta de Pipeline está descrita en `Tabla.md`. [20:142]

## Accesibilidad

- `role="radiogroup"` con `aria-label` «Vista»; cada botón `role="radio"`, `aria-checked` y `aria-label` «Tabla» / «Pipeline».

## Responsive

En mobile el selector se mantiene; la tabla pasa a tarjetas. [34:460]

## Ejemplo

```tsx
export function SelectorVista({ valor, onChange }: { valor: "tabla" | "pipeline"; onChange: (v: "tabla" | "pipeline") => void }) {
  return (
    <div role="radiogroup" aria-label="Vista" className="ole-vista">
      {(["tabla", "pipeline"] as const).map((v) => (
        <button key={v} type="button" role="radio" aria-checked={v === valor} aria-label={v === "tabla" ? "Tabla" : "Pipeline"}
          className="ole-vista__opcion" onClick={() => onChange(v)}>{v === "tabla" ? "▦" : "▥"}</button>
      ))}
    </div>
  );
}
```

```css
.ole-vista { display: inline-flex; gap: 4px; padding: 4px; border-radius: var(--radius-fantasma-md); background: var(--surface-section); }
.ole-vista__opcion { width: 38px; height: 36px; border: 0; border-radius: var(--radius-fantasma-sm); background: transparent; color: var(--text-primary); }
.ole-vista__opcion[aria-checked="true"] { background: var(--surface-base); border: 1px solid var(--border-default); }
.ole-vista__opcion:focus-visible { outline: none; box-shadow: var(--focus-ring); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--radius-fantasma-md`, `--radius-fantasma-sm`, `--focus-ring`.
