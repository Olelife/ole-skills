# BotonFlotanteAyuda

Origen: feedback de Ale del 30/12/2026. El Figma del sistema no tiene un componente para este botón (ver «Pendientes de decisión»).

Botón flotante que abre la ayuda o el asistente desde cualquier pantalla del portal.

## Reglas

- Fondo **sólido** de token (negro \`--action-cta\` o índigo \`--action-indigo\`), nunca transparente.
- Ícono del DS: Ícono/Ayuda (\`assets/icons/nuevo-ayuda.svg\`) [1730:117], en el color de texto del botón.
- \`position: fixed\`, con margen seguro: 24 px desde los bordes en escritorio, 16 px en mobile y por encima de la barra inferior mobile.
- z-index por encima del contenido y por debajo de modales, hojas y toasts.
- No tapa contenido, tablas ni acciones; si coincide con una acción, se corre.
- Forma píldora; si lleva texto, usa el texto del Botón. Si es solo ícono, tiene \`aria-label\`.
- Hover y aparición con \`--motion-fast\`; instantáneo con movimiento reducido.
