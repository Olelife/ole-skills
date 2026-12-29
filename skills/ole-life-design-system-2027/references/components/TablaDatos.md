# TablaDatos

Origen de extracción: Figma, Forms, **Tabla de datos** [7:48] y **Fila de dato** [7:45].

La lista de solo lectura de pares etiqueta-valor. Se usa para revisar o consultar datos antes de continuar, o para mostrar un desglose. [7:48]

## Anatomía

- Contenedor blanco de 520 px, borde 1 px `#E0E1DC`, radio 16, sombra suave `0 2px 8px rgba(0,0,0,.12)`. [7:48]
- Filas de 47 px, padding horizontal 20, con línea inferior `#E0E1DC` salvo la última. [7:45]
- Etiqueta a la izquierda, Geist Regular 14/19 (`Olé v1/Small`) en negro al 75 %; valor a la derecha, Geist Medium 14/19 en negro. [7:46] [7:47]

## Variantes

- **Revisión de datos**: pares etiqueta-valor de solo lectura. [7:48]
- **Desglose con total**: lista de conceptos y montos que termina en una fila de total en `surface/block` (piedra). [1289:2561] [1282:104]

## Acciones debajo

Cuando los datos se revisan antes de continuar, debajo van la acción principal de confirmar y la secundaria para corregir o volver. [7:48]

## Reglas

- Los datos sensibles se muestran enmascarados, con solo los últimos dígitos (`****3071`). [7:58]
- Es de solo lectura: no tiene filas editables ni hover.

## Accesibilidad

Marcar como lista de descripción (`<dl>`) con `<dt>` etiqueta y `<dd>` valor.

## Responsive

En mobile la tabla ocupa el ancho disponible con 16 px de margen; el Figma no define otra disposición.

## Ejemplo

```tsx
export function TablaDatos({ datos }: { datos: { etiqueta: string; valor: string }[] }) {
  return (
    <dl className="ole-tabla-datos">
      {datos.map((d) => (
        <div key={d.etiqueta} className="ole-tabla-datos__fila">
          <dt>{d.etiqueta}</dt><dd>{d.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
```

```css
.ole-tabla-datos { margin: 0; max-width: 520px; background: var(--surface-base); border: 1px solid var(--border-default);
  border-radius: var(--radius-block); box-shadow: var(--shadow-soft); overflow: hidden; }
.ole-tabla-datos__fila { display: flex; justify-content: space-between; align-items: center; min-height: 47px; padding: 0 20px;
  border-bottom: 1px solid var(--border-default); }
.ole-tabla-datos__fila:last-child { border-bottom: 0; }
.ole-tabla-datos dt { font: var(--type-small); color: var(--text-secondary); }
.ole-tabla-datos dd { margin: 0; font: 500 14px/19px var(--font-sans); color: var(--text-primary); }
```

## Tokens

`--surface-base`, `--border-default`, `--radius-block`, `--shadow-soft`, `--type-small`, `--text-secondary`, `--text-primary`.
