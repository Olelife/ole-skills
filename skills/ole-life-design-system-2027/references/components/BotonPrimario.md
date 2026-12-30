# BotonPrimario

Origen de extracción: Figma «Olé Life New Design System 2027», página Buttons: componente **Botón** [4:580], guía de variantes [1098:308], ejemplos por fondo [1098:309] y guía de solo ícono [1098:310]. PillButton es legado [1279:28126].

El botón de acción del portal. Cada variante lleva el nombre del caso en que se usa. **Un solo primario por pantalla.** [135:116] Siempre es una píldora (radio 999), salvo Fantasma. [4:580]

## Anatomía

- Contenedor en píldora con auto-layout horizontal. Padding horizontal 30 px en Grande y Mediano; 16 px en Chico. Separación entre ícono y texto 8 px (4 px en Chico). [4:572] [144:119]
- Etiqueta en Geist Medium 15/20 (`Olé v1/Body Medium`); en Chico, Geist Medium 12/16 (`Olé v1/Label`). [4:573] [144:121]
- Ícono opcional a la izquierda o a la derecha [139:298], o solo ícono [158:174].

## Variantes y cuándo usarlas

| Variante | Aspecto | Hover | Cuándo |
|---|---|---|---|
| Principal · fondo oscuro | índigo `action/indigo` `#2C90FF`, texto blanco | `#1A7AE6` [615:10776] | Acción principal sobre negro o ciruela. 52 px en formularios. [135:123] |
| Principal · fondo claro | negro `action/cta` `#000000`, texto blanco | `var(--action-cta-hover)` ciruela `#2C104D` (provisorio, SKILL §6; el componente muestra `#2A2A2A` [615:12700]) | Acción principal sobre blanco, arena o fondos de color. Mismo peso que el índigo. [135:130] |
| Principal · no disponible | negro al 40 % | — | Mientras faltan datos o pasos. Misma forma y tamaño que la principal clara para que no salte el layout. [135:137] |
| Secundaria · salida | blanco, borde 1 px `border/default` `#E0E1DC`, texto negro | fondo `#EAF4FF`, borde índigo [615:12704] | La salida honesta junto a una principal: dice qué cuesta. [135:144] |
| En espera · cuenta regresiva | borde 2 px negro, opacidad 40 % | — | Mientras corre una cuenta regresiva (reenviar código). Se vuelve Secundaria al terminar. [135:151] |
| Acento Ahorro · producto | menta `product/ahorro` `#6FF4AE`, texto negro | `#4FE89A` [615:12708] | Acento del producto Ahorro sobre negro o ciruela y en piezas de Ahorro. **Nunca sobre blanco o arena.** [135:158] |
| Fantasma · sin fondo | solo ícono, sin fondo; radio 12 (Grande y Mediano) o 10 (Chico) | fondo `#F3F4F6` [615:12752] | Cerrar, contraer, más acciones. [154:274] |

Ejemplos por fondo [1098:309]: sobre negro, principal índigo «Continuar» con secundaria «Ahora no»; sobre blanco, principal negra «Crear cuenta», no disponible, secundaria «Volver a escanear mi documento» y espera «Reenviar en 0:42»; sobre ciruela, principal menta «Cotizar ahora» y secundaria «Ver planes»; sobre índigo, principal negra «Activar» y secundaria «Más tarde»; sobre Ahorro y sobre Vida, principal negra; sobre arena, principal negra «Continuar» y secundaria «Volver».

## Tamaños

| Tamaño | Alto | Padding horizontal | Texto |
|---|---|---|---|
| Grande | 52 px | 30 px | Geist Medium 15 |
| Mediano | 46 px | 30 px | Geist Medium 15 |
| Chico | 38 px | 16 px | Geist Medium 12 |

Fuente: [139:288], [4:572], [139:156], [144:119]. La guía dice «46px» para la Secundaria [135:144]; en el componente la Secundaria existe en los tres tamaños.

## Solo ícono

Cuadrado de 52, 46 o 38 px; circular en Principal, Secundaria y Ahorro; Fantasma sin fondo. [158:174] Se usa cuando el símbolo es universal y el contexto lo explica (cerrar, más acciones, quitar, sumar o restar, avanzar en una tarjeta); si el significado es dudoso, se usa texto. [4:580]

| Caso | Medida | Equivale a |
|---|---|---|
| Flecha «Conoce más» de ProductCard | 40×40, círculo negro; en Retiro, blanco con flecha negra | Principal · fondo claro, Chico; Retiro: Secundaria [158:182] |
| Mostrar contraseña | 44×44, sin fondo | Fantasma, Mediano [158:194] |
| Cerrar aviso (Toast) | 36×36, radio 10 | Fantasma, Chico [158:206] |
| Cerrar modal y Modal para compartir | 44×44, radio 12 | Fantasma, Mediano [158:218] |
| Contraer menú | 28×28, radio 8 | Fantasma; más chico que Chico [158:230] |
| Filtros en mobile | 44×44, círculo blanco con borde | Secundaria, Mediano [158:242] |
| Selector de vista Tabla / Pipeline | 38×36 | Activa: Secundaria Chico; inactiva: Fantasma Chico [158:254] |
| Acciones de tarjeta (puntos) | 32×32, radio 8 | Fantasma, Chico [158:266] |
| Disminuir / aumentar monto | 48×48, cuadrado con borde | Secundaria, Mediano [158:278] |

En mobile, en las vistas de detalle, se priorizan botones de solo ícono para acciones secundarias. [1282:185]

## Estados

- **Hover:** ver tabla de variantes. Los botones con fondo suman una sombra `0 4px 12px -2px` ciruela oscuro al 16 %. [615:12700]
- **No disponible:** negro al 40 %, sin hover. [4:574]
- **Foco:** el Figma no dibuja el foco del Botón; se usa el anillo `Olé v1/Foco` (3 px índigo al 35 %). [101:49]
- **Carga:** sin fuente en Figma. No usar «no disponible» como estado de carga (regla del PillButton legado [93:125]).

## Sí / No

- Sí: un solo primario por pantalla. [135:116]
- Sí: el texto dice qué pasa («Volver a escanear mi documento», no «No»). [135:144]
- Sí: CTAs y selectores activos en negro o índigo con texto blanco, sin borde. [1282:183]
- No: índigo sobre índigo. [1282:183]
- No: Acento Ahorro sobre blanco o arena. [135:158]
- No: usar PillButton en pantallas nuevas del portal; es legado. [1279:28126]

## Accesibilidad

- Sin texto visible, el botón necesita nombre accesible (`aria-label`, por ejemplo «Cerrar», «Más acciones»). [158:174]
- Área táctil mínima 38 px; en mobile, preferir Mediano o Grande. [4:580]
- Un botón no disponible es `<button disabled>`.
- Contraste: la etiqueta blanca sobre índigo da 3,21:1, debajo de AA para texto normal. Es una decisión de diseño registrada en la guía del PillButton y sigue abierta. [93:206]

## Responsive

Mismos tamaños en escritorio y mobile. En formularios, Grande (52 px). En mobile, los botones de solo ícono de 44 px o más para acciones secundarias. [1282:185]

## Ejemplo

```tsx
type Variante = "principal-claro" | "principal-oscuro" | "secundaria" | "espera" | "ahorro" | "fantasma";

export function Boton({
  variante = "principal-claro",
  tamano = "grande",
  disabled,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; tamano?: "grande" | "mediano" | "chico" }) {
  return (
    <button className={`ole-boton ole-boton--${variante} ole-boton--${tamano}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
```

```css
.ole-boton { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-8);
  height: 52px; padding: 0 var(--button-lg-pad-x); border: 0; border-radius: var(--radius-pill);
  font: var(--type-body-medium); cursor: pointer; }
.ole-boton--mediano { height: 46px; }
.ole-boton--chico { height: 38px; padding: 0 var(--space-16); font: var(--type-label); gap: var(--space-4); }
.ole-boton--principal-claro { background: var(--action-cta); color: var(--action-cta-text); }
.ole-boton--principal-claro:hover { background: #2a2a2a; } /* [615:12700]; ver decisiones abiertas */
.ole-boton--principal-oscuro { background: var(--action-indigo); color: var(--action-indigo-text); }
.ole-boton--principal-oscuro:hover { background: var(--action-indigo-hover); }
.ole-boton--secundaria { background: var(--surface-base); color: var(--text-primary); border: 1px solid var(--border-default); }
.ole-boton--secundaria:hover { background: #eaf4ff; border-color: var(--action-indigo); }
.ole-boton--espera { background: transparent; color: var(--text-primary); border: 2px solid var(--brand-black); opacity: .4; }
.ole-boton--ahorro { background: var(--product-ahorro); color: var(--text-primary); }
.ole-boton--fantasma { background: transparent; border-radius: var(--radius-fantasma-md); width: 46px; padding: 0; }
.ole-boton:disabled { background: var(--action-cta); color: var(--action-cta-text); opacity: .4; cursor: not-allowed; }
.ole-boton:focus-visible { outline: none; box-shadow: var(--focus-ring); }
```

## Tokens

`--action-cta`, `--action-cta-text`, `--action-indigo`, `--action-indigo-hover`, `--product-ahorro`, `--surface-base`, `--border-default`, `--radius-pill`, `--radius-fantasma-md`, `--radius-fantasma-sm`, `--button-lg-pad-x`, `--focus-ring`, `--type-body-medium`, `--type-label`.
