# BarraEdicion

Fuente: Figma, Cotizador · 08 Edición y carga, **Barra de edición** [42:19].

La barra que avisa que la persona está editando su cotización y ofrece cancelar o guardar.

## Anatomía

- Barra negra, radio 18, con sombra elevada. [42:19]
- Texto «Estás editando tu cotización», Geist Medium 14/19, blanco. [42:19]
- «Cancelar»: botón con borde blanco y texto blanco. [42:19]
- «Guardar cambios»: Botón Principal · fondo oscuro, índigo. [42:19]

## Reglas

- Aparece solo mientras hay una edición en curso.
- «Cancelar» descarta los cambios; «Guardar cambios» los aplica.

## Accesibilidad

- `role="status"` para anunciar el modo edición.
- Los botones con su texto visible.

## Responsive

En mobile la barra ocupa el ancho con 16 px de margen; el texto y los botones pueden apilarse.

## Ejemplo

```tsx
export function BarraEdicion({ onCancelar, onGuardar }: { onCancelar: () => void; onGuardar: () => void }) {
  return (
    <div className="ole-barra-edicion" role="status">
      <span>Estás editando tu cotización</span>
      <div className="ole-barra-edicion__acciones">
        <button className="ole-barra-edicion__cancelar" onClick={onCancelar}>Cancelar</button>
        <button className="ole-boton ole-boton--principal-oscuro ole-boton--chico" onClick={onGuardar}>Guardar cambios</button>
      </div>
    </div>
  );
}
```

```css
.ole-barra-edicion { display: flex; justify-content: space-between; align-items: center; gap: var(--space-16);
  padding: 10px 12px 10px 20px; border-radius: var(--radius-card); background: var(--surface-deep-black);
  color: var(--text-inverse); box-shadow: var(--shadow-raised); font: 500 14px/19px var(--font-sans); }
.ole-barra-edicion__acciones { display: flex; gap: var(--space-8); }
.ole-barra-edicion__cancelar { height: 38px; padding: 0 16px; border-radius: var(--radius-pill);
  background: transparent; border: 1px solid var(--brand-white); color: var(--text-inverse); font: var(--type-label); }
```

## Tokens

`--surface-deep-black`, `--text-inverse`, `--brand-white`, `--action-indigo`, `--radius-card`, `--radius-pill`, `--shadow-raised`.
