# Modal

Origen de extracción: Figma, Popups · 01 Modal: **Modal · Escritorio** [10:2] y **Hoja inferior · Mobile** [10:128]; reglas de navegación [1282:143].

El patrón para cualquier ventana sobre la pantalla: un formulario corto, una confirmación, una elección. En mobile se convierte en Hoja inferior. [10:2]

## Anatomía · escritorio

- Ventana de 440 px, fondo blanco, radio 20, sombra elevada, padding 28 arriba y 32 a los lados y abajo. [10:2]
- Título en Modal title (Editorial Today SemiBold 32/36), negro. [10:2] [1282:151]
- Descripción en Geist Regular 15/20, negro al 75 %. [10:2]
- Botón cerrar de 44×44, radio 12, Fantasma. [10:2] [158:218]
- Acciones: botones de 52 px, radio 12 en el ejemplo para compartir («Copiar link», «Enviar por mail», «Enviar por WhatsApp», blancos con borde). [10:2]
- Fondo de la pantalla: negro al 62 %. [10:2]

## Hoja inferior · Mobile

- Sube desde abajo, a todo el ancho, con radio de 24 px arriba (`--radius-sheet`); alto máximo 780 px; el contenido hace scroll. [10:128]
- Las hojas nuevas traen una línea de agarre de 36 × 4 px, piedra, centrada, con margen 10 arriba y 12 abajo [1290:1797]; la guía anterior decía «sin línea de agarre» [54:103]. Ver «Pendientes de decisión».
- La opción elegida va en negro con tilde. [10:128]

## Variantes

- **Informativo**: explica un dato o una condición, sin pedir información. [1290:1834]
- **Formulario**: pide o edita datos; en escritorio es modal y en mobile hoja inferior. [1290:2042]
- **Con resultado**: pasa de un estado inicial a mostrar el resultado de lo que la persona ingresó. [1290:1758]
- **Compartir**: ver `ModalCompartir.md`.

## Reglas

- Un solo botón principal por ventana. [135:116]
- El botón cerrar usa el ícono X en SVG (`assets/icons/formulario-cerrar.svg`), nunca el carácter «✕».
- Variante ancha: el modal con formulario y resultado mide 480 px [1290:1698] (ver «Pendientes de decisión»).
- Todos los modales abren y cierran con animación suave (`--motion-slow`, `--ease-out`); en mobile son hoja inferior con `vaul`. Un solo componente base de modal.
- Mientras el modal está abierto, el scroll del fondo queda bloqueado y se restaura al cerrar, también con modales anidados.
- Modal con datos asincrónicos: skeleton con la forma del contenido mientras carga y entrada animada del contenido; nunca aparece de golpe. Ver [estados-de-carga.md](../estados-de-carga.md).
- En mobile, siempre hoja inferior en lugar de modal centrado. [1282:143]
- Los títulos de modal, hoja y paneles usan Modal title 32/36. [1282:151]

## Accesibilidad

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` al título.
- Foco atrapado; Esc y el fondo cierran; al cerrar, el foco vuelve al origen.
- Cerrar con `aria-label` «Cerrar». [158:218]

## Responsive

Escritorio: modal centrado. Mobile: hoja inferior. [10:128]

## Ejemplo

```tsx
export function Modal({ titulo, descripcion, onClose, children }: { titulo: string; descripcion?: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="ole-modal__fondo" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-titulo" className="ole-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Cerrar" className="ole-boton ole-boton--fantasma ole-modal__cerrar" onClick={onClose}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><use href="#icono-cerrar" /></svg></button>
        <h2 id="modal-titulo">{titulo}</h2>
        {descripcion && <p className="ole-modal__desc">{descripcion}</p>}
        {children}
      </div>
    </div>
  );
}
```

```css
.ole-modal__fondo { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.62); }
.ole-modal { position: relative; width: 440px; max-width: calc(100% - 32px); padding: 28px 32px 32px;
  background: var(--surface-base); border-radius: var(--radius-panel); box-shadow: var(--shadow-raised); }
.ole-modal h2 { margin: 0 44px 8px 0; font: var(--type-modal-title); color: var(--text-primary); }
.ole-modal__desc { margin: 0 0 var(--space-24); font: var(--type-body); color: var(--text-secondary); }
.ole-modal__cerrar { position: absolute; top: 16px; right: 16px; width: 44px; height: 44px; border-radius: var(--radius-fantasma-md); }
@media (max-width: 767px) {
  .ole-modal__fondo { place-items: end stretch; }
  .ole-modal { width: 100%; max-width: none; max-height: min(780px, 92vh); overflow: auto; border-radius: 24px 24px 0 0; }
}
```

## Tokens

`--surface-base`, `--radius-panel`, `--radius-fantasma-md`, `--shadow-raised`, `--type-modal-title`, `--type-body`, `--text-secondary`.
