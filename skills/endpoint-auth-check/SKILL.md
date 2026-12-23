---
name: endpoint-auth-check
description: Chequeo simple y de alto valor de endpoints, rutas de API, webhooks o acciones de servidor en Olé Life. Revisa autenticación, autorización por recurso (IDOR/BOLA), webhooks y validación de entrada. En la pasada automática de un pull request corre solo si el diff crea o toca un endpoint, API o webhook. A pedido, usarla al agregar o modificar un endpoint o cuando se pregunta si una API controla el acceso. En el PR informa y no bloquea el merge. No cambia comportamiento de código que solo se mueve o migra.
---

# Chequeo de endpoints y APIs

Revisar **solo los endpoints que el cambio crea o modifica**, con las reglas de autenticación, autorización y validación de Olé Life.
El resultado es un reporte corto con fixes concretos; no frena el trabajo.

## Cuándo corre

- **A pedido:** cuando se agrega o modifica un endpoint, o cuando alguien pregunta si una API controla el acceso. En ese modo, lo que falle en código nuevo se corrige.
- **Pasada automática del PR:** corre sola, en la misma pasada que `pr-security-precheck`, **solo si** el diff crea o toca un endpoint, una ruta de API, un webhook, un callback o una acción de servidor. Si el diff no toca eso, no corre y no hace falta mencionarla.
- En la pasada automática el resultado va al comentario del PR. No modificar código, no pushear y no bloquear el merge.

## Primero: ¿nuevo o movido?

- **Endpoint nuevo o con lógica modificada:** aplicar los chequeos. A pedido, corregir lo que falle. En la pasada automática del PR, reportar el hallazgo y el fix mínimo, sin editar.
- **Endpoint que solo se movió, renombró o migró:** conservar el comportamiento. Si se ve algo inseguro, decirlo en una línea y dejarlo en el PR como recomendación. No agregar autenticación, validaciones ni límites por cuenta propia.
- Si el pedido dice explícitamente que el endpoint es público (por ejemplo, un cotizador sin login), no exigir login; sí revisar que no exponga datos de otros clientes ni permita escrituras.

## Chequeos

1. **Autenticación.** ¿El endpoint exige una sesión o token verificado en el servidor? Revisar que el JWT se verifique (firma, emisor, audiencia, vencimiento),
   que no se use `jwt.decode()` sin verificar y que no se acepte `alg: none`. Un flag tipo `*_AUTH_ENFORCE` tiene que estar seguro por defecto.
2. **Identidad confiable.** La identidad, el tenant o el rol no pueden salir de headers del cliente (`x-user`, `x-tenant`, `x-account`, `x-role`...) ni de campos del body o la query.
3. **Autorización por recurso (IDOR/BOLA).** Si recibe un ID (`user_id`, `account_id`, `quote_id`, ID de póliza, siniestro), comprobar en el servidor que el recurso pertenece
   a quien llama o a su tenant, en cada lectura, modificación y borrado. Un UUID difícil de adivinar no es control de acceso.
4. **Autorización por función.** Acciones de administración o de otros roles verifican el rol en el servidor.
5. **Webhooks.** Verificar la firma del proveedor antes de procesar (librería oficial, HMAC con comparación en tiempo constante).
6. **Validación de entrada.** Body, query, headers y archivos validados con un esquema estricto (Zod, Pydantic, Joi, class-validator). Consultas parametrizadas u ORM. Montos, primas, coberturas y descuentos calculados en el servidor.
7. **Respuesta.** Devolver solo los campos que el cliente necesita y errores genéricos, sin stack traces ni datos de otros clientes (ver `client-data-hygiene`).

## Verificación mínima sugerida

Solo en el modo a pedido, y solo si el entorno de prueba ya está disponible. En la pasada automática del PR no levantar servicios ni llamar APIs: alcanza con el diff.

- Llamar sin credenciales → 401.
- Llamar con un usuario válido pidiendo un recurso de otro usuario o tenant → 403 o 404, sin datos.
- Mandar un body inválido o un monto negativo → 400, sin procesar.

Usar cuentas y datos de prueba, nunca de producción.

## Resultado

Por cada endpoint revisado: **OK** o **hallazgo** con archivo:línea, el riesgo en una línea y el fix mínimo.
Si todo está bien: **"Endpoints OK: sin hallazgos relevantes."**
