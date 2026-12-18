# Tipografía

La familia del portal es Plus Jakarta Sans. La comparación sobre el módulo y el menú dejó esta familia. Outfit quedó afuera.

Carga la variable con itálicas.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap">
```

El stack es el de `tokens.css`.

```css
font-family: var(--font-sans);
```

El tamaño, el peso, el interlineado y el tracking salen de `tokens.css` (`--text-display`, `--text-titulo-1` y el resto, o las clases `.display`, `.titulo-1`, `.cuerpo`).

Una escala anterior usaba display a 32px y peso 600, y cuerpo a 13px. El código usa `tokens.css`. El titular del módulo cerrado es `.display`, 40px y peso 700, y es el único de ese tamaño en la pantalla.
