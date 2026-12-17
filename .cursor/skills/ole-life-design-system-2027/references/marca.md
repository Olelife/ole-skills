# Marca

El wordmark de Olé Life y su isotipo. **Los dos son monocromos y blancos, con transparencia.**

- **Sobre oscuro** se usan tal cual.
- **Sobre claro** no hay otra versión del archivo: se pintan con CSS `mask`, usando el token `marca-logo` como color de relleno. Así un cambio de marca es un reemplazo y no dos.

```css
.logo {
  width: 235px; height: 58px;
  background: var(--marca-logo);
  -webkit-mask: url(ole-logo.webp) left center / contain no-repeat;
          mask: url(ole-logo.webp) left center / contain no-repeat;
}
```

Alto mínimo legible: 28px. Aire mínimo arriba y abajo: la altura de la "O".
