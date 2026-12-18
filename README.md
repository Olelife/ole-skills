# ole-skills

Skills for Olé agents. Cursor loads each folder under `.cursor/skills/` when this repository is open.

## ole-life-design-system-2027

Path: `.cursor/skills/ole-life-design-system-2027/`

The skill implements Olé Life web UI against the 2027 design system and checks the result. `SKILL.md` is the procedure. `references/tokens.css` holds the values.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

The reference screen is `examples/cotizaciones/index.html`. It links the skill tokens and logos. Open that file.

## pr-security-precheck

Path: `.cursor/skills/pr-security-precheck/`

The skill runs a short security precheck on the PR diff against the v4 pipeline. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

## endpoint-auth-check

Path: `.cursor/skills/endpoint-auth-check/`

The skill checks authentication, resource authorization, webhooks, and input validation on endpoints the change creates or modifies. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

## client-data-hygiene

Path: `.cursor/skills/client-data-hygiene/`

The skill looks for client and health data in logs, errors, oversized API responses, URLs, analytics, screenshots, and test data. `SKILL.md` is the procedure.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.
