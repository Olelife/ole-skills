# TarjetaAcceso

Origen de extracción: Figma, Cards, **Tarjeta de acceso** [8:32].

La tarjeta con foto que lleva a otra sección o recurso. Se usa para ofrecer accesos directos a destinos distintos.

## Anatomía

- Tarjeta de 260×252, radio 12, fondo blanco, borde 1 px `#E0E1DC`. [8:32]
- Foto de 104 px de alto arriba. [8:32]
- Volanta, título, descripción y enlace «Conocer más →» en `#0A5BC0`. [8:32]

## Variantes

Cada destino cambia la foto, la volanta, el título, la descripción y el enlace; la estructura se mantiene. [8:32]

## Reglas

- Un solo enlace por tarjeta.
- La foto sigue `fotografia.md` (Imaginario [70:6]).

## Accesibilidad

- El título es un encabezado; el enlace con texto que diga a dónde lleva.
- La foto decorativa con `alt=""`.

## Responsive

En mobile las tarjetas pueden ir en carrusel horizontal o apilarse.

## Ejemplo

```tsx
export function TarjetaAcceso({ foto, volanta, titulo, descripcion, enlace, href }: {
  foto: string; volanta: string; titulo: string; descripcion: string; enlace: string; href: string;
}) {
  return (
    <article className="ole-acceso">
      <img src={foto} alt="" className="ole-acceso__foto" />
      <div className="ole-acceso__cuerpo">
        <span className="ole-acceso__volanta">{volanta}</span>
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <a href={href}>{enlace} →</a>
      </div>
    </article>
  );
}
```

```css
.ole-acceso { width: 260px; min-height: 252px; overflow: hidden; background: var(--surface-base);
  border: 1px solid var(--border-default); border-radius: var(--radius-fantasma-md); }
.ole-acceso__foto { width: 100%; height: 104px; object-fit: cover; }
.ole-acceso__cuerpo { padding: var(--space-16); display: grid; gap: 6px; }
.ole-acceso__volanta { font: var(--type-eyebrow); letter-spacing: .08em; text-transform: uppercase; color: var(--text-secondary); }
.ole-acceso h3 { margin: 0; font: 500 18px/24px var(--font-sans); }
.ole-acceso p { margin: 0; font: var(--type-small); color: var(--text-secondary); }
.ole-acceso a { font: var(--type-label); color: var(--text-link); text-decoration: none; }
```

## Tokens

`--surface-base`, `--border-default`, `--radius-fantasma-md`, `--text-link`, `--text-secondary`, `--type-eyebrow`.
