# ProgresoAnillos

Origen de extracción: Figma, Modules, **Progreso de anillos** [374:845], Modules 02 [1098:3712].

El progreso de tres objetivos relacionados, con anillos concéntricos y una leyenda. Se usa cuando los objetivos avanzan como una secuencia; para un solo valor se usa la barra de progreso índigo [1282:184], y para los pasos de un formulario, `RielPasos.md`.

## Anatomía

- Tarjeta blanca de radio 20 con tres anillos concéntricos y una leyenda de tres hitos. [374:845]
- Cada anillo tiene pista, tramo en curso y tramo completo. [374:845]
- Título en Geist 20/24, peso 500. Leyenda en Geist 13/16,9, peso 500, con puntos de 8 px del color de cada hito. [374:726]
- En la variante vertical, los anillos empiezan arriba y usan extremos redondeados y un trazo de 12 px. En la horizontal, el conjunto se escala a 100 × 100 px (trazo de unos 10,3 px). [374:726] [374:759]

| Anillo vertical | Radio de la línea central | Pista | Color del tramo en curso y completo |
|---|---|---|---|
| 1, exterior | 51,5 px | `#F1EBF8` | ciruela `#2C104D` |
| 2, medio | 37 px | `#E8F3FF` | índigo `#2C90FF` |
| 3, interior | 22 px | `#EEF8E2` | verde; ver la sección 6 de `SKILL.md` para el default provisorio |

## Variantes

- `Layout` **Vertical**: 232 × 260, título arriba y anillos al centro. [374:845]
- `Layout` **Horizontal**: 296 × 155, anillos a la izquierda y texto a la derecha. [374:845]
- `Estado`: sin iniciar, avance por cada uno de los tres hitos y completo (5 estados). [374:845]

## Reglas

- Cada hito de la leyenda tiene su color. El Figma usa ciruela `#2C104D`, índigo `#2C90FF` y verde `#5C9F1C`. [374:845]
- El verde `#5C9F1C` no está en la paleta de Fundamentos [75:10] ni en los colores de UI [136:180]; ver `decisiones-abiertas.md`.
- Son tres series: la regla «barras de progreso siempre en índigo» [1282:184] no la cubre tal cual. No cambiar los colores hasta que diseño lo confirme.
