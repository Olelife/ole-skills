# ole-skills

Skills for Olé agents. Cursor loads each folder under `.cursor/skills/` when this repository is open.

## ole-life-design-system-2027

Path: `.cursor/skills/ole-life-design-system-2027/`

The skill implements Olé Life web UI against the 2027 design system and checks the result. `SKILL.md` is the procedure. `references/tokens.css` holds the values.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

The reference screen is `examples/cotizaciones/index.html`. It links the skill tokens and logos. Open that file.

## seed-data-orchestrator

Path: `.cursor/skills/seed-data-orchestrator/`

The skill coordinates synthetic Goose seeds across the five Olé backends. `SKILL.md` is the procedure. `references/casuisticas.md` lists the journey states. Each backend keeps its own seed in `.cursor/skills/seed-data/SKILL.md`. In `ole-api-client` and `ole-api-policy`, `OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh` also seeds synthetic documents with no PII or health data (UW requirement PDF, identity PNG, policy certificate PDF) into S3Mock at `http://127.0.0.1:9090`, bucket `files-application`, inside `FullStack_v2`. The environment guide lives in `ole-api-client` at `.cursor/cloud-env/`. Validate in `FullStack_v2` before opening a seed PR.

## pr-security-precheck

Path: `.cursor/skills/pr-security-precheck/`

The skill runs a standalone security precheck on the PR diff: secrets, dependencies, auth/IDOR/webhook/JWT risk patterns, Docker/workflows, and the frontend bundle. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

## endpoint-auth-check

Path: `.cursor/skills/endpoint-auth-check/`

The skill checks authentication, resource authorization, webhooks, and input validation on endpoints the change creates or modifies. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

## client-data-hygiene

Path: `.cursor/skills/client-data-hygiene/`

The skill looks for client and health data in logs, errors, oversized API responses, URLs, analytics, screenshots, and test data. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.
