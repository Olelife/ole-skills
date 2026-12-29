# CampoCodigo

Fuente: Figma, Forms · 02 Código de verificación: **Campo de código** [6:75] y **Casilla de código** [6:14]. Flujo: Guías 04 [54:13].

Las seis casillas donde la persona escribe el código que le llegó por correo para verificar su cuenta. [54:13]

## Anatomía

- Seis casillas en fila, de unos 48×50 px cada una, con 8 px de separación. Ancho total 330 px. [6:16]
- Cada casilla: radio 16, fondo blanco, borde 1 px `border/default`. [6:4]
- Dígito centrado, Geist 20/26: Regular en vacío y foco, Medium cuando está lleno. [6:5] [6:9]
- Mensaje debajo, a 10 px, en Geist Regular 12/16. [6:45]

## Estados

| Estado del campo | Casillas | Mensaje |
|---|---|---|
| Recién enviado | la primera en foco (borde índigo + anillo `Olé v1/Foco`), las demás vacías con «0» en negro al 60 % | — [6:15] |
| Escribiendo | las completas con su dígito, la siguiente en foco | — [6:30] |
| Incorrecto | las seis con fondo `#FDEEF3`, borde `#C41E56` y anillo de error | «El código no es correcto. Revísalo e inténtalo de nuevo.» en `#C41E56` [6:45] [6:59] |
| Vencido | las seis con fondo `#F6F6F3` y dígito al 50 % | «Este código venció. Pide uno nuevo para activar tu cuenta.» en negro [6:60] [6:74] |
| Verificado | las seis con borde `#4AAB87` de 1,5 px y dígito `#3C9171` | «Código verificado» en `#3C9171` [163:125] [163:133] |

Estados de la casilla: Vacío, Foco, Lleno, Incorrecto, Vencido, Correcto. [6:14]

## Reglas

- El reenvío usa el Botón «En espera · cuenta regresiva» («Reenviar en 0:42») hasta que termina la cuenta. [135:151]
- Si venció, la acción pasa a pedir un código nuevo.
- El mensaje de error es uno solo para las seis casillas.

## Accesibilidad

- Cada casilla con `aria-label` («Dígito 1» … «Dígito 6») y `inputmode="numeric"`; permitir pegar el código completo.
- El mensaje con `aria-describedby` y `aria-live="polite"`; en incorrecto, `aria-invalid`.
- El estado no depende solo del color: cambia el texto del mensaje.

## Responsive

El Figma no dibuja una variante mobile propia del campo de código. En mobile se usa teclado numérico. [54:20]

## Ejemplo

```tsx
export function CampoCodigo({ estado, mensaje }: { estado: "enviado" | "escribiendo" | "incorrecto" | "vencido" | "verificado"; mensaje?: string }) {
  return (
    <div className={`ole-codigo ole-codigo--${estado}`}>
      <div className="ole-codigo__casillas" role="group" aria-label="Código de verificación">
        {Array.from({ length: 6 }, (_, i) => (
          <input key={i} inputMode="numeric" maxLength={1} aria-label={`Dígito ${i + 1}`}
            disabled={estado === "vencido"} aria-invalid={estado === "incorrecto"} className="ole-codigo__casilla" />
        ))}
      </div>
      {mensaje && <p className="ole-codigo__msg" aria-live="polite">{mensaje}</p>}
    </div>
  );
}
```

```css
.ole-codigo__casillas { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-8); max-width: 330px; }
.ole-codigo__casilla { height: 50px; text-align: center; border-radius: var(--radius-block);
  border: 1px solid var(--border-default); background: var(--surface-base);
  font: 500 20px/26px var(--font-sans); color: var(--text-primary); }
.ole-codigo__casilla:focus { outline: none; border-color: var(--border-focus); box-shadow: var(--focus-ring); }
.ole-codigo--incorrecto .ole-codigo__casilla { background: var(--ui-error-bg); border-color: var(--ui-error); box-shadow: var(--focus-ring-error); }
.ole-codigo--incorrecto .ole-codigo__msg { color: var(--ui-error); }
.ole-codigo--vencido .ole-codigo__casilla { background: var(--surface-section); color: var(--text-eyebrow); }
.ole-codigo--verificado .ole-codigo__casilla { border: 1.5px solid var(--ui-success-border); color: var(--ui-success-icon); }
.ole-codigo--verificado .ole-codigo__msg { color: var(--ui-success-icon); }
.ole-codigo__msg { margin-top: 10px; font: var(--type-helper); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--border-focus`, `--focus-ring`, `--focus-ring-error`, `--ui-error`, `--ui-error-bg`, `--ui-success-border`, `--ui-success-icon`, `--radius-block`, `--type-helper`.
