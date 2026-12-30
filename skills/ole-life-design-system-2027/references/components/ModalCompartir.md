# ModalCompartir

Origen de extracción: Figma, Popups, **Modal para compartir** [45:112].

El modal para compartir un contenido por correo, por WhatsApp o copiando el link. Se usa cuando hay que elegir un solo canal y configurar su envío.

## Anatomía

- Modal de 480 px, radio 20, fondo blanco, sombra elevada. [45:112]
- Título «Compartir», seguido del nombre del contenido, estilo Card title 34. [45:112]
- Botón cerrar de 44×44, radio 12, Fantasma. [158:218]
- Selector segmentado: E-mail / WhatsApp / Copiar link. [45:112]
- Contenido según el canal elegido (campos de correo, teléfono o link). [45:112]
- Pie: «Cancelar» (Secundaria) y el botón principal que nombra la acción («Enviar por e-mail», «Enviar por WhatsApp», «Copiar link»). [45:112]

## Reglas

- El botón principal dice qué pasa con el canal elegido.
- En mobile se convierte en Hoja inferior. [10:128]

## Accesibilidad

- `role="dialog"` con `aria-modal="true"` y `aria-labelledby` al título.
- Foco atrapado dentro del modal; Esc cierra; al cerrar, el foco vuelve al botón que lo abrió.
- El botón cerrar lleva `aria-label` «Cerrar».

## Responsive

Escritorio: modal centrado de 480 px. Mobile: hoja inferior a todo el ancho con radio superior 24. [10:128]

## Ejemplo

```tsx
export function ModalCompartir({ onClose }: { onClose: () => void }) {
  const [canal, setCanal] = React.useState("E-mail");
  const accion = canal === "Copiar link" ? "Copiar link" : `Enviar por ${canal.toLowerCase()}`;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="compartir-titulo" className="ole-compartir">
      <header>
        <h2 id="compartir-titulo">Compartir</h2>
        <button type="button" aria-label="Cerrar" className="ole-boton ole-boton--fantasma" onClick={onClose}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><use href="#icono-cerrar" /></svg></button>
      </header>
      <SelectorSegmentado label="Canal" opciones={["E-mail", "WhatsApp", "Copiar link"]} valor={canal} onChange={setCanal} />
      <footer>
        <button className="ole-boton ole-boton--secundaria ole-boton--grande" onClick={onClose}>Cancelar</button>
        <button className="ole-boton ole-boton--principal-claro ole-boton--grande">{accion}</button>
      </footer>
    </div>
  );
}
```

```css
.ole-compartir { width: 480px; max-width: calc(100% - 32px); padding: 28px 32px 32px; display: grid; gap: var(--space-24);
  background: var(--surface-base); border-radius: var(--radius-panel); box-shadow: var(--shadow-raised); }
.ole-compartir header { display: flex; justify-content: space-between; align-items: flex-start; }
.ole-compartir h2 { margin: 0; font: var(--type-card-title); }
.ole-compartir footer { display: flex; justify-content: flex-end; gap: var(--space-12); }
@media (max-width: 767px) {
  .ole-compartir { position: fixed; inset: auto 0 0; width: 100%; max-width: none; border-radius: 24px 24px 0 0; }
}
```

## Tokens

`--surface-base`, `--radius-panel`, `--shadow-raised`, `--type-card-title`.
