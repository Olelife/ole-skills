# El flujo de invitación con QR

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

Cómo un asesor o una agencia comparte un QR para que otras personas se registren en la red de Olé rápidamente. La misma función existe en el onshore de México; acá se trae a internacional con la misma lógica y la interfaz nueva.

**La historia:** como agente o agencia, quiero compartir un QR para que las personas que invito a mi red lo escaneen y se registren rápido en la plataforma.

Es una sola pieza: el modal **Invita a nuevos asesores**, en escritorio y en mobile. Usa el patrón `components/Modal`.

## Qué muestra

- **De quién es el QR.** Se llega desde la lista de agentes, al seleccionar a uno, y el QR es el de esa persona. Una píldora lo dice ("QR de Carlos Méndez") para que nadie comparta el equivocado.
- **El QR**, en negro sobre blanco y sin logo en el centro, para que lea bien. 200px en escritorio, 220px en mobile para que se escanee de pantalla a pantalla. Debajo, "Únete como asesor".
- **Tres acciones**, en este orden: **Descargar QR** (el botón principal, oscuro), **Enviar por WhatsApp** y **Copiar QR** (con borde).
- **Una línea al pie:** "Este QR no vence: puedes compartirlo siempre."

El QR es **fijo, sin vencimiento y no dinámico.** No hay botón de regenerar.

## Qué hace cada acción

- **Descargar QR** guarda la imagen. El botón pasa a "QR descargado".
- **Enviar por WhatsApp** abre WhatsApp con un mensaje y el link del QR ya escritos. La persona elige a quién mandarlo. El botón pasa a "Abrimos WhatsApp", no a "Enviado": no se puede saber si el mensaje se mandó, solo que se abrió.
- **Copiar QR** copia la **imagen** al portapapeles. El botón pasa a "QR copiado" y vuelve a su estado a los 2 segundos.
- **Si el navegador no deja copiar**, el botón se marca con el rojo de error y debajo dice: "Tu navegador no permitió copiar. Descarga el QR y compártelo." El error da la salida.

## Decisiones del flujo

**Sin "CNSF" (30/10).** La referencia de México decía "Invita a nuevos agentes CNSF". CNSF es el regulador de seguros de México, así que el portal internacional no lo nombra: "Invita a nuevos asesores" y "Únete como asesor".

**"Asesor", no "agente" (30/10).** La historia dice agente y agencia, pero todo el sistema dice asesor.

**Descargar es la acción principal (30/10).** El sistema usa un solo botón oscuro por ventana. Descargar es la que siempre funciona, incluso cuando copiar falla.

**El nivel de comisión no se muestra (30/10).** En la invitación por formulario quien invita lo elige. Con el QR no hay formulario: el QR ya lo trae seteado en el valor máximo posible por defecto.

## Dónde está en el canvas

| Pieza | Artboards |
|---|---|
| Módulo | Invitar con QR — módulo (escritorio, cinco estados) · Invitar con QR — mobile (cuatro estados) |

## Lo que todavía no se sabe

- **El nivel "máximo posible".** ¿Es el máximo del sistema o el máximo que le corresponde al asesor que invita? Es una decisión de comisiones y puede dar un nivel que el asesor superior no puede asignar.
- **Qué pasa si el QR se filtra.** Como no vence ni se regenera, cualquiera con el QR puede registrarse en esa red. Falta definir cómo se invalida uno.
- **Quién puede ver el QR de otro agente.** Se llega seleccionando a cada agente; falta saber si cualquier asesor ve el QR de cualquier otro o solo el de su red.
- **A qué pantalla lleva el QR.** Se asume el mismo registro del login ("Crea tu cuenta de asesor") con el nombre de quien invita. No está confirmado.
- **El texto del mensaje de WhatsApp.** No está escrito.
- **Idiomas.** "Únete como asesor" y el resto del modal están en español; el selector del portal es ES / EN / PT.
- **El QR del dibujo es de ejemplo.** No es un código real.
