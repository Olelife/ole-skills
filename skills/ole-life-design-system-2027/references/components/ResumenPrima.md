# ResumenPrima

Fuente: Figma, Cotizador · 06 Resumen de prima: **Resumen de prima** [41:323], **Caja de prima** [41:299], **Fila de desglose** [41:322] y **Barra de prima · Mobile** [41:375].

El panel lateral del cotizador con la prima a pagar, el desglose y las acciones para iniciar la solicitud.

## Anatomía

- Panel de 380 px, radio 20, fondo blanco, borde 1 px `#E0E1DC`. [41:323]
- **Caja de prima**: fondo negro con radial ciruela `#3B1D66`, radio 16; volanta «PRIMA A PAGAR», monto en Geist 600 40 px blanco y el desplegable de frecuencia (mensual, anual). [41:299]
- **Fila de desglose**: concepto a la izquierda y monto a la derecha. [41:322]
- Acciones: «Iniciar solicitud →» (Principal · fondo claro) e «Iniciar solicitud por chat» (Secundaria). [41:323]

## Variantes

- **Escritorio**: panel lateral fijo. [41:323]
- **Barra de prima · Mobile**: barra negra fija abajo, con radio superior 20, que muestra la prima y el botón para continuar; al tocarla se expande el desglose. [41:375]

## Reglas

- El monto es el dato más grande del panel.
- Sobre la caja oscura, el desplegable y su lista se mantienen claros. [37:96]

## Accesibilidad

- El monto con su etiqueta («Prima a pagar») y la frecuencia elegida.
- En mobile, la barra expandible es un `button` con `aria-expanded`.

## Responsive

Panel lateral en escritorio; barra inferior en mobile. [41:375]

## Ejemplo

```tsx
export function ResumenPrima({ prima, frecuencia, desglose }: { prima: string; frecuencia: string; desglose: { concepto: string; monto: string }[] }) {
  return (
    <aside className="ole-prima" aria-label="Resumen de prima">
      <div className="ole-prima__caja">
        <span className="ole-prima__volanta">PRIMA A PAGAR</span>
        <strong className="ole-prima__monto">{prima}</strong>
        <button type="button" className="ole-prima__frecuencia">{frecuencia} ⌄</button>
      </div>
      <dl className="ole-prima__desglose">
        {desglose.map((f) => <div key={f.concepto}><dt>{f.concepto}</dt><dd>{f.monto}</dd></div>)}
      </dl>
      <button className="ole-boton ole-boton--principal-claro ole-boton--grande">Iniciar solicitud →</button>
      <button className="ole-boton ole-boton--secundaria ole-boton--grande">Iniciar solicitud por chat</button>
    </aside>
  );
}
```

```css
.ole-prima { width: 380px; padding: var(--space-16); display: grid; gap: var(--space-12);
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-panel); }
.ole-prima__caja { display: grid; gap: var(--space-8); padding: var(--space-24); border-radius: var(--radius-block);
  background: radial-gradient(circle at 80% 0%, #3b1d66, var(--surface-deep-black) 70%); color: var(--text-inverse); }
.ole-prima__volanta { font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-inverse-secondary); }
.ole-prima__monto { font: 600 40px/1.1 var(--font-sans); }
.ole-prima__frecuencia { justify-self: start; border-radius: var(--radius-pill); background: var(--surface-base); color: var(--text-primary); border: 0; padding: 6px 12px; }
.ole-prima__desglose div { display: flex; justify-content: space-between; font: var(--type-small); }
.ole-prima__desglose dd { margin: 0; font-weight: 500; }
```

## Tokens

`--surface-base`, `--surface-deep-black`, `--border-default`, `--radius-panel`, `--radius-block`, `--text-inverse`, `--type-eyebrow`.
