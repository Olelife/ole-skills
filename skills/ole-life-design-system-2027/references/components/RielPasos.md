# RielPasos

Fuente: Figma, Forms · 08 Primitivos, **Stepper** [579:478]; Hero de onboarding, lista de pasos [1148:3285]. El componente «Paso» [7:102] del riel oscuro con lima es anterior al rebranding.

El indicador de los pasos de un flujo, por ejemplo el alta del asesor.

## Anatomía

- Círculo de paso con número o tilde, conector de 40×2 px entre pasos y título del paso. [579:478]

## Estados

| Estado | Aspecto |
|---|---|
| Completado | círculo `#4AAB87` con tilde blanco [579:478] |
| Actual | círculo índigo `#2C90FF` con número blanco [579:478] |
| Pendiente | círculo blanco con borde negro [579:478] |

## Reglas

- El riel oscuro con círculos lima del sistema anterior no tiene fuente en el Figma rebrandeado: se usa el Stepper claro.
- En la Home, el avance del alta se muestra dentro del Hero de onboarding (`ModuloAlta.md`). [1148:3285]

## Accesibilidad

- `<ol aria-label="Pasos">`; el paso actual con `aria-current="step"`.
- El estado de cada paso en texto oculto.

## Responsive

En mobile el riel se acuesta o se resume en «Paso 1 de 4 · Tus datos personales». [1148:3285]

## Ejemplo

```tsx
export function RielPasos({ pasos, actual }: { pasos: string[]; actual: number }) {
  return (
    <ol className="ole-riel" aria-label="Pasos">
      {pasos.map((p, i) => {
        const estado = i + 1 < actual ? "completado" : i + 1 === actual ? "actual" : "pendiente";
        return (
          <li key={p} className={`ole-riel__paso ole-riel__paso--${estado}`} aria-current={estado === "actual" ? "step" : undefined}>
            <span className="ole-riel__circulo">{estado === "completado" ? "✓" : i + 1}</span>
            <span>{p}</span>
          </li>
        );
      })}
    </ol>
  );
}
```

```css
.ole-riel { list-style: none; margin: 0; padding: 0; display: flex; gap: var(--space-8); }
.ole-riel__paso { display: flex; align-items: center; gap: var(--space-8); font: var(--type-small); }
.ole-riel__paso:not(:last-child)::after { content: ""; width: 40px; height: 2px; background: var(--border-default); }
.ole-riel__circulo { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--surface-base); border: 1px solid var(--brand-black); }
.ole-riel__paso--completado .ole-riel__circulo { background: var(--ui-success-border); border: 0; color: var(--brand-white); }
.ole-riel__paso--actual .ole-riel__circulo { background: var(--brand-indigo); border: 0; color: var(--brand-white); }
@media (max-width: 767px) { .ole-riel { flex-direction: row; overflow-x: auto; } }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-black`, `--brand-indigo`, `--ui-success-border`, `--brand-white`.
