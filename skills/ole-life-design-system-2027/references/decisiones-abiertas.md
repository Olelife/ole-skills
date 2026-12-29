# Lo que el sistema todavía no resuelve

Huecos del sistema, no del producto. Los pendientes de cada pantalla están en su flujo. Cada punto dice qué cambia según la respuesta.

## Color

**Falta el color de éxito.** El rojo de error ya existe (30/10) pero el verde no. Por eso "Verificado" es un tilde negro, "Link copiado" es un tilde con fondo lima suave y "Vencido" es gris. Hace falta decidir si el éxito lleva color. Quien diseñe el rechazo de un documento también tiene que decidir si reutiliza el rojo de error o define uno propio.

## Componentes

**No hay estado de error de servidor.** Un error de campo está resuelto. Lo que no existe es el aviso de bloque cuando falla algo que no es de un campo: sin conexión, un correo ya invitado, un servicio caído. `error-fondo` está pensado para eso, pero no está diseñado.

**El login sobre oscuro es una exploración.** Hay una versión del login con el panel en `ink` y la malla animada detrás. Si se adopta, la regla "el color vive en la oscuridad" pasa a valer también para la entrada al portal, y los campos sobre oscuro (vidrio) necesitan sus estados de foco y error, que hoy no existen.

**Las banderas representan países, no idiomas.** Español con la de España e inglés con la de Estados Unidos es una convención, no una verdad: a un asesor mexicano o británico puede no representarlo. Si molesta, la alternativa es el nombre del idioma solo, sin bandera.

## Tour

**Cuándo aparece solo.** El diseño supone que la bienvenida se ofrece la primera vez que el asesor entra al Home y que después solo se abre a pedido. No está definido si "la primera vez" es la primera sesión o la primera con contrato, ni dónde se guarda que ya lo vio (en el dispositivo o en la cuenta). Si es en el dispositivo, un asesor que cambia de celular lo ve otra vez.

**El tour de la tarea.** El alta desplegada es una tarea, no una sección, y no lleva tour. Si algún día hace falta explicar un paso del alta, no es este componente: sería una ayuda dentro de la pantalla.

## Recupero de contraseña

**Cuántos códigos se pueden pedir.** Se asumió el mismo comportamiento que al verificar la cuenta: reenvío tras 0:45 y vencimiento a los 10 minutos. Si hay un límite de pedidos (por hora o por día), hace falta diseñar el aviso, que sería un bloque de error de servidor, hoy sin diseñar.

**Qué pasa con las sesiones abiertas.** No está definido si cambiar la contraseña cierra la sesión en los demás dispositivos. Si lo hace, el paso 7 tiene que decirlo.

**Si la contraseña nueva puede ser igual a la anterior.** El sistema no lo valida hoy: `RequisitosContrasena` tiene tres ítems fijos. Si se valida, hace falta un cuarto ítem o un mensaje propio.

**El correo con el código.** Existe el del alta (`Email-OTP`); el del recupero tiene que decir que alguien pidió cambiar la contraseña y qué hacer si no fue la persona. No está dibujado.

## Invitación por formulario

**Cuándo se crea la invitación.** Con las tres acciones desde el principio, se asumió que se crea al tocar la primera (copiar o mandar). Si el sistema necesita crearla antes, cambia el orden de los estados.

**Qué pasa si se editan los datos después de mandar.** El formulario sigue editable tras "Link copiado" o "Enviado a …". No está definido si el link anterior sigue valiendo o se regenera.

## Imágenes

**Hay una foto repetida.** La del login y la de la tarjeta "Crea tu primer prospecto" son la misma. Conviene cambiar una.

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
- **Menú:** la guía de navegación no lista Reportes [53:20], pero el menú lateral actual lo incluye [1088:1717].
- Los archivos de `components/` están reescritos contra el Figma. Quedan sin fuente en el Figma rebrandeado: las animaciones de ambiente (malla, pulso, lectura), el riel oscuro de pasos, el módulo oscuro del alta, el login sobre oscuro y la asignación de fotos por modo A–D.

## Encontrado en la revisión completa del archivo (29/12/2026)

- **Menú de tres puntos en tablas:** la regla de tablas pide «columna fija de acciones a la derecha con menú de 3 puntos» [1282:87] y existe el «Menú de acciones» [32:278], pero el ícono «Ícono lista/Puntos verticales» dice «OBSOLETO en tablas y filas: las acciones van visibles con instancias de Botón (sin menú de tres puntos)» [18:33]. La skill mantiene el menú ⋮ hasta que diseño lo confirme.
- **Tu progreso semanal** [374:845]: el hito «Haz una venta» usa verde `#5C9F1C`, que no está en la paleta. Falta confirmar si es un color válido o si debe pasar a un token.
- **Top bar mobile:** el componente mide 70 px en Sección [1005:5910] y la regla dice 68 px [1282:127].
- **Breadcrumb:** la descripción dice separador «>» con Icon/Chevron right [1006:1881].
- **Documentos:** el kit de póliza conserva textos en Plus Jakarta Sans y los estilos de color `N-600` `#506878` y `A-300` `#2E88B5`, anteriores al rebranding.
- **Variables:** no se pudieron leer por API (falta el permiso `file_variables:read`); los nombres de variables salen de Fundamentos y de las descripciones de componentes.
- **Documentación de producto anterior al rebranding:** la documentación interna de Incentivos [1311:1804] y de Configuración [1070:3493] todavía nombra lima, periwinkle, Plus Jakarta Sans y el tema gris. Para esos componentes vale la página Cards y `tokens.css`.
