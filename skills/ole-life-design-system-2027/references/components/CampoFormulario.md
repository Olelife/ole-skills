# CampoFormulario

Origen de extracción: Figma, Forms · 01 Campo de texto, componente **Campo** [5:85]; Forms · 08 Primitivos, **Selector** [579:443] y **Buscador · Mobile** [1007:3018]. Las propuestas de tipos de input [1098:750] son propuestas, no componentes finales.

Un campo de texto con su etiqueta arriba y sus estados.

## Anatomía

- Etiqueta arriba, siempre visible: Geist Medium 12/16 (`Olé v1/Label`), negro. Lo obligatorio lleva `*` en `ui/error` `#C41E56`. [5:12] [5:13]
- Caja de 48 px de alto (50 en mobile, según la descripción del componente), radio 16, fondo blanco `surface/base`, borde 1 px `border/default` `#E0E1DC`, padding izquierdo 14. Separación etiqueta–caja 7 px. [5:14] [5:10]
- Valor y placeholder en Geist Regular 15/20 (`Olé v1/Body Regular`). [5:15]
- Mensaje debajo: ícono de 16 px + texto Geist Regular 12/16 (`Olé v1/Helper`). [5:65]
- Contraseña: botón de ojo de 44×44 a la derecha, Fantasma. [158:194]

## Estados

| Estado | Aspecto |
|---|---|
| Vacío | borde `#E0E1DC`, placeholder de ejemplo («nombre@correo.com») [5:10] |
| Hover | borde negro `border/strong` [163:102] |
| Foco | borde índigo `#2C90FF` + anillo `Olé v1/Foco` (3 px índigo al 35 %) [5:29] |
| Completo | como vacío, con el valor [5:40] |
| Inválido | fondo `ui/error-bg` `#FDEEF3`, borde `#C41E56`, anillo `Olé v1/Foco error`, mensaje con ícono de alerta en `#C41E56` [5:55] |
| Válido | borde `#4AAB87` de 1,5 px, check e ícono `#3C9171` [163:109] |
| Deshabilitado | fondo `surface/section` `#F6F6F3`, borde punteado `#E0E1DC` (4/3), etiqueta al 50 % [5:70] |

Mensajes de ejemplo: «Agrega al menos un número.» [5:24]; «Escribe un correo válido, por ejemplo nombre@correo.com.» [165:131].

## Selector

Campo desplegable de 48 px, radio 16, alineado al Campo, con chevron de 18 px. Estados Default, Focus, Error y Disabled, con los mismos colores que el Campo; el placeholder va en negro al 60 %. [579:398] [579:443]

## Buscador · Mobile

Píldora de 358×44, radio 999, lupa a la izquierda y, con texto, botón para limpiar. Etiqueta «Buscar». [1007:3018]
- Default: borde `#E0E1DC`, placeholder «Buscar por nombre o número», ayuda «Busca por nombre o número de referencia.» [1007:2962]
- Focus: borde índigo 1,5 px + anillo de foco. [1007:2968]
- Error: fondo `#FDEEF3`, borde `#C41E56`, «No encontramos resultados para OLE-99999.» en `#9E1543`. [1007:2990]
- Success: borde `#4AAB87` 1,5 px, «1 resultado encontrado.» en `#3C9171`. [1007:3001]
- Disabled: fondo `#F6F6F3`, texto al 50 %. [1007:3012]

## Buscador · Escritorio

Píldora de 42–48 px, blanca, borde 1 px `#E0E1DC`, **siempre con la lupa** (Ícono/Buscar) de 16 px a la izquierda, placeholder Geist 13,5 negro 60 %. [513:35806] [521:1785]

## Prefijo o sufijo

Para moneda o unidad: un slot de adornment dentro del Input del DS. El `<input>` ocupa todo el ancho restante y todo el alto; un clic en cualquier parte del campo, prefijo incluido, da foco. Mismos estados que el Campo. Montos con `inputmode="decimal"`. El campo con prefijo «US$» mide 48 px, padding horizontal 14, gap 8; prefijo Geist 600 14,5 negro 75 %. En el Figma tiene radio 12 [1290:1691]; se usa el radio 16 del Campo (ver «Pendientes de decisión»).

## Autocompletado

El navegador pinta de celeste el valor autocompletado, a veces solo una parte del campo. Neutralizarlo en todos los inputs, incluido el que tiene botón de ojo:

```css
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px var(--surface-base) inset;
  -webkit-text-fill-color: var(--text-primary);
  transition: background-color 9999s ease-out;
}
.ole-campo:has(input:-webkit-autofill) { background: var(--surface-base); }
```

El estado autocompletado se marca, si hace falta, en todo el contenedor con un token del DS, nunca con el celeste del navegador.

## Reglas

- Etiquetas de campo: Geist 600, 12/15,6. No copiar etiquetas en Plus Jakarta Sans ni en `#0A0E16`.

- La etiqueta va arriba y siempre se ve; el placeholder es un ejemplo y nunca reemplaza a la etiqueta. [5:85]
- Ningún campo vacío queda en blanco: siempre lleva un ejemplo de qué escribir. [54:87]
- El mensaje de error dice qué escribir, no qué hizo mal.
- El error nunca depende solo del color: lleva ícono y mensaje. [54:67]

## Accesibilidad

- `<label for>` asociado al campo; el `*` con `aria-hidden` y el campo con `required`.
- El mensaje se vincula con `aria-describedby`; el campo inválido lleva `aria-invalid="true"`.
- El botón de ojo lleva `aria-label` «Mostrar contraseña» / «Ocultar contraseña». [158:194]
- Foco visible con el anillo `Olé v1/Foco`.

## Responsive

48 px de alto en escritorio y 50 en mobile (descripción del componente Campo [5:85]). En mobile el teclado aparece solo con un campo en foco. [54:20]

## Ejemplo

```tsx
export function Campo({ id, label, required, error, ok, ...props }: {
  id: string; label: string; required?: boolean; error?: string; ok?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const estado = error ? "invalido" : ok ? "valido" : "";
  return (
    <div className="ole-campo">
      <label htmlFor={id} className="ole-campo__etiqueta">
        {label}{required && <span aria-hidden="true" className="ole-campo__req">*</span>}
      </label>
      <input id={id} required={required} aria-invalid={!!error}
        aria-describedby={error || ok ? `${id}-msg` : undefined}
        className={`ole-campo__caja ${estado && `ole-campo__caja--${estado}`}`} {...props} />
      {(error || ok) && <p id={`${id}-msg`} className={`ole-campo__msg ${error ? "es-error" : "es-ok"}`}>{error ?? ok}</p>}
    </div>
  );
}
```

```css
.ole-campo { display: grid; gap: 7px; }
.ole-campo__etiqueta { font: var(--type-label); color: var(--text-primary); }
.ole-campo__req { color: var(--ui-error); margin-left: 3px; }
.ole-campo__caja { height: 48px; padding: 0 14px; border-radius: var(--radius-block);
  background: var(--surface-base); border: 1px solid var(--border-default);
  font: var(--type-body); color: var(--text-primary); }
.ole-campo__caja:hover { border-color: var(--border-strong); }
.ole-campo__caja:focus { outline: none; border-color: var(--border-focus); box-shadow: var(--focus-ring); }
.ole-campo__caja--invalido { background: var(--ui-error-bg); border-color: var(--ui-error); box-shadow: var(--focus-ring-error); }
.ole-campo__caja--valido { border: 1.5px solid var(--ui-success-border); }
.ole-campo__caja:disabled { background: var(--surface-section); border-style: dashed; }
.ole-campo__msg { font: var(--type-helper); display: flex; gap: 7px; align-items: center; }
.ole-campo__msg.es-error { color: var(--ui-error); }
.ole-campo__msg.es-ok { color: var(--ui-success-icon); }
```

## Tokens

`--surface-base`, `--surface-section`, `--border-default`, `--border-strong`, `--border-focus`, `--focus-ring`, `--focus-ring-error`, `--ui-error`, `--ui-error-bg`, `--ui-success-border`, `--ui-success-icon`, `--radius-block`, `--type-label`, `--type-body`, `--type-helper`.
