# Marca · Logo y spark

Fuente: Fundamentos 01 · Logo [1379:10769], guía «Logo · Guía de uso» [96:389], guía «Icon/Spark · Guía de uso» [96:312] y página Íconos [1098:3979].

## El logo

El logotipo «Olé» lleva la **spark dentro de la O**. El componente oficial `Logo` [70:15] tiene una sola propiedad, `Variant`, con cuatro variantes. Medida base **120 × 60,5 px**, proporción **120:60,5**. Se usa siempre como instancia: no se redibuja ni se recolorea. [1379:10771]

| Variante | Colores | Cuándo | Fondos | Archivo |
|---|---|---|---|---|
| Black | wordmark `text/primary` + spark `icon/spark` | Versión principal sobre fondos claros | `surface/base`, `surface/section` | `assets/ole-logo-black.svg` |
| White | wordmark `text/inverse` + spark `icon/spark` | Versión principal sobre fondos oscuros; es la del footer, sobre ciruela | `surface/deep`, `surface/deep-black` | `assets/ole-logo-white.svg` |
| MonoBlack | todo `text/primary` | Fondos de color donde la spark Indigo no contrasta, o una tinta | `product/ahorro`, `surface/brand`, `product/vida` | `assets/ole-logo-monoblack.svg` |
| MonoWhite | todo `text/inverse` | Fondos oscuros o fotografía oscura a una tinta; invisible sobre blanco o piedra | `surface/deep-black`, `surface/deep` | `assets/ole-logo-monowhite.svg` |

Cuando la spark va en color, es siempre Indigo Blue `icon/spark` (#2C90FF). [1379:10775]

Los archivos son SVG exportados del componente oficial. Ya traen sus colores: no se pintan con `mask` ni se les cambia el color.

## Spark como marca sola

`Icon/Spark` [70:10] es la spark sin el wordmark, `assets/ole-spark.svg`. Acompaña al logo, no lo reemplaza. [1379:10860]

- **Menú lateral contraído:** 31 × 31 px, reemplaza al logo. [1379:10867]
- **Acento decorativo:** spark grande y sutil detrás del contenido, en paneles y cabeceras. No funciona como logo. [1379:10875]
- **Menú de cuenta y perfil:** marca de agua de 124 a 164 px en el menú de cuenta de escritorio y en la hoja Más de mobile. [1379:10883]
- **Logo completo:** cuando hay lugar para el wordmark (páginas sin menú, menú lateral ampliado, top bar, footer), va el logo completo. [1379:10906]
- Es un ornamento, no un ícono de interfaz: no sirve como botón ni como viñeta. [96:323]
- Decorativa: `aria-hidden`. Contraste 5,08:1 sobre ciruela, 6,54:1 sobre negro, 3,21:1 sobre blanco (solo tamaños grandes); sobre Indigo desaparece. [96:336]
- No ponerla sobre fondos Indigo: por eso ClosingSection la apoya sobre una base ciruela. No deformarla, rotarla ni cambiarle el color. Tamaño mínimo propuesto: 24 px (propuesta a validar con Marca). [96:344]

## Tamaños estándar

Todos mantienen la proporción 120:60,5. Se escala la instancia completa, nunca un lado por separado. [1379:10912]

| Uso | Medida |
|---|---|
| Base: páginas sin menú, portada y footer | 120 × 60,5 px |
| Top bar mobile de nivel raíz | 100 × 50,4 px |
| Menú lateral de escritorio ampliado | 96 × 48,4 px |
| Header de proceso por pasos | 90 × 45,4 px |
| Top bar mobile de navegación | 63 × 32 px |
| Menú lateral con acceso limitado | 57,5 × 29 px |

Ancho mínimo en pantalla propuesto: 80 px (propuesta a validar con Marca). [96:426]

## Reglas de uso

Sí [1379:11028]:
- Elegir la variante según el fondo.
- Usar siempre uno de los SVG oficiales de `assets/` (tabla de variantes).
- Escalar en proporción 120:60,5.
- Dejar un área de respiro de media altura del logo por todos los lados.
- Sobre fondos de color donde la spark Indigo no contrasta, usar MonoBlack.

No [1379:11045]:
- Estirar, deformar, rotar ni agregar sombras o efectos.
- Recolorear el wordmark ni la spark fuera de las cuatro variantes. **Nunca en lima.**
- Usar White ni MonoWhite sobre fondos claros o piedra.
- Redibujar el logo, ni reemplazar la O.
- Separar la spark del wordmark dentro del logo.

Contraste de referencia: MonoWhite sobre ciruela 16,30:1, sobre negro 21,00:1, sobre Indigo 3,21:1 (solo tamaños grandes). MonoBlack sobre Indigo 6,54:1 y sobre lila 9,08:1. [96:417]

## Logo anterior

`assets/ole-logo.webp` y `assets/ole-isotipo.webp` son el logo anterior al rebranding (asterisco a la izquierda de «olé», blanco monocromo pintado con `mask`). No se usan en pantallas nuevas.
