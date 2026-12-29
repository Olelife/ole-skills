# Tipografía

Fuente: Fundamentos 03 · Tipografía [75:222], estilos de texto «Olé v1/…» del archivo y Reglas de uso 05 [1282:151].

**Dos familias:** Editorial Today para titulares y caption, Geist para la interfaz. [75:224] El Figma aclara que Editorial Today todavía no está cargada en el repo [75:226]. Mientras no esté disponible, la implementación usa **Geist** en su lugar para los titulares de pantalla, y en los PDFs implementados se usó **Geist Serif** como reemplazo, aunque el Figma de los documentos ya usa Editorial Today [1352:46209]. Cuando Editorial Today esté cargada, los estilos de titular vuelven a ella. Plus Jakarta Sans y Outfit ya no se usan.

## Editorial Today · titulares y caption

| Estilo | Token | Tamaño / interlineado · tracking |
|---|---|---|
| Title | `type/title` | 150 / 150 · −3 % |
| H1 | `type/h1` | 100 / 108 · −3 % |
| H2 | `type/h2` | 75 / 68 · −3 % |
| H3 | `type/h3` | 60 / 65 · −3 % |
| Modal title | `type/modal-title` | 32 / 36 · −2 % · SemiBold · modal, hoja inferior y paneles [188:2742] |
| Caption | `type/caption` | 20 / 28 · 0 |
| Tittles-Documents | `type/document-title` | 28 / 32 · 0 · títulos de PDFs [1352:46209] |

## Geist · interfaz

| Estilo | Token | Tamaño / interlineado · tracking |
|---|---|---|
| H4 | `type/h4` | 36 / 44 · −3 % |
| Section | `type/section` | 44 / 44 · −3 % |
| Paragraph | `type/paragraph` | 24 / 32 · −2 % |
| Card title | `type/card-title` | 34 / 40 · 0 |
| Title M | `type/title-m` | 30 / 36 · −2 % |
| Quote | `type/quote` | 30 / 38 · 0 |
| Title S | `type/title-s` | 26 / 32 · −2 % |
| Title S Medium | `type/title-s-medium` | 26 / 32 · −2 % · Medium · tarjeta del tour [194:45] |
| CTA | `type/cta` | 20 / 24 · 0 · Medium |
| Body Regular | `type/body` | 15 / 20 · 0 |
| Body Medium | `type/body` | 15 / 20 · 0 · Medium |
| Small | `type/small` | 14 / 16 · 0 (Fundamentos muestra 14 / 19 [75:322]; el estilo oficial dice 14 / 16) |
| Label | `type/label` | 12 / 16 · Medium |
| Helper | `type/helper` | 12 / 16 · Regular · ayuda y mensajes de campos [138:16] |
| Eyebrow | `type/eyebrow` | 12 / 16 · +8 % · Medium · MAYÚSCULAS |
| OTP | `type/otp` | Geist Mono SemiBold 40 / 48 · tracking 12 px · 6 dígitos [239:4295] |

## Jerarquía

- `Olé v1/Title` (Editorial Today) queda reservado para el título principal de pantalla en la cabecera. [1282:161]
- `Olé v1/Modal title` (Editorial Today SemiBold 32/36) va en modales, ventanas emergentes, hojas inferiores y avisos. [1282:162]
- Subtítulos, cuerpos, tablas y etiquetas en Geist: Body Regular / Medium 15/20, Small 14/16, Label 12/16. [1282:163]
- Usar los estilos oficiales; evitar estilos locales sueltos. [1282:164]

## Carga

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@600&display=swap">
```

Editorial Today no está en Google Fonts: se sirve desde los archivos de la marca cuando estén disponibles.

```css
font-family: var(--font-sans);
font: var(--type-body);
```
