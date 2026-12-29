# CabeceraCotizacion

Fuente: Figma, Cotizador · 07 Cabecera de la cotización, **Cabecera de cotización** [42:2].

La cabecera oscura de la cotización del cliente, con el logo, el idioma, el número de cotización y el saludo.

## Anatomía

- Bloque con radio 24, fondo radial ciruela con halos índigo. [42:2]
- Logo en variante MonoWhite. [42:2] [94:72]
- Selector de idioma en píldora, a la derecha. [42:2]
- Línea de contexto: «COTIZACIÓN Q-INT0001103 · 27 NOV 2026», en volanta. [42:2]
- Saludo: «Hola, Marlon». [42:2]

## Reglas

- Sobre el fondo oscuro, el texto es blanco puro. [1282:182]
- El logo va en MonoWhite o White sobre oscuro. [70:15]

## Accesibilidad

- El saludo es el `<h1>` de la pantalla.
- El selector de idioma lleva `aria-label` «Idioma».

## Responsive

En mobile la cabecera ocupa todo el ancho y reduce el radio; el Figma no define medidas propias para esta cabecera en mobile.

## Ejemplo

```tsx
export function CabeceraCotizacion({ numero, fecha, nombre }: { numero: string; fecha: string; nombre: string }) {
  return (
    <header className="ole-cabecera-cot">
      <div className="ole-cabecera-cot__fila">
        <img src="/ole-logo-monowhite.svg" alt="Olé" height={36} />
        <SelectorIdioma />
      </div>
      <p className="ole-cabecera-cot__contexto">COTIZACIÓN {numero} · {fecha}</p>
      <h1>Hola, {nombre}</h1>
    </header>
  );
}
```

```css
.ole-cabecera-cot { padding: var(--space-32); border-radius: 24px; color: var(--text-inverse);
  background: radial-gradient(circle at 85% 10%, rgba(44,144,255,.35), transparent 45%),
    radial-gradient(circle at 20% 100%, #3b1d66, var(--brand-plum) 70%); }
.ole-cabecera-cot__fila { display: flex; justify-content: space-between; align-items: center; }
.ole-cabecera-cot__contexto { font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-inverse-secondary); }
.ole-cabecera-cot h1 { margin: 0; font: var(--type-modal-title); }
```

## Tokens

`--brand-plum`, `--brand-indigo`, `--text-inverse`, `--text-inverse-secondary`, `--type-eyebrow`, `--type-modal-title`.
