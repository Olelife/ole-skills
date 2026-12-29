# ChipInvitacion

Fuente: Figma, Forms · 03 Contraseña e invitación, **Chip de invitación** [7:44]. Flujo: Guías 04 [54:11].

La píldora que dice quién invitó a la persona, arriba del formulario de creación de cuenta. [54:11]

## Anatomía

- Píldora (radio 999), fondo blanco, borde 1 px. [7:15]
- Avatar circular con iniciales, con degradado de índigo a lila; iniciales en ciruela. [7:16]
- Texto Geist Medium 12/16 (`Olé v1/Label`): «Te invitó Laura Méndez». [7:20]

## Variantes

| Variante | Alto | Avatar | Borde |
|---|---|---|---|
| Normal · Claro | 40 px | 26 px | `#E0E1DC` [7:15] |
| Normal · Oscuro | 40 px | 26 px | blanco [7:21] |
| Chico · Claro | 32 px | 20 px | `#E0E1DC` [7:27] |
| Chico · Oscuro | 32 px | 20 px | blanco [7:33] |

Claro es para fondos claros; Oscuro, para fondos oscuros. El chip mantiene fondo blanco en los dos.

## Reglas

- Va junto al logo, arriba del formulario. En mobile, el logo y el chip van fuera de la foto. [54:19]
- En «Crea tu contraseña», debajo del correo, va «Para … · Cambiar», que vuelve al paso anterior. [54:12]

## Accesibilidad

Es texto, no un control: no recibe foco. El nombre de quien invita va completo.

## Responsive

Normal en escritorio; Chico cuando hay poco espacio (descripción del componente). [7:44]

## Ejemplo

```tsx
export function ChipInvitacion({ nombre, iniciales, tamano = "normal", fondo = "claro" }: {
  nombre: string; iniciales: string; tamano?: "normal" | "chico"; fondo?: "claro" | "oscuro";
}) {
  return (
    <span className={`ole-chip-invitacion ole-chip-invitacion--${tamano} ole-chip-invitacion--${fondo}`}>
      <span className="ole-chip-invitacion__avatar" aria-hidden="true">{iniciales}</span>
      Te invitó {nombre}
    </span>
  );
}
```

```css
.ole-chip-invitacion { display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 16px 0 6px;
  border-radius: var(--radius-pill); background: var(--surface-base); border: 1px solid var(--border-default);
  font: var(--type-label); color: var(--text-primary); }
.ole-chip-invitacion--oscuro { border-color: var(--brand-white); }
.ole-chip-invitacion--chico { height: 32px; padding-right: 12px; gap: 8px; }
.ole-chip-invitacion__avatar { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center;
  background: linear-gradient(135deg, var(--brand-indigo), var(--brand-lilac)); color: var(--brand-plum);
  font: 600 10px/1 var(--font-sans); }
.ole-chip-invitacion--chico .ole-chip-invitacion__avatar { width: 20px; height: 20px; }
```

## Tokens

`--surface-base`, `--border-default`, `--brand-white`, `--brand-indigo`, `--brand-lilac`, `--brand-plum`, `--radius-pill`, `--type-label`.
