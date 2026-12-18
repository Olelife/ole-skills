# ole-skills

Skills for Olé agents. Cursor loads each folder under `.cursor/skills/` when this repository is open.

## ole-life-design-system-2027

Path: `.cursor/skills/ole-life-design-system-2027/`

The skill implements Olé Life web UI against the 2027 design system and checks the result. `SKILL.md` is the procedure. `references/tokens.css` holds the values.

To use it in an application repo, copy that folder into the app's `.cursor/skills/` and open the app.

The reference screen is `examples/cotizaciones/index.html`. It links the skill tokens and logos. Open that file.

## seed-data-orchestrator

Path: `.cursor/skills/seed-data-orchestrator/`

The skill coordinates synthetic Goose seeds across the five Olé backends. `SKILL.md` is the procedure. `references/casuisticas.md` lists the journey states. Each backend keeps its own seed in `.cursor/skills/seed-data/SKILL.md`. Validate in `FullStack_v2` before opening a seed PR.
