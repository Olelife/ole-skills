# Desplegable

Fuente: Figma, **Botón de desplegable** [37:26], **Lista desplegable** [37:96] y **Opción de lista** [37:39].

El campo que abre una lista de opciones para elegir una. Se usa cuando hay varias opciones y conviene ocultarlas hasta que la persona las necesite (por ejemplo, «Selecciona un país»).

## Anatomía

- Botón de 48 px de alto, radio 16, fondo blanco, borde 1 px `#E0E1DC`, padding horizontal 14, texto Geist Regular 15/20 y chevron a la derecha. [37:7]
- Lista del mismo ancho que el botón, radio 16, fondo blanco, borde, sombra elevada, padding 6 y alto máximo de seis opciones con scroll. [37:96]
- Opción de 40 px, radio 12, Geist Medium 14/19. [37:39] [37:31]
- Con búsqueda: campo con lupa arriba, «Buscar por nombre»; sin resultados, «Sin coincidencias». [37:96] [37:85]

## Estados del botón

| Estado | Aspecto |
|---|---|
| Cerrado | borde `#E0E1DC`, valor elegido [37:7] |
| Abierto | borde índigo + anillo `Olé v1/Foco`, chevron hacia arriba [37:13] |
| Placeholder | texto en negro al 60 % («Selecciona un país») [37:20] |
| Error | fondo `#FDEEF3`, borde `#C41E56` [37:23] |
| Tema oscuro | sobre una caja oscura, fondo blanco [37:26] |

## Estados de la opción

- Hover: fondo `#F6F6F3`. [37:34]
- Elegida: fondo negro, texto blanco y tilde. [37:37]
- La descripción de Opción de lista dice «elegida en fondo-2» [37:39]; el componente dibujado la muestra en negro. Manda el componente.

## Reglas

- La lista se mantiene clara aunque se abra sobre la caja oscura. [37:96]
- Entra con un pop de 160 ms. [37:96]

## Accesibilidad

- `role="combobox"` con `aria-expanded`, `aria-controls` y `aria-haspopup="listbox"`; la lista con `role="listbox"` y cada opción con `role="option"` y `aria-selected`.
- Teclado: flechas para moverse, Enter para elegir, Esc para cerrar.
- El error se acompaña de mensaje, no solo de color.

## Responsive

Sin variante mobile propia en Figma; en mobile la lista ocupa el ancho del campo.

## Ejemplo

```tsx
export function Desplegable({ label, opciones, valor, onChange, error }: {
  label: string; opciones: string[]; valor?: string; onChange: (v: string) => void; error?: string;
}) {
  const [abierto, setAbierto] = React.useState(false);
  return (
    <div className="ole-desplegable">
      <span className="ole-campo__etiqueta">{label}</span>
      <button type="button" role="combobox" aria-expanded={abierto} aria-haspopup="listbox"
        className={`ole-desplegable__boton ${abierto ? "es-abierto" : ""} ${error ? "es-error" : ""}`}
        onClick={() => setAbierto(!abierto)}>
        <span className={valor ? "" : "es-placeholder"}>{valor ?? "Selecciona un país"}</span>
        <span aria-hidden="true">⌄</span>
      </button>
      {abierto && (
        <ul role="listbox" className="ole-desplegable__lista">
          {opciones.map((o) => (
            <li key={o} role="option" aria-selected={o === valor} className="ole-desplegable__opcion"
              onClick={() => { onChange(o); setAbierto(false); }}>{o}</li>
          ))}
        </ul>
      )}
      {error && <p className="ole-campo__msg es-error">{error}</p>}
    </div>
  );
}
```

```css
.ole-desplegable { position: relative; display: grid; gap: 7px; }
.ole-desplegable__boton { height: 48px; padding: 0 14px; display: flex; justify-content: space-between; align-items: center;
  border-radius: var(--radius-block); background: var(--surface-base); border: 1px solid var(--border-default);
  font: var(--type-body); color: var(--text-primary); }
.ole-desplegable__boton .es-placeholder { color: var(--text-secondary); }
.ole-desplegable__boton.es-abierto { border-color: var(--border-focus); box-shadow: var(--focus-ring); }
.ole-desplegable__boton.es-error { background: var(--ui-error-bg); border-color: var(--ui-error); }
.ole-desplegable__lista { position: absolute; top: 100%; left: 0; right: 0; z-index: 10; margin: 4px 0 0; padding: 6px;
  list-style: none; max-height: 252px; overflow: auto; background: var(--surface-base);
  border: 1px solid var(--border-default); border-radius: var(--radius-block); box-shadow: var(--shadow-raised);
  animation: ole-pop 160ms ease-out; }
.ole-desplegable__opcion { height: 40px; display: flex; align-items: center; padding: 0 12px; border-radius: var(--radius-fantasma-md);
  font: 500 14px/19px var(--font-sans); cursor: pointer; }
.ole-desplegable__opcion:hover { background: var(--surface-section); }
.ole-desplegable__opcion[aria-selected="true"] { background: var(--action-cta); color: var(--action-cta-text); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--border-focus`, `--focus-ring`, `--ui-error`, `--ui-error-bg`, `--action-cta`, `--radius-block`, `--radius-fantasma-md`, `--shadow-raised`.
