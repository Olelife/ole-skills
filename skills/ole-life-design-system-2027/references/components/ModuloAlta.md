# ModuloAlta

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

El módulo del alta en el Home, cerrado: la única superficie oscura de la pantalla y por eso lo primero que se mira.

## Las capas, de atrás hacia adelante

1. `ink` plano.
2. Un radial que lo levanta hacia la derecha: de `ink-alto` a `ink-medio` a `ink`.
3. **La malla animada**, que ocupa el 70% derecho, donde no hay texto. Ver `movimiento.md`.
4. Un velo que va de opaco a transparente de izquierda a derecha, para que el titular tenga contraste sin tapar la malla.
5. Un orbe difuminado de `marca-1` abajo a la izquierda. Es lo que le da algo que refractar al vidrio.
6. El contenido: saludo, titular, una línea, "Comenzar" y el **RielPasos**.

## Reglas

- **Es el único titular de 40px de la pantalla** (`display`).
- **El CTA es lima**, porque está sobre `ink`. Es el único lugar donde el lima es el botón principal.
- **Se despliega en el mismo lugar**, sin abrir otra pantalla, y pasa a blanco: oscuro es Olé hablándote, blanco es vos trabajando. Al desplegarse se van el saludo, el CTA, la malla y el riel. El botón principal pasa a tinta.
- Alto cerrado: unos 300px. Desplegado: unos 600. Lo de abajo baja, no desaparece.
- En mobile la nav bar se esconde al desplegarse: es una tarea, no una sección.

## Tokens

`ink`, `ink-alto`, `ink-medio`, `marca-1`, `acento`, `sobre-acento`, `malla-linea`, `malla-punto`, `malla-hub`, `sombra-modulo`, `sombra-cta`, `radius-2xl`, y el estilo `display`.
