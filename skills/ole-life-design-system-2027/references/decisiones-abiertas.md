# Lo que el sistema todavía no resuelve

Huecos del sistema, no del producto. Los pendientes de cada pantalla están en el diseño de esa pantalla (handoff). Cada punto dice qué cambia según la respuesta.

## Color

**Falta el color de éxito.** El rojo de error ya existe (30/10) pero el verde no. Por eso "Verificado" es un tilde negro, "Link copiado" es un tilde con fondo lima suave y "Vencido" es gris. Hace falta decidir si el éxito lleva color. Quien diseñe el rechazo de un documento también tiene que decidir si reutiliza el rojo de error o define uno propio.

## Componentes

**No hay estado de error de servidor.** Un error de campo está resuelto. Lo que no existe es el aviso de bloque cuando falla algo que no es de un campo: sin conexión, un correo ya invitado, un servicio caído. `error-fondo` está pensado para eso, pero no está diseñado.

**Las banderas representan países, no idiomas.** Español con la de España e inglés con la de Estados Unidos es una convención, no una verdad: a un asesor mexicano o británico puede no representarlo. Si molesta, la alternativa es el nombre del idioma solo, sin bandera.

## Tour

**Disparo del tour.** No está definido si el tour de bienvenida aparece solo en la primera sesión o únicamente a pedido, ni dónde se guarda que la persona ya lo vio (en el dispositivo o en la cuenta). Si es en el dispositivo, quien cambia de celular lo vuelve a ver.

## Imágenes

**Las dos del Modo D comparten vestuario** (campera ocre sobre denim) porque la plantilla lo pide. Si van juntas, fijar un color distinto por imagen.

**Falta regenerar** algunas del Modo D con la línea de casting y de clase.


## Abierto después del rebranding Olé v1

- **Editorial Today no está cargada en el repo** [75:226]. Mientras tanto los titulares van en Geist, y en los PDFs se usó Geist Serif. Falta definir cuándo se carga la fuente de marca.
- **Hover del CTA negro:** Fundamentos define `action/cta-hover` → ciruela [75:151] y el PillButton Black pasa a ciruela en hover [93:142]; el componente Botón «Principal · fondo claro» pasa a `#2A2A2A` [615:12700]. La skill usa el valor del componente Botón para el portal y deja ciruela para las piezas de marca con PillButton.
- **Sombras:** Fundamentos dice que el sistema no usa sombras de elevación [75:441], pero los componentes usan `Sombra suave` y `Sombra elevada`. Se usan solo donde el componente las tiene.
- **Contraste del índigo:** la guía del PillButton marca que la etiqueta blanca sobre índigo da 3,21:1, debajo de AA [93:206]. El Botón «Principal · fondo oscuro» usa esa misma combinación.
- **Volanta Light** negro 50 % da 3,98:1 [96:571] y el **copyright** blanco 45 % da 4,23:1 [96:770]. El Figma propone corregirlos, pero no los cambió.
- **Anillo de error** `Olé v1/Foco error` sigue en `#B3213F` [101:50], el rojo anterior, mientras el error vigente es `#C41E56`.
- **Small:** Fundamentos indica 14/19 [75:322] y el estilo `Olé v1/Small` 14/16.
- **Tipos de input** [1098:750] y las secciones «Exploración» de Cards e Indicadores son propuestas, no componentes finales.
- Los archivos de `components/` están reescritos contra el Figma. Quedan sin fuente en el Figma rebrandeado: las animaciones de ambiente (malla, pulso, lectura), el riel oscuro de pasos y la asignación de fotos por modo A–D.

## Encontrado en la revisión completa del archivo (29/12/2026)

- **Menú de tres puntos en tablas:** la regla de tablas pide «columna fija de acciones a la derecha con menú de 3 puntos» [1282:87] y existe el «Menú de acciones» [32:278], pero el ícono «Ícono lista/Puntos verticales» dice «OBSOLETO en tablas y filas: las acciones van visibles con instancias de Botón (sin menú de tres puntos)» [18:33]. La skill mantiene el menú ⋮ hasta que diseño lo confirme.
- **Progreso de anillos** [374:845] (`components/ProgresoAnillos.md`): uno de los hitos usa verde `#5C9F1C`, que no está en la paleta. Falta confirmar si es un color válido o si debe pasar a un token.
- **Top bar mobile:** el componente mide 70 px en Sección [1005:5910] y la regla dice 68 px [1282:127].
- **Breadcrumb:** la descripción dice separador «>» con Icon/Chevron right [1006:1881].
- **Documentos:** algunos documentos existentes conservan textos en Plus Jakarta Sans y los estilos de color `N-600` `#506878` y `A-300` `#2E88B5`, anteriores al rebranding.
- **Variables:** no se pudieron leer por API (falta el permiso `file_variables:read`); los nombres de variables salen de Fundamentos y de las descripciones de componentes.
- **Documentación anterior al rebranding:** la documentación de [1311:1804] y [1070:3493] todavía nombra lima, periwinkle, Plus Jakarta Sans y el tema gris. Para esos componentes valen las fichas de `components/` y `tokens.css`.

## Pendientes de decisión · relevamiento del 30/12/2026

Cada pendiente tiene la recomendación de esta skill, que se aplica como default provisorio hasta que diseño decida.

| Pendiente | Qué falta | Recomendación |
| --- | --- | --- |
| Editorial Today | No hay archivo de fuente ni licencia. La sección «Contornos Editorial Today» [1451:463] son títulos convertidos a vectores, no un archivo de fuente. Mientras tanto se usa Geist como reemplazo. | Pedir el archivo woff2 y la licencia a diseño. Mientras tanto, mantener Geist con el fallback declarado en `--font-display`. |
| Título de cabecera | Componentes 42/48 y 26/29,12; pantallas aprobadas 32. | 32 px en escritorio y 28 px en mobile. |
| Acciones índigo de cabecera | Las pantallas usan acciones índigo con texto blanco y secundarias de contorno `#0A5BC0`. | Tratarlas como variantes de la cabecera y confirmar con diseño. |
| Blanco sobre índigo | 3,21:1; el default provisorio usa texto negro, las pantallas usan blanco. | Mantener el default provisorio de texto negro hasta que diseño confirme; si diseño aprueba el blanco de las pantallas, actualizar el default. |
| Radio 14 | Pantallas 14, componente Tabla 16. | `--radius-portal` 14 px. |
| Esquinas de tabla | Primero se pidieron esquinas rectas y después seguir el Figma exacto. | Seguir el Figma: esquinas redondeadas del contenedor, con el pie adentro. |
| Tabs de sección | Componente 48/15; pantallas 52/17. | 52 px y 17 px. |
| Modal de 480 px | Contra 440 px del modal base. | 480 px como variante ancha. |
| Línea de agarre | Hojas nuevas con línea [1290:1797]; guía anterior sin línea [54:103]. | Mostrarla donde el diseño de la hoja la trae; confirmar. |
| Popover de columnas | Componente radio 16 y opciones de 44; pantalla radio 12 y opciones de 34. | Usar el de la pantalla. |
| Campo con prefijo | Radio 12 en el Figma [1290:1691]. | Radio 16 del Campo. |
| Botón flotante de ayuda | Sin componente en el sistema. | Usar la ficha [BotonFlotanteAyuda.md](components/BotonFlotanteAyuda.md) y pedir el componente a diseño. |
| Pendientes por resolver del Figma [1099:598] | Son del sistema anterior: color de éxito, error de servidor, login oscuro, tour, recupero, invitación y fotos. | El color de éxito ya existe en Olé v1. Mantener los demás como abiertos de producto, sin bloquear el portal. |
