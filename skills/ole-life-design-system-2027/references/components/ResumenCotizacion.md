# ResumenCotizacion

Fuente: Figma, Cotizador · 09 Resumen de cotización, **Resumen de cotización** [44:3].

El resumen de solo lectura de la cotización del cliente.

## Anatomía

- Tarjeta blanca, radio 16, borde 1 px `#E0E1DC`. [44:3]
- Encabezado «Resumen de tu cotización» con «Editar cotización» (Secundaria con lápiz). [44:3]
- Asegurado con avatar e iniciales. [44:3]
- Cobertura principal destacada: escudo, valor asegurado y prima base a la derecha. [44:3]
- Lista de coberturas adicionales agregadas, con su prima o «Incluida». [44:3]

## Reglas

- Es de solo lectura; para cambiar algo se usa «Editar cotización», que activa la Barra de edición. [42:19]
- La descripción del componente menciona «radial marca-1 → fondo-1 → acento» y «gradiente tipográfico» [44:3], nombres anteriores al rebranding; los colores vigentes salen de `tokens.css`.

## Accesibilidad

- Secciones con encabezado; las listas de coberturas como `<ul>`.
- «Editar cotización» con texto visible.

## Responsive

En mobile las secciones se apilan y la prima base pasa debajo del valor asegurado.

## Ejemplo

```tsx
export function ResumenCotizacion({ asegurado, principal, adicionales, onEditar }: {
  asegurado: string; principal: { nombre: string; valor: string; prima: string };
  adicionales: { nombre: string; prima: string }[]; onEditar: () => void;
}) {
  return (
    <section className="ole-resumen-cot" aria-labelledby="resumen-titulo">
      <header>
        <h2 id="resumen-titulo">Resumen de tu cotización</h2>
        <button className="ole-boton ole-boton--secundaria ole-boton--chico" onClick={onEditar}>✎ Editar cotización</button>
      </header>
      <p className="ole-resumen-cot__asegurado">{asegurado}</p>
      <div className="ole-resumen-cot__principal">
        <h3>{principal.nombre}</h3><span>{principal.valor}</span><strong>{principal.prima}</strong>
      </div>
      <ul>{adicionales.map((a) => <li key={a.nombre}><span>{a.nombre}</span><span>{a.prima}</span></li>)}</ul>
    </section>
  );
}
```

```css
.ole-resumen-cot { padding: var(--space-24); background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-block); }
.ole-resumen-cot header { display: flex; justify-content: space-between; align-items: center; }
.ole-resumen-cot h2 { margin: 0; font: var(--type-card-title); }
.ole-resumen-cot__principal { display: flex; gap: var(--space-16); align-items: center; padding: var(--space-16);
  border-radius: var(--radius-block); background: var(--surface-section); }
.ole-resumen-cot ul { list-style: none; padding: 0; }
.ole-resumen-cot li { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border-default); font: var(--type-small); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--radius-block`, `--type-card-title`.
