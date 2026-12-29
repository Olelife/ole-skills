# RielPasos

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Los cuatro pasos del alta en un panel de vidrio sobre la superficie oscura, con el paso en curso en lima.

## Cómo se arma

- **Un panel de vidrio**: `backdrop-filter` de 22px de blur y 180% de saturación, un borde de 1px de gradiente por fuera (de blanco al 42% a blanco al 4%) y una luz interior arriba. Radio `radius-xl`.
- **Una línea vertical** de 2px que une los círculos, de `marca-1` a `marca-2` a `acento`: el mismo recorrido del logo.
- **El paso en curso** lleva el círculo en `acento` con un halo del mismo color al 16%. Los demás, un círculo vacío con borde blanco al 40% sobre `ink-hueco`.
- **El tercer paso** lleva una segunda línea ("Aquí ves cuánto cobras por cada producto") porque es el único cuyo título solo no alcanza.

## Reglas

- **El vidrio necesita algo que refractar.** Sobre `ink` plano es invisible. El orbe difuminado de `marca-1` que va detrás no es decoración.
- Son cuatro pasos y el número está escrito en el titular del módulo ("Estás a cuatro pasos"). Agregar uno obliga a reescribir el titular.
- **Solo vive en el módulo cerrado.** Al desplegarse se va: en la pantalla de verificación pedía leer títulos de pasos que todavía no se pueden tocar.
- En mobile el riel se acuesta: los cuatro pasos en horizontal, con etiquetas de 10,5px, que es el piso legible.

## Tokens

`ink`, `ink-hueco`, `marca-1`, `marca-2`, `acento`, `sobre-acento`, `sombra-vidrio`, `radius-xl`.
