---
name: pr-security-precheck
description: Pre-chequeo rápido de seguridad antes de abrir un PR en Olé Life, alineado al pipeline v4 (Gitleaks, OSV MAL-*, reglas propias de Semgrep, Trivy, zizmor, bundle). Usar cuando un dev o agente pide "revisá antes del PR", "chequeo de seguridad", "precheck" o termina un cambio que va a PR. Solo mira el diff, informa y no frena el flujo.
---

# Pre-chequeo de seguridad antes del PR

Objetivo: encontrar **antes** de abrir el PR lo que el pipeline va a marcar, y corregirlo en el momento.
No agrega pasos ni aprobaciones: es una pasada sobre el diff y un reporte corto.

## Qué mira el pipeline (para no duplicar ni contradecir)

| Control | Qué busca | ¿Frena el merge a `main`? |
|---|---|---|
| `Secrets (Gitleaks)` | Claves, tokens, contraseñas, llaves | **Sí** |
| `Malicious packages (OSV)` | Paquetes catalogados como malware (`MAL-*`) | **Sí** |
| Semgrep (`p/default` + `.semgrep/ole-rules.yml`) | Código inseguro | No, avisa |
| Trivy | Librerías vulnerables, Docker, Terraform | No, avisa |
| zizmor | Workflows inseguros | No, avisa |
| Bundle del frontend | Source maps, claves en lo que baja el navegador | No, avisa |

En `develop` todo corre y solo avisa.

## Pasos

1. **Tomar solo el diff** (`git diff origin/<rama-base>...HEAD` o los cambios sin commitear). No revisar el repo entero.
   Si el repo tiene `.gitleaks.toml`, usarlo como referencia de placeholders y fixtures permitidos.
2. **Secretos (lo que frena).** Buscar en lo agregado: claves de API, tokens, contraseñas, llaves privadas, secretos de JWT,
   cadenas de conexión con usuario y clave, credenciales en tests, Dockerfiles, workflows o docs. Ignorar placeholders de `.env.example`.
   - En lo nuevo: pasarlo a variable de entorno o gestor de secretos.
   - Si viene de código que se movió: señalarlo, proponer pasarlo a variable de entorno y esperar el OK (el deploy necesita esa variable).
   - Si un secreto ya se commiteó o se pusheó, avisar que hay que **rotarlo**: sacarlo del código no alcanza.
3. **Dependencias (lo que frena si es malware).** Si el diff agrega o cambia dependencias: confirmar que el nombre existe en el registro oficial y es el paquete conocido
   (los nombres inventados por IA se registran con malware), que el lockfile está commiteado y que la dependencia queda declarada en el PR (nombre, versión, motivo).
4. **Patrones de `ole-rules.yml` (avisan).** En lo agregado, buscar:
   - identidad o tenant leídos de headers del cliente (`x-user`, `x-user-id`, `x-tenant`, `x-account`, `x-customer`, `x-role`, y en FastAPI `x_user: ... = Header(...)`);
   - handler que busca por un ID de `params`/`query` sin control de dueño, usuario o tenant visible;
   - webhook, callback, notification o IPN sin verificación de firma;
   - `jwt.decode()` (TS/JS) o JWT decodificado sin verificar firma o con `alg: none` (Python).
5. **Resto de avisos, solo si aparecen en el diff:** Dockerfile que corre como root o con `:latest`, `permissions:` faltante o action sin SHA en workflows,
   `pull_request_target` que ejecuta código del PR, source maps o claves en el bundle del frontend.
6. **Distinguir nuevo de existente.** Lo que el diff escribió nuevo se corrige. Lo que ya existía y solo se movió o migró se conserva tal cual
   y se anota como recomendación para el PR.

## Resultado

Formato fijo, corto:

- **Frena el merge a `main`:** archivo:línea, qué es, fix concreto. (Si no hay, omitir.)
- **Avisos:** archivo:línea, qué es, fix concreto. Solo hallazgos con evidencia en el diff.
- **Recomendaciones sobre código existente:** una línea cada una, sin cambiarlo.
- Si no hay nada: **"Pre-chequeo OK: sin hallazgos en el diff."**

No reportar estilo, buenas prácticas genéricas ni sospechas sin evidencia. No abrir archivos de secretos (`.env`, llaves, credenciales)
ni pegar valores de secretos en el reporte: alcanza con el nombre de la variable y la ubicación.
