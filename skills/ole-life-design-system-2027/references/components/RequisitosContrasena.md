# RequisitosContrasena

Fuente: Figma, Forms · 03 Contraseña e invitación, **Requisito de contraseña** [6:89]. Flujo: Guías 04 [54:12].

La lista que acompaña a «Crea tu contraseña» y dice, mientras la persona escribe, qué le falta a la contraseña. «Crear cuenta» se habilita al cumplir los tres requisitos. [54:12]

## Anatomía

- Lista debajo de los dos campos de contraseña, dentro de un contenedor blanco con borde 1 px `#E0E1DC`, radio 12 y padding 14/16. [6:89]
- Cada ítem: indicador circular de 18 px + texto Geist Regular 12/16 (`Olé v1/Helper`), con 10 px de separación y 9 px entre ítems. [6:76]
- Ítems del flujo: «Mínimo 8 caracteres» [6:78], «Al menos un número» y «Las contraseñas coinciden».

## Estados de cada ítem

| Estado | Indicador | Texto |
|---|---|---|
| Pendiente | aro de 1,5 px `#E0E1DC`, vacío | negro [6:76] |
| Cumplida | círculo relleno `#3C9171` con tilde | negro [6:79] |
| No cumplida | aro de 2 px `#C41E56` con cruz | `#C41E56` [6:84] |

## Reglas

- La lista se evalúa en vivo; los campos se validan al salir.
- El ítem no cumplido va acompañado del mensaje del campo: «Agrega al menos un número.» [5:24]
- Si se valida que la contraseña nueva no sea igual a la anterior, falta definir cómo se muestra (pendiente del Figma). [54:143]

## Accesibilidad

- `<ul aria-label="Requisitos de la contraseña">`.
- El estado se dice también en texto para lectores de pantalla («Pendiente», «Cumplida», «No cumplida»), oculto a la vista: no depende solo del color ni del ícono.

## Responsive

Sin variante propia en Figma; la lista ocupa el ancho del formulario (máximo 384 px en escritorio). [54:18]

## Ejemplo

```tsx
const textos = { pendiente: "Pendiente", cumplida: "Cumplida", "no-cumplida": "No cumplida" } as const;

export function RequisitosContrasena({ items }: { items: { texto: string; estado: keyof typeof textos }[] }) {
  return (
    <ul className="ole-requisitos" aria-label="Requisitos de la contraseña">
      {items.map((it) => (
        <li key={it.texto} className={`ole-requisito ole-requisito--${it.estado}`}>
          <span className="ole-requisito__indicador" aria-hidden="true" />
          {it.texto}<span className="sr-only"> · {textos[it.estado]}</span>
        </li>
      ))}
    </ul>
  );
}
```

```css
.ole-requisitos { list-style: none; margin: 0; padding: 14px 16px; display: grid; gap: 9px;
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-fantasma-md); }
.ole-requisito { display: flex; align-items: center; gap: 10px; font: var(--type-helper); color: var(--text-primary); }
.ole-requisito__indicador { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid var(--border-default); }
.ole-requisito--cumplida .ole-requisito__indicador { background: var(--ui-success-icon); border: 0; }
.ole-requisito--no-cumplida { color: var(--ui-error); }
.ole-requisito--no-cumplida .ole-requisito__indicador { border: 2px solid var(--ui-error); }
```

## Tokens

`--surface-base`, `--border-default`, `--ui-success-icon`, `--ui-error`, `--radius-fantasma-md`, `--type-helper`.
