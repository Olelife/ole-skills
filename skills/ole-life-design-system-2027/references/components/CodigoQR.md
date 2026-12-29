# CodigoQR

Fuente: Figma, Forms · 05 Verificación de identidad con QR, **Código QR** [22:87]. Flujo: Guías 04 [54:14].

El QR que la persona escanea con el celular para verificar su identidad. El QR del dibujo es de ejemplo; en producción lo genera el proveedor de identidad. [22:38]

## Anatomía

- Tarjeta blanca con borde 1 px `#E0E1DC`, radio 20, sombra suave. [22:87]
- QR centrado, en negro sobre blanco, sin logo en el centro. [22:38]
- Estado debajo: ícono + texto Geist Medium 14/19; ayuda en Geist Regular 12/16. [22:50]

## Estados

| Estado | Qué muestra |
|---|---|
| Esperando | «Esperando a que escanees» y «Vence en 4:32» [22:39] [22:53] |
| Conectado | «Conectado. Sigue en tu celular» [22:55] [22:68] |
| Verificado | círculo con tilde `#3C9171` sobre `#E8F3FF`, «Identidad verificada» y «Te llevamos al siguiente paso…» [22:70] [22:86] |
| Vencido | QR difuminado, «Este código venció» y el Botón Secundario «Generar otro código» [22:88] [22:104] |

## Reglas

- En el flujo de invitación con QR (modal «Invita a nuevos asesores») el QR es fijo y no vence; ese flujo está en `flujo-de-qr.md`.

## Accesibilidad

- El QR lleva texto alternativo («Código QR para verificar tu identidad»).
- El cambio de estado se anuncia con `aria-live="polite"`.
- El estado no depende solo del color: cada uno tiene su texto.

## Responsive

En escritorio se muestra el QR para escanear desde el celular; en mobile el Figma no define una variante propia de este componente.

## Ejemplo

```tsx
export function CodigoQR({ estado, src, vence }: { estado: "esperando" | "conectado" | "verificado" | "vencido"; src: string; vence?: string }) {
  return (
    <div className={`ole-qr ole-qr--${estado}`} aria-live="polite">
      <img src={src} alt="Código QR para verificar tu identidad" className="ole-qr__img" />
      {estado === "esperando" && <><p className="ole-qr__estado">Esperando a que escanees</p><p className="ole-qr__ayuda">Vence en {vence}</p></>}
      {estado === "conectado" && <p className="ole-qr__estado">Conectado. Sigue en tu celular</p>}
      {estado === "verificado" && <><p className="ole-qr__estado">Identidad verificada</p><p className="ole-qr__ayuda">Te llevamos al siguiente paso…</p></>}
      {estado === "vencido" && <><p className="ole-qr__estado">Este código venció</p>
        <button className="ole-boton ole-boton--secundaria ole-boton--mediano">Generar otro código</button></>}
    </div>
  );
}
```

```css
.ole-qr { display: grid; justify-items: center; gap: var(--space-8); padding: var(--space-24);
  background: var(--surface-base); border: 1px solid var(--border-default); border-radius: var(--radius-panel); box-shadow: var(--shadow-soft); }
.ole-qr__img { width: 200px; height: 200px; }
.ole-qr--vencido .ole-qr__img { filter: blur(6px); opacity: .5; }
.ole-qr__estado { margin: 0; font: 500 14px/19px var(--font-sans); color: var(--text-primary); }
.ole-qr--verificado .ole-qr__estado { color: var(--ui-success-icon); }
.ole-qr__ayuda { margin: 0; font: var(--type-helper); color: var(--text-secondary); }
```

## Tokens

`--surface-base`, `--border-default`, `--radius-panel`, `--shadow-soft`, `--ui-success-icon`, `--type-helper`.
