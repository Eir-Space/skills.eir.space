# Eir Skills

Static version of the Eir-Space/eir-open skills registry. GitHub Pages serves the docs directory on main. The public catalog is in catalog.json. Each published skill has a corresponding docs/skills/SLUG/skill.md file.

Run npm ci, npm run build and node verify.mjs before committing both the source and regenerated docs. Public submissions go through GitHub Issues. Do not commit private submissions or patient information.

The directory filters in the browser. Both /api/skills and /api/skills.json return the full public catalog. Clients should filter locally. The static site does not accept POSTs or implement server-side search.
