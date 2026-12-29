# SelectorCodigoPais

Origen de extracción: Figma, **Botón de código de país** [38:204], **Lista de códigos de país** [38:205] y **Bandera** [38:187].

El selector de código telefónico que va a la izquierda del campo de teléfono.

## Anatomía

- Botón de 46 px de alto, radio 16, fondo blanco, borde 1 px `#E0E1DC`: bandera de 22×15, código («+52») y chevron. [38:204]
- Lista de 260 px, radio 16, fondo blanco, borde, sombra elevada, alto máximo 280 px con scroll. [38:205]
- Opción: bandera, país y código en negro al 75 %. [38:205]
- Banderas: México, Colombia, Perú, Chile, Argentina, Guatemala, Ecuador, Panamá, Costa Rica, Estados Unidos y España. [38:187]

| País | Código telefónico | Bandera |
|---|---|---|
| México | +52 | `assets/banderas/mx.svg` |
| Colombia | +57 | `assets/banderas/co.svg` |
| Perú | +51 | `assets/banderas/pe.svg` |
| Chile | +56 | `assets/banderas/cl.svg` |
| Argentina | +54 | `assets/banderas/ar.svg` |
| Guatemala | +502 | `assets/banderas/gt.svg` |
| Ecuador | +593 | `assets/banderas/ec.svg` |
| Panamá | +507 | `assets/banderas/pa.svg` |
| Costa Rica | +506 | `assets/banderas/cr.svg` |
| Estados Unidos | +1 | `assets/banderas/us.svg` |
| España | +34 | `assets/banderas/es.svg` |

Las banderas miden 22 × 15 px; en este selector usan radio 4 px. Sus colores son propios de cada bandera y no se usan como colores de interfaz.

## Estados

| Estado | Aspecto |
|---|---|
| Cerrado | borde `#E0E1DC` [38:204] |
| Abierto | borde índigo + anillo `Olé v1/Foco`, chevron hacia arriba [38:204] |
| Opción elegida | fondo `#E8F3FF` [38:205] |

La descripción de la lista dice «radio 14» y «elegida en fondo-2 con tilde» [38:205]; esta skill define radio 16 y la elegida en `#E8F3FF`.

## Reglas

- La bandera representa al país del código telefónico, no al idioma.

## Accesibilidad

- El botón lleva `aria-label` con el país y el código («México, +52») y `aria-expanded`.
- La lista con `role="listbox"`; teclado igual que Desplegable.

## Responsive

Mismo tamaño en mobile; la lista no supera el ancho de la pantalla.

## Ejemplo

```tsx
export function SelectorCodigoPais({ paises, valor, onChange }: {
  paises: { pais: string; codigo: string; bandera: string }[]; valor: string; onChange: (c: string) => void;
}) {
  const [abierto, setAbierto] = React.useState(false);
  const actual = paises.find((p) => p.codigo === valor)!;
  return (
    <div className="ole-pais">
      <button type="button" aria-haspopup="listbox" aria-expanded={abierto} aria-label={`${actual.pais}, ${actual.codigo}`}
        className={`ole-pais__boton ${abierto ? "es-abierto" : ""}`} onClick={() => setAbierto(!abierto)}>
        <img src={actual.bandera} alt="" width={22} height={15} /> {actual.codigo} <span aria-hidden="true">⌄</span>
      </button>
      {abierto && (
        <ul role="listbox" className="ole-pais__lista">
          {paises.map((p) => (
            <li key={p.codigo} role="option" aria-selected={p.codigo === valor} className="ole-pais__opcion"
              onClick={() => { onChange(p.codigo); setAbierto(false); }}>
              <img src={p.bandera} alt="" width={22} height={15} /> <span>{p.pais}</span> <span className="ole-pais__codigo">{p.codigo}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

```css
.ole-pais { position: relative; }
.ole-pais__boton { height: 46px; padding: 0 12px; display: inline-flex; align-items: center; gap: var(--space-8);
  border-radius: var(--radius-block); background: var(--surface-base); border: 1px solid var(--border-default); font: var(--type-body); }
.ole-pais__boton.es-abierto { border-color: var(--border-focus); box-shadow: var(--focus-ring); }
.ole-pais__lista { position: absolute; top: 50px; left: 0; width: 260px; max-height: 280px; overflow: auto; margin: 0; padding: 6px;
  list-style: none; background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-block); box-shadow: var(--shadow-raised); }
.ole-pais__opcion { display: flex; align-items: center; gap: var(--space-8); height: 40px; padding: 0 10px; border-radius: var(--radius-fantasma-md); cursor: pointer; }
.ole-pais__opcion[aria-selected="true"] { background: var(--action-indigo-tint); }
.ole-pais__codigo { margin-left: auto; color: var(--text-secondary); }
```

## Tokens

`--surface-base`, `--border-default`, `--border-focus`, `--focus-ring`, `--action-indigo-tint`, `--radius-block`, `--shadow-raised`.
