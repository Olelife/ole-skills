# CabeceraOscura

Origen de extracción: Figma, **Cabecera oscura de marca** [42:2].

La cabecera oscura de marca de una página: logo, selector de idioma, línea de contexto y título. Se usa cuando la página se muestra sin el menú lateral y necesita identificar la marca.

## Anatomía

- Bloque con radio 24, fondo radial ciruela con halos índigo. [42:2]
- Logo en variante MonoWhite. [42:2] [94:72]
- Selector de idioma en píldora, a la derecha. [42:2]
- Línea de contexto en volanta: por ejemplo, un identificador y una fecha. [42:2]
- Título o saludo. [42:2]

## Reglas

- Sobre el fondo oscuro, el texto es blanco puro. [1282:182]
- El logo va en MonoWhite o White sobre oscuro. [70:15]
- Dentro del portal con menú lateral se usa la cabecera de página blanca de `navegacion.md`.

## Accesibilidad

- El título es el `<h1>` de la pantalla.
- El selector de idioma lleva `aria-label` «Idioma».

## Responsive

En mobile la cabecera ocupa todo el ancho y reduce el radio; el Figma no define medidas propias para esta cabecera en mobile.

## Ejemplo

```tsx
export function CabeceraOscura({ contexto, fecha, titulo }: { contexto: string; fecha: string; titulo: string }) {
  return (
    <header className="ole-cabecera-oscura">
      <div className="ole-cabecera-oscura__fila">
        <img src="/ole-logo-monowhite.svg" alt="Olé" height={36} />
        <SelectorIdioma />
      </div>
      <p className="ole-cabecera-oscura__contexto">{contexto} · {fecha}</p>
      <h1>{titulo}</h1>
    </header>
  );
}
```

```css
.ole-cabecera-oscura { padding: var(--space-32); border-radius: 24px; color: var(--text-inverse);
  background: radial-gradient(circle at 85% 10%, rgba(44,144,255,.35), transparent 45%),
    radial-gradient(circle at 20% 100%, #3b1d66, var(--brand-plum) 70%); }
.ole-cabecera-oscura__fila { display: flex; justify-content: space-between; align-items: center; }
.ole-cabecera-oscura__contexto { font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-inverse-secondary); }
.ole-cabecera-oscura h1 { margin: 0; font: var(--type-modal-title); }
```

## Tokens

`--brand-plum`, `--brand-indigo`, `--text-inverse`, `--text-inverse-secondary`, `--type-eyebrow`, `--type-modal-title`.
