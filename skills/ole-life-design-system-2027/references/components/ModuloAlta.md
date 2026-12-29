# ModuloAlta

Fuente: Figma, Onboarding, **Hero de onboarding** [1148:3285] (Modules 10 [1148:3286]). Las propuestas de módulos de alta [1098:3718] son propuestas.

El módulo de la Home que acompaña el alta del asesor: saludo, título, botón para empezar y el avance de «Tu alta». Reemplaza al módulo oscuro con vidrio del sistema anterior, que no tiene fuente en el Figma rebrandeado.

## Anatomía · escritorio

- Tarjeta blanca de 1128×298, radio 20, sombra editorial, con la spark. [1148:3285]
- Volanta «HOLA, MARIANO» en `#0A5BC0`. [1148:3285]
- Título en Editorial Today 44/48. [1148:3285]
- «Comenzar»: Botón Principal · fondo oscuro, Mediano. [1148:3285]
- Tarjeta «Tu alta» con «1 de 4», 4 segmentos de progreso y la lista de pasos. [1148:3285]

## Mobile

- Tarjeta de 358 px. [1148:3285]
- Progreso en texto: «Paso 1 de 4 · Tus datos personales». [1148:3285]
- «Comenzar» a ancho completo, 52 px. [1148:3285]

## Reglas

- La descripción del componente dice «Negro profundo, Editorial blanco» [1148:3285], pero el componente dibujado es blanco; manda lo dibujado.

## Accesibilidad

- El título es el `<h1>` de la Home.
- El progreso con `role="progressbar"` o texto «1 de 4».

## Responsive

Ver escritorio y mobile. [1148:3285]

## Ejemplo

```tsx
export function ModuloAlta({ nombre, titulo, paso, total, pasos }: { nombre: string; titulo: string; paso: number; total: number; pasos: string[] }) {
  return (
    <section className="ole-alta">
      <div>
        <span className="ole-alta__volanta">HOLA, {nombre.toUpperCase()}</span>
        <h1>{titulo}</h1>
        <button className="ole-boton ole-boton--principal-oscuro ole-boton--mediano">Comenzar</button>
      </div>
      <aside className="ole-alta__progreso" aria-label="Tu alta">
        <header><strong>Tu alta</strong><span>{paso} de {total}</span></header>
        <div className="ole-alta__segmentos" role="progressbar" aria-valuenow={paso} aria-valuemin={0} aria-valuemax={total}>
          {Array.from({ length: total }, (_, i) => <span key={i} className={i < paso ? "hecho" : ""} />)}
        </div>
        <ol>{pasos.map((p) => <li key={p}>{p}</li>)}</ol>
      </aside>
    </section>
  );
}
```

```css
.ole-alta { display: grid; grid-template-columns: 1fr auto; gap: var(--space-32); padding: var(--space-32);
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-panel); box-shadow: var(--shadow-soft); }
.ole-alta__volanta { font: var(--type-eyebrow); letter-spacing: .08em; color: var(--text-link); }
.ole-alta h1 { margin: 8px 0 24px; font: 600 44px/48px var(--font-display); }
.ole-alta__segmentos { display: flex; gap: 6px; margin: 12px 0; }
.ole-alta__segmentos span { flex: 1; height: 6px; border-radius: 3px; background: var(--border-default); }
.ole-alta__segmentos .hecho { background: var(--brand-indigo); }
@media (max-width: 767px) {
  .ole-alta { grid-template-columns: 1fr; padding: var(--space-24); }
  .ole-alta .ole-boton { width: 100%; height: 52px; }
}
```

## Tokens

`--surface-base`, `--border-default`, `--text-link`, `--brand-indigo`, `--radius-panel`, `--shadow-soft`, `--font-display`.
