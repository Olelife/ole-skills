# CargaRedireccion

Fuente: Figma, Cotizador · 08 Edición y carga, **Carga de redirección** [42:32].

La pantalla de espera mientras el sistema lleva a la persona de la cotización a la solicitud.

## Anatomía

- Tarjeta de 440 px, radio 20, fondo blanco, sombra elevada. [42:32]
- Spinner de 56 px: aro `#E0E1DC` con arcos negro e índigo. [42:32]
- Título «Te estamos llevando a la solicitud». [42:32]
- Chip de contexto en arena `#F6F6F3` con el número de cotización. [42:32]

## Reglas

- No lleva botones: la pantalla avanza sola.
- El texto dice a dónde se va.

## Accesibilidad

- `role="status"` con `aria-live="polite"`.
- Con movimiento reducido, el spinner queda quieto y el texto se mantiene.

## Responsive

En mobile la tarjeta ocupa el ancho con 16 px de margen.

## Ejemplo

```tsx
export function CargaRedireccion({ contexto }: { contexto: string }) {
  return (
    <div className="ole-carga" role="status" aria-live="polite">
      <span className="ole-carga__spinner" aria-hidden="true" />
      <p className="ole-carga__titulo">Te estamos llevando a la solicitud</p>
      <span className="ole-carga__contexto">{contexto}</span>
    </div>
  );
}
```

```css
.ole-carga { width: 440px; max-width: calc(100% - 32px); padding: var(--space-32); display: grid; justify-items: center; gap: var(--space-16);
  background: var(--surface-base); border-radius: var(--radius-panel); box-shadow: var(--shadow-raised); }
.ole-carga__spinner { width: 56px; height: 56px; border-radius: 50%; border: 4px solid var(--border-default);
  border-top-color: var(--brand-black); border-right-color: var(--brand-indigo); animation: ole-girar 900ms linear infinite; }
.ole-carga__titulo { margin: 0; font: 500 18px/24px var(--font-sans); }
.ole-carga__contexto { padding: 4px 12px; border-radius: var(--radius-pill); background: var(--surface-section); font: var(--type-label); }
@media (prefers-reduced-motion: reduce) { .ole-carga__spinner { animation: none; } }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--brand-black`, `--brand-indigo`, `--radius-panel`, `--radius-pill`, `--shadow-raised`.
