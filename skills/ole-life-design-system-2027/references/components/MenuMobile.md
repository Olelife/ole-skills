# MenuMobile

Origen de extracción: Figma, Navegación · 02 Menú mobile, **Hoja Más · Mobile** [1088:1940], **Barra inferior · Light** [347:2197] y **Top bar · Mobile** [1005:5910]; reglas [1282:127].

La navegación del portal en mobile: barra superior, barra inferior y la hoja «Más».

## Barra inferior · Light

- Barra blanca con radio superior 18. [347:2197]
- Cinco posiciones: tres destinos, la acción principal y «Más» al final. [347:2197]
- La acción principal va al centro, en un botón índigo de 50×50 con radio 20. [347:2197]
- El destino activo va en índigo; los demás, en negro. [347:2197]

## Top bar · Mobile

| Variante | Aspecto |
|---|---|
| Raíz | blanca, logo a la izquierda y notificaciones a la derecha [1005:5910] |
| Sección | blanca, volver y notificaciones [1005:5910] |
| Sub-sección | negra, volver, etiqueta de ruta y título [1005:5910] |

Regla: la barra de sección es blanca; la de detalle es negra con «‹». [1282:127] El componente mide 70 px de alto, incluida Sección; la regla habla de 68 px para Sección. Queda como diferencia menor.

## Hoja Más · Mobile

- Hoja blanca con radio superior 24 y botón cerrar de 44 px. [1088:1940]
- Tarjeta de perfil negra de 88 px, avatar índigo y spark sutil al 30 %. [1088:1940]
- Primero las secciones que no caben en la barra; después las opciones de la cuenta, con Cerrar sesión al final. [1088:1940]
- Con acceso limitado: lista bloqueada y una nota que explica cuándo se habilita. [1088:1940]

## Reglas

- En mobile el menú es la barra inferior. [53:32]
- En el detalle, se priorizan botones de solo ícono para acciones secundarias. [1282:185]

## Accesibilidad

- `<nav aria-label="Menú principal">` en la barra inferior; activo con `aria-current="page"`.
- «Más» con `aria-expanded`; la hoja es un `dialog` con foco atrapado.
- Destinos con área táctil de 44 px o más.

## Responsive

Solo mobile. En escritorio se usa `MenuLateral`.

## Ejemplo

```tsx
export function MenuMobile({ actual, onMas }: { actual: string; onMas: () => void }) {
  const destinos = [
    { id: "uno", texto: "Sección 1" }, { id: "dos", texto: "Sección 2" },
    { id: "accion", texto: "Crear" }, { id: "tres", texto: "Sección 3" },
  ];
  return (
    <nav aria-label="Menú principal" className="ole-menu-mobile">
      {destinos.map((d) => (
        <a key={d.id} href={`/${d.id}`} aria-current={d.id === actual ? "page" : undefined}
          className={`ole-menu-mobile__item ${d.id === "accion" ? "es-accion" : ""}`}>{d.texto}</a>
      ))}
      <button type="button" className="ole-menu-mobile__item" onClick={onMas} aria-haspopup="dialog">Más</button>
    </nav>
  );
}
```

```css
.ole-menu-mobile { position: fixed; inset: auto 0 0; display: grid; grid-template-columns: repeat(5, 1fr); align-items: center;
  height: 72px; background: var(--surface-base); border-top: 1px solid var(--border-default); border-radius: var(--radius-card) var(--radius-card) 0 0; }
.ole-menu-mobile__item { display: grid; place-items: center; min-height: 44px; border: 0; background: none;
  color: var(--text-primary); font: var(--type-label); text-decoration: none; }
.ole-menu-mobile__item[aria-current="page"] { color: var(--brand-indigo); }
.ole-menu-mobile__item.es-accion { width: 50px; height: 50px; justify-self: center; border-radius: var(--radius-panel);
  background: var(--action-indigo); color: var(--action-indigo-text); }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-indigo`, `--action-indigo`, `--action-indigo-text`, `--radius-card`, `--radius-panel`, `--type-label`.
