# MenuLateral

Fuente: Figma, Navegación · 01 Menú lateral, **Menú lateral · Light** [347:1602], **Ítem de menú · Light** [347:1547] y **Menú de cuenta · Escritorio** [1088:1753]; guía del menú [53:32].

El menú del portal en escritorio. Es uno solo y va en todas las pantallas nuevas del portal. Versión Light, sobre fondo blanco. [347:1602]

## Anatomía

- Columna blanca con borde derecho 1 px `#E0E1DC`. Expandido 248 px; contraído 76 px. [347:1602]
- Logo Black de 96×48,4 px expandido; spark de 31×31 px contraído. [347:1602] [53:32]
- Botón para contraer de 28×28, radio 8, Fantasma. [158:230]
- Ítems con ícono y texto; grupos con etiqueta en volanta. [347:1547]
- Abajo, «Nueva cotización» en índigo, 46 px. [347:1602]
- Bloque de usuario al pie, que abre el menú de cuenta. [1088:1753]

## Estados del ítem

| Estado | Aspecto |
|---|---|
| Normal | texto negro, ícono negro [347:1547] |
| Hover | fondo `#F6F6F3` [347:1547] |
| Activo | fondo `#E8F3FF`, barra de 3 px `#2C90FF` a la izquierda, texto e ícono `#0A5BC0` [347:1547] [53:32] |
| Bloqueado | texto al 50 %; contraído, con insignia de candado [347:1547] |

## Variantes

- **Con contrato**: Inicio, Mi cartera, Mi agencia, Comisiones, Reportes, Incentivos, Academia. [347:1602] La guía [53:20] no lista Reportes; queda como decisión abierta.
- **Sin contrato**: grupo «DISPONIBLE AHORA» con Inicio y Academia Olé; grupo «AL TERMINAR TU ALTA» con los demás bloqueados. [347:1602]

## Menú de cuenta

Popover con encabezado negro y spark sutil al 30 %; opciones Mi perfil, Mi link de asesor, Configuración y Cerrar sesión. Activo y hover en `#E8F3FF`. [1088:1753]

## Reglas

- El menú lateral Light es el único menú de escritorio. [53:32]
- El activo se marca con fondo y barra, no solo con color de texto.

## Accesibilidad

- `<nav aria-label="Menú principal">`; el ítem activo con `aria-current="page"`.
- Los ítems bloqueados con `aria-disabled="true"` y texto que explique cuándo se habilitan.
- Contraer con `aria-label` «Contraer menú» / «Expandir menú» y `aria-expanded`.

## Responsive

Solo escritorio. En mobile se usa `MenuMobile`.

## Ejemplo

```tsx
export function MenuLateral({ items, actual, contraido }: {
  items: { id: string; texto: string; icono: React.ReactNode; bloqueado?: boolean }[]; actual: string; contraido?: boolean;
}) {
  return (
    <nav aria-label="Menú principal" className={`ole-menu ${contraido ? "ole-menu--contraido" : ""}`}>
      <img src={contraido ? "/ole-spark.svg" : "/ole-logo-black.svg"} alt="Olé" className="ole-menu__logo" />
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`/${it.id}`} aria-current={it.id === actual ? "page" : undefined} aria-disabled={it.bloqueado || undefined}
              className={`ole-menu__item ${it.bloqueado ? "es-bloqueado" : ""}`}>
              {it.icono}{!contraido && <span>{it.texto}</span>}
            </a>
          </li>
        ))}
      </ul>
      <button className="ole-boton ole-boton--principal-oscuro ole-boton--mediano ole-menu__cotizar">
        {contraido ? "+" : "Nueva cotización"}
      </button>
    </nav>
  );
}
```

```css
.ole-menu { width: 248px; min-height: 100vh; display: flex; flex-direction: column; gap: var(--space-16); padding: var(--space-16);
  background: var(--surface-base); border-right: 1px solid var(--border-default); }
.ole-menu--contraido { width: 76px; align-items: center; }
.ole-menu__logo { width: 96px; }
.ole-menu--contraido .ole-menu__logo { width: 31px; }
.ole-menu ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.ole-menu__item { position: relative; display: flex; align-items: center; gap: var(--space-12); height: 44px; padding: 0 12px;
  border-radius: var(--radius-fantasma-md); color: var(--text-primary); text-decoration: none; font: var(--type-body-medium); }
.ole-menu__item:hover { background: var(--surface-section); }
.ole-menu__item[aria-current="page"] { background: var(--action-indigo-tint); color: var(--text-link); }
.ole-menu__item[aria-current="page"]::before { content: ""; position: absolute; left: 0; top: 8px; bottom: 8px; width: 3px; border-radius: 2px; background: var(--brand-indigo); }
.ole-menu__item.es-bloqueado { opacity: .5; pointer-events: none; }
.ole-menu__cotizar { margin-top: auto; }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--action-indigo-tint`, `--brand-indigo`, `--text-link`, `--action-indigo`, `--radius-fantasma-md`.
