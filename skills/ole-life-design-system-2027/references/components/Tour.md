# Tour

Origen de extracción: Figma, Popups · 03 Tour, **Tarjeta de tour** [21:115].

El recorrido guiado de una pantalla. **Máximo siete paradas.** [21:115]

## Anatomía

- Tarjeta blanca, radio 20, padding 22, sombra elevada. [21:115]
- Volanta «PASO 3 DE 7» y, a la derecha, «Omitir tour». [21:115]
- Título en Geist Medium 26/32; texto en Geist Regular 14/19, negro al 75 %. [21:115]
- Progreso en puntos: vistas en índigo, actual en negro alargado, pendientes en `#E0E1DC`. [21:115]
- «Atrás» (Secundaria) y «Siguiente» (Principal · fondo claro). En la última parada, «Entendido». [21:115]

## Variantes

| Variante | Medida | Botones |
|---|---|---|
| Escritorio | popover de 372 px con flecha de 14 px, a 22 px del foco | 46 px [21:115] |
| Mobile | 343 px, a 16 px de cada lado, del lado contrario al foco | 48 px [21:115] |
| Bienvenida | 460 px, centrada, sin foco: «Te mostramos tu portal», «Empezar tour», «Ahora no» | — [21:115] |

## Reglas

- Un tour no depende de cuánto contenido hay: mientras dura, se agrega espacio al final de la pantalla para que cada parada quede en su lugar, y se quita al cerrarlo.
- «Omitir tour» está siempre disponible.

## Accesibilidad

- `role="dialog"` con `aria-labelledby` al título; el foco pasa a la tarjeta en cada parada.
- El progreso se dice en texto («Paso 3 de 7»).
- Esc omite el tour.

## Responsive

Ver variantes. [21:115]

## Ejemplo

```tsx
export function Tour({ paso, total, titulo, texto, onAtras, onSiguiente, onOmitir }: {
  paso: number; total: number; titulo: string; texto: string; onAtras: () => void; onSiguiente: () => void; onOmitir: () => void;
}) {
  const ultimo = paso === total;
  return (
    <div role="dialog" aria-labelledby="tour-titulo" className="ole-tour">
      <div className="ole-tour__fila"><span>PASO {paso} DE {total}</span><button type="button" onClick={onOmitir}>Omitir tour</button></div>
      <h2 id="tour-titulo">{titulo}</h2>
      <p>{texto}</p>
      <div className="ole-tour__puntos" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => <span key={i} className={i + 1 < paso ? "visto" : i + 1 === paso ? "actual" : ""} />)}
      </div>
      <div className="ole-tour__acciones">
        {paso > 1 && <button className="ole-boton ole-boton--secundaria ole-boton--mediano" onClick={onAtras}>Atrás</button>}
        <button className="ole-boton ole-boton--principal-claro ole-boton--mediano" onClick={onSiguiente}>{ultimo ? "Entendido" : "Siguiente"}</button>
      </div>
    </div>
  );
}
```

```css
.ole-tour { width: 372px; padding: 22px; background: var(--surface-base); border-radius: var(--radius-panel); box-shadow: var(--shadow-raised); }
.ole-tour__fila { display: flex; justify-content: space-between; font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-secondary); }
.ole-tour__fila button { border: 0; background: none; font: var(--type-label); color: var(--text-link); }
.ole-tour h2 { margin: 12px 0 8px; font: 500 26px/32px var(--font-sans); }
.ole-tour p { margin: 0 0 16px; font: var(--type-small); color: var(--text-secondary); }
.ole-tour__puntos { display: flex; gap: 6px; }
.ole-tour__puntos span { width: 6px; height: 6px; border-radius: 3px; background: var(--border-default); }
.ole-tour__puntos .visto { background: var(--brand-indigo); }
.ole-tour__puntos .actual { width: 22px; background: var(--brand-black); }
.ole-tour__acciones { display: flex; justify-content: flex-end; gap: var(--space-8); margin-top: 16px; }
@media (max-width: 767px) { .ole-tour { width: calc(100% - 32px); } }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-indigo`, `--brand-black`, `--text-link`, `--radius-panel`, `--shadow-raised`.
