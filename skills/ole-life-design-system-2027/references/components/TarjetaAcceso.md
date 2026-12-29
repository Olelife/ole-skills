# TarjetaAcceso

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Un acceso a algo que se puede hacer hoy, sin esperar el alta. Van de a tres, bajo el encabezado "Mientras tanto".

## Estructura

Foto de 104px de alto arriba, y debajo: volanta, título, una descripción y un enlace con flecha. Fondo `papel`, `borde` de 1px, `radius-md` y `sombra-tarjeta`.

## Reglas

- **No usan ni oscuro ni lima.** Esos dos están reservados al módulo y ahí se sostiene la jerarquía. Las tarjetas se diferencian con la foto y con el velo de marca.
- **Cada foto lleva un velo de color propio**, que va de más fuerte arriba a casi nada abajo: `velo-1` al 22% en la de cotizador, `velo-2` al 24% en la de la Academia, `velo-3` al 20% en la de comisiones.
- **El encuadre de la foto es 50% 24%.** Las fotos son 16:9 y la tarjeta es mucho más apaisada, así que el recorte es solo vertical y hay que anclarlo para que la cara entre completa.
- **En el tema gris, la foto va con `filter: grayscale(1)`.** No es un token porque no es un color.
- Mismo borde, mismo padding y misma altura de foto en las tres. Cuando se repite, se alinea.
- En mobile las tres pasan a un carrusel: apiladas medirían 690px contra 210.

## Tokens

`papel`, `borde`, `volanta`, `texto`, `texto-2`, `enlace`, `velo-1`, `velo-2`, `velo-3`, `radius-md`, `sombra-tarjeta`, y los estilos `titulo-4`, `cuerpo-chico` y `volanta-chica`.
