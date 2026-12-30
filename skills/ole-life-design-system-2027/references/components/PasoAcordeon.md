# PasoAcordeon

Origen de extracción: Figma, **Paso de formulario** [39:307].

Los bloques numerados de un formulario dividido en pasos. Para solo indicar en qué paso está la persona se usa `RielPasos.md`. **Un solo paso abierto a la vez.** [39:307]

## Anatomía

- Bloque blanco con borde 1 px `#E0E1DC`, radio 16. [39:307]
- Encabezado: número en un círculo de 28 px + título Geist Medium 16/22. [39:307]
- Contenido debajo de una línea divisoria, con «Continuar» (Botón Principal · fondo claro) a la derecha. [39:307]

## Estados

| Estado | Aspecto |
|---|---|
| Completado | número en círculo `#EEFEF5` con tilde, resumen de lo elegido en una línea y «Editar» como enlace `#0A5BC0` [39:307] |
| En curso | borde negro de 2 px, sombra elevada, número en círculo negro con texto blanco, línea bajo el encabezado y el contenido [39:307] |
| Pendiente | número en círculo `#E0E1DC`, título en negro al 75 %, una línea que anticipa qué viene [39:307] |

## Reglas

- «Editar» vuelve a abrir un paso completado y cierra el que estaba en curso.
- «Continuar» pasa al siguiente paso.

## Accesibilidad

- Cada paso es una `<section>` con su título; el estado se dice en texto oculto («Completado», «En curso», «Pendiente»).
- «Editar» con nombre accesible que incluya el paso («Editar Datos personales»).

## Responsive

En mobile los pasos ocupan todo el ancho; «Continuar» puede ir a ancho completo.

## Ejemplo

```tsx
export function PasoAcordeon({ numero, titulo, estado, resumen, children }: {
  numero: number; titulo: string; estado: "completado" | "en-curso" | "pendiente"; resumen?: string; children?: React.ReactNode;
}) {
  return (
    <section className={`ole-paso ole-paso--${estado}`} aria-label={titulo}>
      <header className="ole-paso__cabecera">
        <span className="ole-paso__numero">{estado === "completado" ? "✓" : numero}</span>
        <h3>{titulo}</h3>
        {estado === "completado" && <button type="button" className="ole-enlace" aria-label={`Editar ${titulo}`}>Editar</button>}
      </header>
      {estado === "completado" && <p className="ole-paso__resumen">{resumen}</p>}
      {estado === "en-curso" && <div className="ole-paso__contenido">{children}
        <button className="ole-boton ole-boton--principal-claro ole-boton--mediano">Continuar</button></div>}
    </section>
  );
}
```

```css
.ole-paso { background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-block); padding: var(--space-16); }
.ole-paso--en-curso { border: 2px solid var(--brand-black); box-shadow: var(--shadow-raised); }
.ole-paso__cabecera { display: flex; align-items: center; gap: var(--space-12); }
.ole-paso__numero { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--border-default); }
.ole-paso--completado .ole-paso__numero { background: var(--ui-success-bg); color: var(--ui-success-icon); }
.ole-paso--en-curso .ole-paso__numero { background: var(--brand-black); color: var(--brand-white); }
.ole-paso--pendiente h3 { color: var(--text-secondary); }
.ole-paso h3 { margin: 0; font: 500 16px/22px var(--font-sans); }
.ole-enlace { margin-left: auto; background: none; border: 0; color: var(--text-link); font: var(--type-label); cursor: pointer; }
.ole-paso__contenido { margin-top: var(--space-16); padding-top: var(--space-16); border-top: 1px solid var(--border-default); }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-black`, `--ui-success-bg`, `--ui-success-icon`, `--text-link`, `--text-secondary`, `--radius-block`, `--shadow-raised`.
