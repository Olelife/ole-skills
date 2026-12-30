# Formato de números, montos, porcentajes y fechas

Origen: feedback de Ale del 30/12/2026 y montos del Figma [1281:1056] [1281:1059] [521:1892] [1290:1595] [30:41].

## Reglas (INT)

1. **Formato en-US**: coma para miles y punto para decimales. Ejemplos: \`US$ 250,000\`, \`US$ 52,840.00\`, \`US$ 2,480.00\`, \`88.4%\`.
2. **Un solo formateador del DS** para montos, números y porcentajes. Ninguna pantalla ni componente formatea por su cuenta.
3. Prefijo \`US$\` seguido de un espacio.
4. Un monto entero se muestra sin decimales (\`US$ 350\`, \`US$ 2,000\`). Un monto con centavos se muestra con dos decimales (\`US$ 52,840.00\`, \`US$ 184.50\`). En totales y desgloses se usan dos decimales cuando el diseño los muestra.
5. Redondear antes de decidir si el monto es entero: 1.999 → \`US$ 2\`, no \`US$ 2.00\`. Nunca mostrar \`− US$ 0.00\` ni \`-0%\`.
6. Marcadores compactos de metas: \`US$ 25K\`.
7. El formato del DS 2027 solo aplica con el flag del diseño 2027 activo. Con el flag apagado se conserva el formato anterior de esa pantalla.
8. Fechas abreviadas: \`04/Sep/2026\`, \`Mié 09/Sep\`; rangos con guion largo \`01/Jul – 31/Dic\`.

## Ejemplo

\`\`\`ts
export function formatUsd(value: number, decimals?: 0 | 2) {
  const rounded = Math.round(value * 100) / 100 || 0; // evita -0
  const digits = decimals ?? (Number.isInteger(rounded) ? 0 : 2);
  const sign = rounded < 0 ? "− " : "";
  return sign + "US$ " + new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Math.abs(rounded));
}
export const formatPercent = (v: number) => (Math.round(v * 10) / 10 || 0).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%";
\`\`\`
