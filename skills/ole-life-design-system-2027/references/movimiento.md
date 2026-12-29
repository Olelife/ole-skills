# Movimiento

> **Rebranding Olé v1 (diciembre 2026).** Este archivo conserva medidas y comportamiento, pero sus colores, tipografía, logo y variantes pueden ser anteriores al rebranding. Si contradice `guias-de-uso.md` o `tokens.css`, mandan esos dos. Fuentes: `fuentes.md`.

El portal tiene **tres animaciones** y cada una dice una cosa distinta. Ninguna es decoración: si no dice nada, no está.

| | La malla | El pulso | La lectura |
|---|---|---|---|
| Dónde vive | Módulo cerrado, sobre oscuro | QR del módulo desplegado, sobre blanco | Confirmación de datos, sobre blanco |
| Qué dice | Hay una red detrás de esto | Esto espera que alguien lo levante | De acá salieron estos datos |
| Forma | 32 nodos que derivan y se enlazan cuando quedan cerca | 4 anillos concéntricos que salen del código | Un documento y una barra que lo recorre |
| Ritmo | Continuo, sin ciclo: nunca se repite igual | Ciclo de 4,6 s con las ondas escalonadas | Ciclo de 4,2 s: 2,6 de barrido y 1,6 con todo leído |
| Cuándo se va | Cuando el módulo se despliega | Cuando el celular se conecta | Al salir de la pantalla |
| Reduced motion | Dibuja un cuadro y se detiene | Dibuja un anillo y se detiene | Dibuja el documento ya leído |

## Reglas

1. **Ninguna interrumpe.** Las tres viven detrás del contenido, nunca encima. Donde está el foco (el titular, el código, un campo) no se mueve nada.
2. **El movimiento no reemplaza al texto.** El pulso acompaña a "Esperando a que escanees", no lo sustituye. Si cambia el estado, cambia la palabra, no solo la animación.
3. **Se respeta la preferencia del sistema.** Las tres leen `prefers-reduced-motion`. A quien lo tenga activado le muestran un cuadro quieto, no una versión más lenta.
4. **El formulario no tiene animación.** Mientras alguien completa datos no se mueve nada detrás. El movimiento es para esperar, no para trabajar.
5. **Los colores salen de los tokens.** Un canvas no entiende variables CSS, así que cada animación las lee en tiempo de ejecución con `getComputedStyle(canvas).getPropertyValue('--malla-linea')`. Por eso la versión en grises no necesita otra copia del código: cambia el token y la animación se repinta sola.
6. **El QR tiene que seguir siendo lo más nítido de la pantalla.** El pulso es deliberadamente tenue (40% de opacidad como máximo). Si le compite, la cámara puede fallar en leerlo.

## Para quien lo implemente

- Son `<canvas>` con `requestAnimationFrame`. Se limpian al desmontar.
- La malla usa un generador pseudoaleatorio con semilla fija, para que el servidor y el cliente dibujen lo mismo.
- La malla ocupa el 70% derecho del módulo, donde no hay texto, y un velo que va de opaco a transparente protege el contraste del titular.
- El pulso es un canvas de 620×620 centrado detrás del código, recortado por el borde de la tarjeta. No se le aplica ninguna máscara: un degradado de recorte rompe la forma del círculo.

## Microanimaciones de la interfaz

Aparte de las tres animaciones de ambiente, la interfaz tiene transiciones cortas que acompañan un cambio que hizo la persona. No decoran: muestran de dónde viene y a dónde va lo que cambió.

- **Menú lateral · ampliar y contraer.** El ancho se desliza en 320ms con `cubic-bezier(.2,.8,.2,1)`. Al contraer, los textos se desvanecen primero (100ms); al ampliar, aparecen cuando el ancho ya les dejó lugar (200ms, con 120ms de retraso). Los íconos no se mueven. El detalle está en `components/MenuLateral`.
- **Menú mobile · hoja "Más".** Sube en 280ms con un velo detrás.
- **Tour · foco.** El recorte con el anillo lima se desliza de una parada a la otra en 300ms con `cubic-bezier(.2,.8,.2,1)`, y los puntos de progreso cambian de ancho en 200ms. Muestran de dónde viene la explicación y a dónde va. El detalle está en `components/Tour`.
- **Toast · entrada.** En escritorio se desliza 16px desde la derecha y en mobile baja 12px desde arriba, en 320ms con `cubic-bezier(.2,.8,.2,1)`. Se va sin animación al vencer el tiempo (5 s el éxito, 8 s el error) o al cerrarlo. El detalle está en `components/Toast`.

Las mismas reglas valen para estas transiciones: nunca más de 320ms, ninguna repite en bucle y, con `prefers-reduced-motion`, el cambio es instantáneo.
