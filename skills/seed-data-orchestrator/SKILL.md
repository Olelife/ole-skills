---
name: seed-data-orchestrator
description: "Orquesta el seed data sintético con Goose de los cinco backends de Olé (auth-server, quotation, advisorportal, client, policy) para MX, BR e INT. Deriva las casuísticas de ole-ia-automation-testing-playwright y del Feature Map de ole-argos-brain, y exige validar en FullStack_v2 antes de abrir cualquier PR. Usar cuando pidan seed, siembra, datos de prueba, goose-seed, fixtures locales o dejar un stack listo para recorrer los portales."
---

# Orquestador de seed data con Goose

Esta skill coordina la siembra. El SQL y el detalle de cada base viven en la skill de cada backend. Acá no hay SQL embebido.

Lee, en este orden:

1. Esta skill.
2. `references/casuisticas.md` para elegir el estado mínimo que el journey necesita.
3. `.cursor/skills/seed-data/SKILL.md` del backend que vas a sembrar.

Si falta la skill de un backend, para y reportalo. No inventes el seed de ese repo.

## Cuándo usarla

Úsala al sembrar o reseembrar un stack local, al preparar datos para recorrer Portal de Asesores, Portal Olé o el portal cliente, o al cambiar un seed de cualquiera de los cinco backends.

Los tres frontends no tienen seed propio: `ole-web-internalportal`, `ole-web-advisorportal` y `ole-web-application`. En `ole-web-internalportal`, después del seed de auth, se pueden aplicar grants con `npm run seed:grants -- --apply` contra auth-server. Ese comando no reemplaza el seed de Goose.

## Restricciones

- `ole-qa-stack` está prohibido. No lo clones, no lo levantes y no copies sus recetas.
- Nunca corras seeds de test en producción. El script de cada backend rechaza `ENV` en `prod`, `production` o `prd`.
- Solo datos sintéticos. Cero PII real, cero datos de salud reales, cero secretos o passwords en esta skill, en las skills por repo o en los logs.
- Las credenciales de login salen del entorno. Esta skill no las nombra ni las imprime.
- Un ID difícil de adivinar no autoriza a sembrar datos de un cliente real.

## Catálogo

| Orden | Repo | Base del PR | Skill del repo |
| --- | --- | --- | --- |
| 1 | `ole-api-auth-server` | `main` (Release Please) | `.cursor/skills/seed-data/SKILL.md` |
| 2 | `ole-api-quotation` | `develop` | `.cursor/skills/seed-data/SKILL.md` |
| 3 | `ole-api-advisorportal` | `develop` | `.cursor/skills/seed-data/SKILL.md` |
| 4 | `ole-api-client` | `develop` | `.cursor/skills/seed-data/SKILL.md` |
| 5 | `ole-api-policy` | `develop` | `.cursor/skills/seed-data/SKILL.md` |

Auth va primero: usuarios, roles y grants. Después quotation, advisorportal, client y policy, en ese orden, porque la cotización, el prospecto, la solicitud y la póliza se referencian en esa cadena.

Los seeds de catálogo que ya viven en migraciones de schema (tasas, roles, reglas) no se reescriben acá. El seed de Goose es la data de journey, idempotente, en la tabla de versión `goose_db_version_seed_*`.

## Comando

En cada backend, con el schema ya migrado:

```bash
OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh
```

El flag `OLE_GOOSE_SEED=1` es obligatorio. Sin él, o apagado, el script no siembra. `scripts/goose-seed_test.sh` comprueba que rechaza el flag ausente, el flag apagado y `ENV` de producción.

Corre el seed dos veces. La segunda pasada tiene que terminar bien y dejar el mismo estado.

En `ole-api-client` y `ole-api-policy`, el mismo runner también siembra documentos sintéticos, sin PII ni datos de salud: PDF de requisitos de underwriting, PNG de identidad y PDF de certificado de póliza. En `FullStack_v2` esos archivos van a S3Mock en `http://127.0.0.1:9090`, bucket `files-application`. La guía de ese ambiente vive en `.cursor/cloud-env/` de `ole-api-client`. El detalle de qué archivo sube cada repo está en la skill de ese backend.

## Convenciones descubiertas en FullStack_v2

- El ID de cotización sembrado mide 11 caracteres: `SEEDMX00001`, `SEEDBR00001`, `SEEDINT0001`. La columna FDW es `varchar(11)`.
- En INT, `country_origin` es `US`. El intake rechaza `INT` como código de país.
- Un mercado se siembra completo (MX, BR o INT). No reutilices el ID de un mercado en otro.
- Mi cartera INT (GROWTH-253): `GET /api-advisor-portal/v1/portfolio` lee el seed `db/goose-seed/20261229130000_portfolio_casuisticas.sql` de `ole-api-advisorportal`. Cubre los `required_action` `contact`, `continue_quote`, `complete_application`, `sign_application`, `respond_requirement` y `collect_payment`, y el filtro `required_action`. La ruta responde solo en INT y solo con `/growth/<env>/int/portfolio` en `true`. Fuera de prod, `GROWTH_INT_PORTFOLIO_ENABLED=true` prende esa flag sin SSM.

## Fuentes de casuísticas

1. `ole-ia-automation-testing-playwright`: 84 features Cucumber/Playwright y 812 escenarios en BR, MX e INT, más `scripts/seed-*.ts`. Esos scripts siembran por producto en dev o staging. Sirven para saber qué estados existen. No los uses como seed de Goose ni contra producción.
2. Feature Map en `ole-argos-brain`, rama `feature/pstack`: `.cursor/skills/verify-ole/SKILL.md` y `.cursor/skills/verify-ole/features/README.md`.

El mapa de estados está en `references/casuisticas.md`. Si un journey pide un estado que el seed del repo no cubre, anótalo y no lo inventes en SQL desde esta skill.

## Cómo orquestar

1. Confirma el mercado (MX, BR o INT) y el journey del Feature Map.
2. Lee la casuística correspondiente y anota el estado mínimo (usuario, grant, cotización, solicitud, póliza).
3. En cada backend del catálogo, lee su skill y corre migraciones de schema y después `OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh`.
4. Si el journey es de Portal Olé, aplica grants con `npm run seed:grants -- --apply` en `ole-web-internalportal` cuando el stack ya tiene auth sembrado.
5. No abras PR hasta pasar el gate de abajo.

## Gate obligatorio antes de abrir PRs

Levanta y valida en `FullStack_v2`. Sin este gate no se abre PR de seed, ni de un backend ni de esta skill.

1. Corre las migraciones de schema de los cinco backends.
2. Corre `OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh` en el orden del catálogo.
3. Corre el mismo seed una segunda vez y confirma idempotencia.
4. Corre `scripts/goose-seed_test.sh` en cada backend. Tiene que rechazar flag ausente, flag apagado y `ENV` en `prod`, `production` o `prd`.
5. Recorre los tres portales (`ole-web-advisorportal`, `ole-web-internalportal`, `ole-web-application`) en MX, en BR y en INT. El login usa un usuario sintético del seed. Comprueba que la cotización, la solicitud o la póliza sembrada aparece en la pantalla del journey.
6. En `FullStack_v2`, confirma que S3Mock en `http://127.0.0.1:9090`, bucket `files-application`, tiene los documentos sintéticos del seed de `ole-api-client` y `ole-api-policy`.
7. Si un paso falla, corrige el seed del repo dueño y repite el gate. No abras el PR con el gate en rojo.

`ole-qa-stack` no forma parte de este gate.
