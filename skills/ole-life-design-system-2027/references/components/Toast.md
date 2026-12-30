# Toast

Origen de extracción: Figma, Popups · 02 Toast, **Toast** [7:89]. Reglas [1282:143].

El aviso breve que confirma una acción o informa un error.

## Anatomía

- Barra negra, radio 16, sombra elevada; escritorio 440×60. [7:89]
- Ícono circular de estado: tilde `#4AAB87` para éxito, `#D4234B` para error. [7:89]
- Título Geist Medium 14/19 blanco; detalle opcional en blanco al 75 %. [7:89]
- Botón cerrar de 36×36, radio 10, Fantasma. [158:206]

## Variantes

| Variante | Ícono | Duración | Ejemplo |
|---|---|---|---|
| Éxito | círculo `#4AAB87` con tilde | 5 s | «Actualizamos tu información bancaria» [7:89] |
| Error | círculo `#D4234B` | 8 s | mensaje que dice qué pasó y qué hacer [7:89] |

## Reglas

- Uno a la vez, arriba a la derecha. [1282:143]
- En mobile, a todo el ancho. [1282:143]
- El texto dice qué pasó.

## Accesibilidad

- `role="status"` para éxito y `role="alert"` para error.
- Cerrar con `aria-label` «Cerrar aviso». [158:206]
- El estado no depende solo del color: el ícono y el texto lo dicen.

## Responsive

440 px en escritorio; ancho completo con 16 px de margen en mobile.

## Ejemplo

```tsx
export function Toast({ tipo, titulo, detalle, onClose }: { tipo: "exito" | "error"; titulo: string; detalle?: string; onClose: () => void }) {
  return (
    <div className={`ole-toast ole-toast--${tipo}`} role={tipo === "error" ? "alert" : "status"}>
      <span className="ole-toast__icono" aria-hidden="true">{tipo === "exito" ? "✓" : "!"}</span>
      <div><p className="ole-toast__titulo">{titulo}</p>{detalle && <p className="ole-toast__detalle">{detalle}</p>}</div>
      <button type="button" aria-label="Cerrar aviso" className="ole-toast__cerrar" onClick={onClose}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><use href="#icono-cerrar" /></svg></button>
    </div>
  );
}
```

```css
.ole-toast { position: fixed; top: 24px; right: 24px; width: 440px; min-height: 60px; display: flex; align-items: center; gap: var(--space-12);
  padding: 10px 10px 10px 16px; border-radius: var(--radius-block); background: var(--surface-deep-black);
  color: var(--text-inverse); box-shadow: var(--shadow-raised); }
.ole-toast__icono { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--ui-success-border); }
.ole-toast--error .ole-toast__icono { background: #d4234b; }
.ole-toast__titulo { margin: 0; font: 500 14px/19px var(--font-sans); }
.ole-toast__detalle { margin: 0; font: var(--type-helper); color: var(--text-inverse-body); }
.ole-toast__cerrar { margin-left: auto; width: 36px; height: 36px; border: 0; border-radius: var(--radius-fantasma-sm); background: transparent; color: inherit; }
@media (max-width: 767px) { .ole-toast { left: 16px; right: 16px; width: auto; } }
```

## Tokens

`--surface-deep-black`, `--text-inverse`, `--text-inverse-body`, `--ui-success-border`, `--radius-block`, `--radius-fantasma-sm`, `--shadow-raised`.
