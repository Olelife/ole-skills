# Tabla

Origen de extracción: Figma, **Tabla** [34:191], **Encabezado de tabla** [32:187], fila [32:277], **Menú de acciones** [32:278], **Pie de tabla** [32:295], **Tarjeta de tabla · mobile** [34:460], vacío [34:429], carga [51:1511], **Paginador numérico** [1006:1864], totales [1281:1060], **Tarjeta de detalle · Mobile** [1290:1152], Pipeline [20:173] [20:142], badges [20:141]. Reglas [1282:186].

La tabla para listar una colección de registros con las mismas columnas. Se usa con Filtros, Selector de columnas y Selector de vista. [34:191]

## Anatomía

- Contenedor blanco, borde 1 px `#E0E1DC`, radio 16, sombra suave. [34:191]
- Encabezado negro con texto blanco de 13 px y radio superior 13. [32:187] [1282:186]
- Filas de 68 px como mínimo; hover `#E8F3FF`. [32:277]
- Columna de identificación fija; acciones ⋮ al final. [34:191]
- 20 px de padding lateral y 14 px entre columnas; si no caben, la tabla se desplaza en horizontal y nunca se aprieta el texto. [34:191]
- Pie: paginación, «Mostrando N de M …» y «Por página» (10, 25, 50). [32:295]

## Menú de acciones

Se abre debajo del ⋮, alineado a la derecha: mínimo 180 px, opciones de 40 px con ícono de 18 px: Ver, Descargar, Compartir. Detiene el clic de la fila. [32:278]

## Paginador numérico

«<» página anterior, página activa en negro (Principal · fondo claro), páginas inactivas blancas con borde (Secundaria) y «>» página siguiente; botones circulares, Chico en escritorio y Mediano en mobile. Escritorio: «Mostrando 1–8 de 12» a la izquierda y paginador a la derecha. Mobile: paginador centrado con el contador debajo. [1006:1864]

## Estados

| Estado | Qué muestra |
|---|---|
| Vacío | «No encontramos resultados», «Prueba con otro nombre o número, cambia el estado o limpia los filtros.» y «Limpiar filtros» [34:429] |
| Carga | barras esqueleto `#F6F6F3` que se desvanecen [51:1511] |
| Totales | fila de totales en piedra `#E0E1DC`, nunca negra [1281:1060] [1282:186] |

## Badges de estado

Píldora de 26 px. [20:141]

| Estado | Fondo | Texto |
|---|---|---|
| Lila (categoría) | `#F1EBF8` | `#53268F` |
| Azul (inicial o enviado) | `#E6F2FF` | `#0A5BC0` |
| Ámbar (pendiente) | `#FFF6DD` | `#7A4A00` |
| Verde (aprobado o exitoso) | `#EEFEF5` | `#3C9171` |
| Frambuesa (rechazado o error) | `#FDEEF3` | `#C41E56` |
| Verde con tilde (completado) | `#E7FDF1`, tilde `#16A34A` | negro en negrita |

## Mobile

En mobile la tabla pasa a tarjetas: blancas, borde, radio 14, padding 16, 12 px entre tarjetas. Arriba: avatar, nombre y dato secundario (abre el detalle) y el ⋮. Debajo, pares dato / valor fijos. Sin selector de columnas; la paginación pasa a «Ver más». [34:460] Variante de tarjeta de detalle mobile: filas clave-valor y un pie de total en piedra `surface/block`; se usa cuando la fila tiene un total que hay que destacar. [1290:1152]

## Pipeline

Tarjeta de pipeline, de mayor a menor peso: nombre subrayado (15 px), identificador en negrita con la fecha, el valor principal como dato más grande (18 px) con su unidad («/mes»), la persona responsable y «Ver detalle →». Marcas opcionales: una etiqueta y «Corrección requerida». Hover: sube 2 px, oscurece el borde y gana sombra. Menú ⋮ arriba a la derecha. [20:142]

## Accesibilidad

- `<table>` con `<caption>` oculto y `<th scope="col">`.
- El ⋮ con `aria-label` «Acciones de <nombre>» y `aria-haspopup="menu"`.
- El badge dice el estado en texto.
- La fila clicable también se activa con Enter.

## Responsive

Escritorio: tabla. Mobile: tarjetas y «Ver más». [34:460]

## Ejemplo

```tsx
export function Tabla({ columnas, filas }: { columnas: string[]; filas: { id: string; celdas: React.ReactNode[] }[] }) {
  return (
    <div className="ole-tabla">
      <table>
        <thead><tr>{columnas.map((c) => <th key={c} scope="col">{c}</th>)}<th scope="col"><span className="sr-only">Acciones</span></th></tr></thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.id}>{f.celdas.map((c, i) => <td key={i}>{c}</td>)}
              <td><button type="button" aria-label="Acciones" aria-haspopup="menu">⋮</button></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

```css
.ole-tabla { overflow-x: auto; background: var(--surface-base); border: 1px solid var(--border-default);
  border-radius: var(--radius-block); box-shadow: var(--shadow-soft); }
.ole-tabla table { width: 100%; border-collapse: collapse; }
.ole-tabla th { height: 52px; padding: 0 20px; text-align: left; background: var(--surface-deep-black); color: var(--text-inverse);
  font: 500 13px/18px var(--font-sans); }
.ole-tabla td { height: 68px; padding: 0 20px; border-bottom: 1px solid var(--border-default); font: var(--type-small); }
.ole-tabla tbody tr:hover { background: var(--action-indigo-tint); }
.ole-tabla tfoot td { background: var(--surface-block); }
```

## Tokens

`--surface-base`, `--surface-deep-black`, `--surface-block`, `--border-default`, `--action-indigo-tint`, `--text-inverse`, `--radius-block`, `--shadow-soft`.
