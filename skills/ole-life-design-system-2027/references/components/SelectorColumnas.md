# SelectorColumnas

Origen de extracción: Figma, **Menú de columnas** [19:180] y **Opción de columna** [19:179].

El menú para mostrar u ocultar columnas de la tabla.

## Anatomía

- Se abre debajo del botón Columnas: mínimo 220 px, radio 16, sombra elevada. [19:180]
- Opción de 44 px, casilla de 18 px y el nombre. [19:179]

## Estados de la opción

| Estado | Aspecto |
|---|---|
| Marcada | casilla negra con tilde blanco [19:179] |
| Sin marcar | casilla blanca con borde [19:179] |
| Fija | la columna que identifica la fila, marcada y atenuada al 40 %, no se puede desmarcar [19:179] |

## Comportamiento

- Es un [Popover](Popover.md): flota fuera del flujo y abrirlo no cambia el alto del encabezado de la tabla. Abre y cierra con fade + escala (`--motion-base`).
- En las pantallas del portal el popover mide 292 px, radio 12 (`--radius-popover`), sombra `--shadow-popover`, opciones de 34 px y casilla índigo [683:12939] (ver «Pendientes de decisión»).

## Reglas

- Marcar o desmarcar cambia la tabla al instante y el menú sigue abierto. [19:180]
- Las columnas mantienen su orden fijo. [19:180]
- La columna de acciones (⋮) no aparece. [19:180]
- En Pipeline el botón se apaga; en mobile no existe. [19:180]

## Accesibilidad

- El botón con `aria-haspopup="true"` y `aria-expanded`.
- Cada opción es un `checkbox` con su nombre; la fija con `disabled`.

## Responsive

Solo escritorio. [19:180]

## Ejemplo

```tsx
export function SelectorColumnas({ columnas, onToggle }: { columnas: { id: string; nombre: string; visible: boolean; fija?: boolean }[]; onToggle: (id: string) => void }) {
  return (
    <ul className="ole-columnas" aria-label="Columnas">
      {columnas.map((c) => (
        <li key={c.id} className={c.fija ? "es-fija" : ""}>
          <label><input type="checkbox" checked={c.visible} disabled={c.fija} onChange={() => onToggle(c.id)} /> {c.nombre}</label>
        </li>
      ))}
    </ul>
  );
}
```

```css
.ole-columnas { min-width: 220px; margin: 0; padding: 6px; list-style: none; background: var(--surface-base);
  border: 1px solid var(--border-default); border-radius: var(--radius-block); box-shadow: var(--shadow-raised); }
.ole-columnas li { height: 44px; display: flex; align-items: center; padding: 0 12px; font: var(--type-small); }
.ole-columnas li.es-fija { opacity: .4; }
.ole-columnas input { width: 18px; height: 18px; accent-color: var(--brand-black); }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-black`, `--radius-block`, `--shadow-raised`, `--type-small`.
