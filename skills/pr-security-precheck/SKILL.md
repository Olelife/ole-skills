---
name: pr-security-precheck
description: Pre-chequeo de seguridad autónomo del diff en Olé Life. Revisa secretos, dependencias nuevas o cambiadas, patrones de riesgo (identidad del cliente, IDOR, webhooks, JWT), Docker, workflows y bundle del frontend. Corre sola cuando se abre o actualiza un pull request, y también a pedido ("revisá antes del PR", "chequeo de seguridad", "precheck") o cuando un agente termina un cambio que va a PR. En el PR el resultado es un comentario informativo: no modifica código, no frena el merge y no es un check bloqueante.
---

# Pre-chequeo de seguridad antes del PR

Objetivo: encontrar problemas de seguridad en el diff e informarlos. El chequeo es autónomo: alcanza con el diff y estas reglas.

Hay dos modos. El procedimiento de revisión es el mismo; cambia qué se hace con el resultado.

## Modos

### A pedido (sesión de desarrollo)

Cuando un dev o un agente pide "revisá antes del PR", "chequeo de seguridad" o "precheck", o cuando un agente termina un cambio que va a PR:

- No agrega pasos ni aprobaciones: es una pasada sobre el diff y un reporte corto.
- Lo que el diff escribió nuevo se corrige en el momento.
- Lo que ya existía y solo se movió o migró se conserva tal cual y se anota como recomendación, sin cambiar el comportamiento.

### Pasada automática en el pull request

Cuando se abre o se actualiza un pull request, esta skill corre sola sobre el diff. En esa misma pasada se suman `endpoint-auth-check` y `client-data-hygiene` solo si el diff entra en su alcance (ver esas skills).

- El resultado es un comentario o reporte en el PR. Es informativo.
- No modificar código, no pushear, no abrir otro PR y no pedir cambios que bloqueen el merge.
- No publicar un check de GitHub que falle ni marcar el resultado como required.
- El desarrollador sigue trabajando igual: no hace falta que pida el chequeo.
- Si el diff no tiene hallazgos, el comentario igual se publica, en una línea.

La pasada automática no corre en la máquina del desarrollador. No usa hooks locales ni pre-commit.

## Pasos

1. **Tomar solo el diff** del cambio (`git diff origin/<rama-base>...HEAD`, el diff del PR, o los cambios sin commitear). No revisar el repo entero.
2. **Secretos.** Buscar en lo agregado: claves de API, tokens, contraseñas, llaves privadas, secretos de JWT,
   cadenas de conexión con usuario y clave, credenciales en tests, Dockerfiles, workflows o docs. Ignorar placeholders de `.env.example`.
   - En lo nuevo, a pedido: pasarlo a variable de entorno o gestor de secretos.
   - En la pasada automática del PR: no editar; reportar el hallazgo y el fix concreto.
   - Si viene de código que se movió: señalarlo, proponer pasarlo a variable de entorno y esperar el OK (el deploy necesita esa variable).
   - Si un secreto ya se commiteó o se pusheó, avisar que hay que **rotarlo**: sacarlo del código no alcanza.
3. **Dependencias.** Si el diff agrega o cambia dependencias: confirmar que el nombre existe en el registro oficial y es el paquete conocido
   (los nombres inventados por IA se registran con malware), que el lockfile está commiteado y que la dependencia queda declarada en el PR (nombre, versión, motivo).
4. **Patrones de riesgo en el código.** En lo agregado, buscar:
   - identidad o tenant leídos de headers del cliente (`x-user`, `x-user-id`, `x-tenant`, `x-account`, `x-customer`, `x-role`, y en FastAPI `x_user: ... = Header(...)`);
   - handler que busca por un ID de `params`/`query` sin control de dueño, usuario o tenant visible (IDOR/BOLA);
   - webhook, callback, notification o IPN sin verificación de firma;
   - `jwt.decode()` (TS/JS) o JWT decodificado sin verificar firma o con `alg: none` (Python).
5. **Infraestructura, workflows y frontend, solo si aparecen en el diff:** Dockerfile que corre como root o con `:latest`, `permissions:` faltante o action sin SHA en workflows,
   `pull_request_target` que ejecuta código del PR, source maps o claves en el bundle del frontend.
6. **Distinguir nuevo de existente.** Lo que el diff escribió nuevo se corrige solo en el modo a pedido. En la pasada automática del PR se reporta, sin editar.
   Lo que ya existía y solo se movió o migró se conserva tal cual y se anota como recomendación para el PR, sin cambiar el comportamiento.

## Resultado

Formato fijo, corto:

- **Críticos (corregir antes del PR):** archivo:línea, qué es, fix concreto. Secretos y dependencias inventadas, sin lockfile o sin declarar en el PR. (Si no hay, omitir.)
- **Avisos:** archivo:línea, qué es, fix concreto. Solo hallazgos con evidencia en el diff (patrones de riesgo, Docker, workflows, bundle).
- **Recomendaciones sobre código existente:** una línea cada una, sin cambiarlo.
- Si no hay nada: **"Pre-chequeo OK: sin hallazgos en el diff."**

En la pasada automática, anteponer una línea: **Pasada automática del PR — informativa, no bloquea el merge.**

No reportar estilo, buenas prácticas genéricas ni sospechas sin evidencia. No abrir archivos de secretos (`.env`, llaves, credenciales)
ni pegar valores de secretos en el reporte: alcanza con el nombre de la variable y la ubicación.
