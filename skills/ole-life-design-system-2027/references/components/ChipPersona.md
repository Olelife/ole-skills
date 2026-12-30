# ChipPersona

Origen de extracción: Figma, Forms, **Chip de persona** [7:44].

La píldora que identifica a una persona con su nombre y un avatar. Sirve para mostrar a quién corresponde o quién está asociado a un contenido.

## Anatomía

- Píldora (radio 999), fondo blanco, borde 1 px. [7:15]
- Avatar circular con iniciales, con degradado de índigo a lila; iniciales en ciruela. [7:16]
- Texto Geist Medium 12/16 (`Olé v1/Label`), por ejemplo el nombre de la persona. [7:20]

## Variantes

| Variante | Alto | Avatar | Borde |
|---|---|---|---|
| Normal · Claro | 40 px | 26 px | `#E0E1DC` [7:15] |
| Normal · Oscuro | 40 px | 26 px | blanco [7:21] |
| Chico · Claro | 32 px | 20 px | `#E0E1DC` [7:27] |
| Chico · Oscuro | 32 px | 20 px | blanco [7:33] |

Claro es para fondos claros; Oscuro, para fondos oscuros. El chip mantiene fondo blanco en los dos.

## Reglas

- Va junto al contenido al que se refiere, por ejemplo arriba de un formulario.
- Para mostrar un estado se usa el badge de `Tabla.md`; para filtrar, los chips de `Filtros.md`.

## Accesibilidad

Es texto, no un control: no recibe foco. El nombre de la persona va completo.

## Responsive

Normal en escritorio; Chico cuando hay poco espacio (descripción del componente). [7:44]

## Ejemplo

```tsx
export function ChipPersona({ nombre, iniciales, tamano = "normal", fondo = "claro" }: {
  nombre: string; iniciales: string; tamano?: "normal" | "chico"; fondo?: "claro" | "oscuro";
}) {
  return (
    <span className={`ole-chip-persona ole-chip-persona--${tamano} ole-chip-persona--${fondo}`}>
      <span className="ole-chip-persona__avatar" aria-hidden="true">{iniciales}</span>
      {nombre}
    </span>
  );
}
```

```css
.ole-chip-persona { display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 16px 0 6px;
  border-radius: var(--radius-pill); background: var(--surface-base); border: 1px solid var(--border-default);
  font: var(--type-label); color: var(--text-primary); }
.ole-chip-persona--oscuro { border-color: var(--brand-white); }
.ole-chip-persona--chico { height: 32px; padding-right: 12px; gap: 8px; }
.ole-chip-persona__avatar { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center;
  background: linear-gradient(135deg, var(--brand-indigo), var(--brand-lilac)); color: var(--brand-plum);
  font: 600 10px/1 var(--font-sans); }
.ole-chip-persona--chico .ole-chip-persona__avatar { width: 20px; height: 20px; }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-white`, `--brand-indigo`, `--brand-lilac`, `--brand-plum`, `--radius-pill`, `--type-label`.
