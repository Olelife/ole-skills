# ole-skills

Shared skills for Olé Life agents, packaged as a single Team Marketplace plugin.

The plugin manifest is `.cursor-plugin/plugin.json`. Cursor discovers each folder under `skills/` automatically, so the marketplace listing includes all five skills.

## Install

Import this repository as a Team Marketplace plugin, or copy it into `~/.cursor/plugins/local/ole-skills` while developing. After a reload, the five skills below should appear on the plugin.

To use one skill in an application repo without the plugin, copy that folder into the app's `.cursor/skills/` and open the app.

## ole-life-design-system-2027

Path: `skills/ole-life-design-system-2027/`

The skill implements Olé Life web UI against the 2027 design system and checks the result. `SKILL.md` is the procedure. `references/tokens.css` holds the values.

The reference screen is `examples/cotizaciones/index.html`. It links the skill tokens and logos. Open that file.

## seed-data-orchestrator

Path: `skills/seed-data-orchestrator/`

The skill coordinates synthetic Goose seeds across the five Olé backends. `SKILL.md` is the procedure. `references/casuisticas.md` lists the journey states. Each backend keeps its own seed in `.cursor/skills/seed-data/SKILL.md`. In `ole-api-client` and `ole-api-policy`, `OLE_GOOSE_SEED=1 ./scripts/goose-seed.sh` also seeds synthetic documents with no PII or health data (UW requirement PDF, identity PNG, policy certificate PDF) into S3Mock at `http://127.0.0.1:9090`, bucket `files-application`, inside `FullStack_v2`. The environment guide lives in `ole-api-client` at `.cursor/cloud-env/`. Validate in `FullStack_v2` before opening a seed PR.

## pr-security-precheck

Path: `skills/pr-security-precheck/`

The skill runs a standalone security precheck on the PR diff: secrets, dependencies, auth/IDOR/webhook/JWT risk patterns, Docker/workflows, and the frontend bundle. `SKILL.md` is the procedure.

## endpoint-auth-check

Path: `skills/endpoint-auth-check/`

The skill checks authentication, resource authorization, webhooks, and input validation on endpoints the change creates or modifies. `SKILL.md` is the procedure.

## client-data-hygiene

Path: `skills/client-data-hygiene/`

The skill looks for client and health data in logs, errors, oversized API responses, URLs, analytics, screenshots, and test data. `SKILL.md` is the procedure.
