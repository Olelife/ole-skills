# BotonPrimario

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

La acción principal de una pantalla. **Lima sobre superficie oscura, tinta sobre superficie blanca**: mismo peso y jerarquía, color opuesto. Desde el login (30/10) es **siempre una píldora**, en escritorio y en mobile.

## Cuándo usar cada uno

| Variante | Fondo | Dónde |
|---|---|---|
| Lima, píldora | `acento` sobre `sobre-acento`, con `sombra-cta` | "Comenzar" del módulo cerrado, y la acción principal sobre cualquier fondo `ink` (el login oscuro). Solo sobre `ink`. |
| Tinta, píldora | `tipo-2` sobre `papel`, `radius-full` | La acción de un formulario, en escritorio y mobile: "Continuar", "Crear cuenta", "Verificar cuenta", "Ir a mi inicio". |
| Deshabilitado | `fondo-1`, texto `inerte-texto` en peso 600, borde de 1px en `marca-1` al 14% y una luz interior blanca arriba | Mientras falta algo para poder avanzar: un campo vacío o requisitos sin cumplir. Misma forma y tamaño que la tinta, para que no salte el layout al habilitarse. |
| Secundario | `papel` con `borde`, texto `texto` | La salida honesta: "Volver a escanear mi documento". Pesa lo mismo que la principal. |
| Inerte | `papel` con `borde`, texto `texto-2` | Mientras hay una cuenta regresiva: "Reenviar en 0:42". Sin esto se manda el mismo correo cinco veces. |

## Reglas

- **El lima no se usa sobre blanco.** No llega a 4,5:1. Es el motivo de que el botón cambie al desplegarse el módulo.
- Un solo botón primario por pantalla.
- El texto del botón dice qué pasa. El secundario nunca es "No" o "Cancelar" a secas: dice qué cuesta.
- Altura de 52px en formularios (escritorio y mobile) y 46px en el resto.
- Un botón deshabilitado es un `<button disabled>`, nunca un enlace. Cuando se habilita pasa a `<a>` o `<button>` en tinta sin cambiar de tamaño.

## Tokens

`acento`, `sobre-acento`, `sombra-cta`, `tipo-2`, `papel`, `borde`, `texto`, `texto-2`, `fondo-1`, `inerte-texto`, `marca-1`, `radius-full`.
