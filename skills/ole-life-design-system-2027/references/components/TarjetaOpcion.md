# TarjetaOpcion

Origen de extracción: Figma, **Tarjeta de opción** [40:414], **Opción agrupada** [40:283] y **Opción de valor** [40:296].

La tarjeta de una opción adicional que se agrega o se quita y que, una vez agregada, puede abrir opciones dependientes. Para una decisión simple entre dos opciones se usa la **Tarjeta seleccionable** de `guias-de-uso.md`.

## Anatomía

- Tarjeta con radio 18, padding 16. [40:414]
- Ícono de la opción, nombre Geist Medium 16/22, descripción y valor o precio. [40:414]
- Control a la derecha: píldora «Incluida» o casilla de selección. [40:414]

## Estados

| Estado | Aspecto |
|---|---|
| Incluida | fondo `#EEFEF5`, borde `#4AAB87`, píldora «Incluida» en índigo [40:414] |
| Agregada | fondo blanco, borde negro de 2 px, casilla negra con tilde [40:414] |
| Disponible | fondo blanco, borde `#E0E1DC`, casilla vacía [40:414] |
| Agregada con opciones | como Agregada, y debajo las opciones dependientes [40:414] |
| Bloqueada | fondo `#F6F6F3`, texto que explica qué falta para desbloquearla [40:414] |

## Opciones dentro de la tarjeta

- **Opciones agrupadas** (tipo o categoría): van de a dos en un riel `#F6F6F3` al 55 % con 6 px de padding; la elegida es negra con texto blanco. [40:283]
- **Opciones de valor**: fila de 64 px, radio 16, marca redonda a la izquierda, valor 18/700 y el precio a la derecha 18/800. Elegida: borde negro de 2 px y marca negra con tilde. [40:296] La descripción dice «fondo acento al 22 %»; el componente rebrandeado usa el borde negro como marca de selección.

## Reglas

- Una opción incluida no se puede quitar.
- Una opción bloqueada dice qué hay que hacer para desbloquearla.

## Accesibilidad

- La casilla es un `checkbox` con el nombre de la opción.
- La opción bloqueada lleva `aria-disabled` y su explicación asociada.
- Las opciones de valor forman un `radiogroup`.

## Responsive

En mobile las tarjetas se apilan a ancho completo; las opciones agrupadas siguen de a dos.

## Ejemplo

```tsx
export function TarjetaOpcion({ nombre, descripcion, valor, estado, motivo }: {
  nombre: string; descripcion: string; valor?: string;
  estado: "incluida" | "agregada" | "disponible" | "bloqueada"; motivo?: string;
}) {
  return (
    <article className={`ole-opcion ole-opcion--${estado}`}>
      <div>
        <h4>{nombre}</h4>
        <p>{estado === "bloqueada" ? motivo : descripcion}</p>
      </div>
      {estado === "incluida" ? <span className="ole-opcion__pill">Incluida</span> : (
        <input type="checkbox" aria-label={nombre} checked={estado === "agregada"} disabled={estado === "bloqueada"} readOnly />
      )}
      {valor && estado !== "bloqueada" && <span className="ole-opcion__valor">{valor}</span>}
    </article>
  );
}
```

```css
.ole-opcion { display: flex; gap: var(--space-12); align-items: flex-start; padding: var(--space-16);
  border-radius: var(--radius-card); background: var(--surface-base); border: 1px solid var(--border-default); }
.ole-opcion--incluida { background: var(--ui-success-bg); border-color: var(--ui-success-border); }
.ole-opcion--agregada { border: 2px solid var(--brand-black); }
.ole-opcion--bloqueada { background: var(--surface-section); color: var(--text-secondary); }
.ole-opcion__pill { padding: 4px 10px; border-radius: var(--radius-pill); background: var(--action-indigo); color: var(--action-indigo-text); font: var(--type-label); }
.ole-opcion h4 { margin: 0; font: 500 16px/22px var(--font-sans); }
.ole-opcion p { margin: 4px 0 0; font: var(--type-small); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--brand-black`, `--ui-success-bg`, `--ui-success-border`, `--action-indigo`, `--radius-card`, `--radius-pill`.
