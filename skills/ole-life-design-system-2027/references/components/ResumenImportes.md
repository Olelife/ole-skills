# ResumenImportes

Origen de extracción: Figma, **Resumen de importes** [41:323], **Caja de importe** [41:299], **Fila de desglose** [41:322] y **Barra de importe · Mobile** [41:375].

El panel lateral que muestra un importe principal, su desglose y las acciones para continuar. Se usa antes de confirmar una operación que tiene un total.

## Anatomía

- Panel de 380 px, radio 20, fondo blanco, borde 1 px `#E0E1DC`. [41:323]
- **Caja de importe**: fondo negro con radial ciruela `#3B1D66`, radio 16; volanta con el nombre del importe, monto en Geist 600 40 px blanco y, si corresponde, el desplegable de frecuencia (mensual, anual). [41:299]
- **Fila de desglose**: concepto a la izquierda y monto a la derecha. [41:322]
- Acciones: una principal y, si hace falta, una secundaria. [41:323]

## Variantes

- **Escritorio**: panel lateral fijo. [41:323]
- **Barra de importe · Mobile**: barra negra fija abajo, con radio superior 20, que muestra el importe y el botón para continuar; al tocarla se expande el desglose. [41:375]

## Reglas

- El monto es el dato más grande del panel.
- Sobre la caja oscura, el desplegable y su lista se mantienen claros. [37:96]

## Accesibilidad

- El monto con su etiqueta y la frecuencia elegida.
- En mobile, la barra expandible es un `button` con `aria-expanded`.

## Responsive

Panel lateral en escritorio; barra inferior en mobile. [41:375]

## Ejemplo

```tsx
export function ResumenImportes({ monto, frecuencia, desglose }: { monto: string; frecuencia: string; desglose: { concepto: string; monto: string }[] }) {
  return (
    <aside className="ole-resumen-importes" aria-label="Resumen de importes">
      <div className="ole-resumen-importes__caja">
        <span className="ole-resumen-importes__volanta">TOTAL A PAGAR</span>
        <strong className="ole-resumen-importes__monto">{monto}</strong>
        <button type="button" className="ole-resumen-importes__frecuencia">{frecuencia} ⌄</button>
      </div>
      <dl className="ole-resumen-importes__desglose">
        {desglose.map((f) => <div key={f.concepto}><dt>{f.concepto}</dt><dd>{f.monto}</dd></div>)}
      </dl>
      <button className="ole-boton ole-boton--principal-claro ole-boton--grande">Continuar →</button>
      <button className="ole-boton ole-boton--secundaria ole-boton--grande">Guardar más tarde</button>
    </aside>
  );
}
```

```css
.ole-resumen-importes { width: 380px; padding: var(--space-16); display: grid; gap: var(--space-12);
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-panel); }
.ole-resumen-importes__caja { display: grid; gap: var(--space-8); padding: var(--space-24); border-radius: var(--radius-block);
  background: radial-gradient(circle at 80% 0%, #3b1d66, var(--surface-deep-black) 70%); color: var(--text-inverse); }
.ole-resumen-importes__volanta { font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-inverse-secondary); }
.ole-resumen-importes__monto { font: 600 40px/1.1 var(--font-sans); }
.ole-resumen-importes__frecuencia { justify-self: start; border-radius: var(--radius-pill); background: var(--surface-base); color: var(--text-primary); border: 0; padding: 6px 12px; }
.ole-resumen-importes__desglose div { display: flex; justify-content: space-between; font: var(--type-small); }
.ole-resumen-importes__desglose dd { margin: 0; font-weight: 500; }
```

## Tokens

`--surface-base`, `--surface-deep-black`, `--border-default`, `--radius-panel`, `--radius-block`, `--text-inverse`, `--type-eyebrow`.
