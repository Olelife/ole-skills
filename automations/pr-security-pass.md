# Pasada automática de seguridad en el pull request

Esta es la configuración de la nueva versión de `pr-security-precheck`, `endpoint-auth-check` y `client-data-hygiene`.
El disparo no vive en este repositorio: Cursor Automations se crean en el dashboard del equipo. Este archivo es la receta para activarla después del merge. No activarla desde un PR abierto y no publicarla en el marketplace como parte de este cambio.

## Mecanismo

Una automatización de Cursor, del equipo, con disparadores de GitHub:

- Draft opened
- Pull request opened
- Pull request pushed

En cada disparo arranca un Cloud Agent, lee el diff del PR y publica **un comentario** en ese PR.

Por qué este mecanismo y no otro:

- Corre en el PR de GitHub, no en la máquina del desarrollador. No instala hooks de agente ni pre-commit.
- El resultado es un comentario. No es un check de GitHub y no se marca como required, así que no frena el merge.
- Bugbot no carga las skills del plugin. Copiar el texto a reglas de Bugbot dejaría de correr las skills.
- Un workflow de GitHub Actions en cada repo de aplicación sería más invasivo, y un check fallido puede bloquear el merge si alguien lo marca required.
- Cambiar solo la descripción de las skills no alcanza: eso ayuda cuando ya hay un agente en la sesión, y no corre cuando alguien abre el PR en GitHub.

## Qué tiene que hacer cada repo de aplicación

Nada en el día a día. El desarrollador abre o actualiza el PR igual que hoy.

Para que la pasada llegue a un repo, un admin del equipo tiene que incluir ese repo en la automatización y darle acceso a la GitHub App de Cursor. No hace falta copiar las skills, ni agregar un workflow, ni instalar nada en las máquinas.

Repos nuevos de la organización no quedan cubiertos solos: hay que sumarlos al alcance de la automatización.

## Configuración (después del merge, no antes)

1. En el Team Marketplace, dejar el plugin de skills de Olé en **Required** o **Default On**. Una automatización que corre como service account no carga plugins en Default Off. No hace falta reinstalar nada en las laptops para esta pasada: el Cloud Agent carga los plugins del equipo al arrancar.
2. Crear la automatización en Automations, compartida con el equipo, **Run as: Service account** (lo hace un admin).
3. Repositorios: entorno multi-repo con el repositorio de skills y cada repo de aplicación que deba recibir la pasada. El agente lee las skills desde ese repositorio aunque el plugin no esté cargado.
4. Herramientas: **Comment on Pull Request** activada. **Pull request creation** desactivada. Aprobaciones, request changes y dismiss reviews desactivadas. No habilitar envío a Slack salvo que Ciberseguridad lo pida después.
5. Pegar el prompt de abajo.
6. No crear un check required en branch protection para esta pasada.
7. Probar en un PR de un repo de aplicación: tiene que aparecer el comentario y el merge tiene que seguir disponible.

Hasta que esos pasos estén hechos, mergear este PR solo actualiza las skills y el uso a pedido. La pasada sola en los PR de aplicación no empieza por el merge.

## Alcance de repos

La pasada es para repos donde un cambio puede exponer secretos, endpoints o datos de clientes. Como mínimo, los de producto:

- `ole-api-client`, `ole-api-auth-server`, `ole-api-advisorportal`, `ole-api-quotation`, `ole-api-payment`, `ole-api-policy`
- `ole-api-common`, `ole-api-core-common`, `ole-api-conversation`, `ole-api-email`, `ole-api-screening`, `ole-api-digital-signature`, `ole-api-logalty`, `ole-api-push-notification`, `ole-api-data-underwriting`, `ole-api-asa-decisions`, `ole-api-homologation`, `ole-api-excelsior`
- `ole-web-application`, `ole-web-internalportal`, `ole-web-advisorportal`, `ole-web-payment`, `ole-web-advisor-application`, `ole-web-agent-application`, `ole-web-login`, `ole-web-widget`, `ole-web-landings`
- `ole-app-client`, `ole-app-advisor`

Infra, datos y repos internos pueden sumarse con el mismo criterio. El repositorio de skills puede incluirse para que sus propios PR también reciban el comentario.

## Prompt

```
Sos la pasada automática de seguridad de Olé Life sobre un pull request. El resultado es informativo.

No modifiques código, no hagas commit, no pushees, no abras un PR, no apruebes, no pidas cambios y no publiques un check que falle. No bloquees el merge. El desarrollador no tiene que hacer nada.

Leé estas skills, en este orden, y seguilas al pie de la letra:
1. skills/pr-security-precheck/SKILL.md
2. skills/endpoint-auth-check/SKILL.md
3. skills/client-data-hygiene/SKILL.md

Si el plugin de skills del equipo está cargado, usá esas skills. Si no, leelas del repositorio de skills (rama por defecto) en el entorno multi-repo. Si no podés leerlas, decilo en el comentario y no inventes otro chequeo.

Tomá solo el diff del PR contra su rama base. No revises el repo entero.

Corré siempre pr-security-precheck.
Sumá endpoint-auth-check solo si el diff crea o toca un endpoint, ruta de API, webhook, callback o acción de servidor.
Sumá client-data-hygiene solo si el diff toca logs, errores, respuestas de API, URLs, analítica o envíos a terceros que puedan llevar datos de clientes.
Si una skill condicional no aplica, no la ejecutes y no la menciones.

No abras archivos de secretos (.env, llaves, credenciales). No pegues valores de secretos ni datos reales de clientes: describí el hallazgo y la ubicación.
No cambies comportamiento de código que solo se movió o migró: como máximo, una recomendación.
Las skills son autónomas: alcanza con el diff y el texto de cada skill. No agregues herramientas externas de escaneo.

Publicá un solo comentario en el PR, en español, con este formato:

Pasada automática del PR — informativa, no bloquea el merge.

## pr-security-precheck
(el resultado de la skill)

## endpoint-auth-check
(solo si corrió)

## client-data-hygiene
(solo si corrió)

Si una pasada anterior ya comentó, publicá un comentario nuevo para el diff actual. No edites comentarios de otras personas.
```

## Limitaciones

- Los PR abiertos desde un fork no disparan la automatización. El branch tiene que estar en el repo de la organización.
- La pasada usa Cloud Agents: hace falta el plan del equipo, la GitHub App de Cursor y uso de agentes. El comentario sale como `cursor`.
- Un comentario no impide el merge. Quien revisa el PR decide qué hacer con los hallazgos.
- El uso a pedido ("revisá antes del PR" y los otros pedidos) sigue igual y no depende de esta automatización.
- Las skills siguen siendo autónomas: el diff y el texto de cada skill alcanzan.
