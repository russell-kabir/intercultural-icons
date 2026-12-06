# Intercultural Icons

Interactive classroom materials by Russell Sarwar Kabir, School of Education, Hiroshima University. They accompany the talk *Intercultural Icons: William Shakespeare’s Civic Language and Lafcadio Hearn’s Legacy for Creative Writing and Education* (1 May 2026).

| Module | Path | What it does |
|---|---|---|
| Lafcadio Hearn Story Map | `hearn/` | Map of 12 life stops and 7 *Kwaidan* settings, with a journey player, year slider, map quiz, per-stop notes, and a suspense and surprise tracker |
| American Poetry Studio | `poetry/` | Seven listening-to-writing units, an English–Japanese glossary, and a ModPo timeline, with autosaved drafts and portfolio download |
| Shakespeare in a Divided America | `shakespeare/` | Shapiro’s eight flashpoints, a timed *Macbeth* lesson (Ninagawa and the Astor Place Riot), follow-ups, and a DraCor network explorer for 37 plays |

Each module has a `sources.html` page with full citations. `sources.html` at the root collects the talk references and image credits.

## Publishing

This is a static site with no build step, external scripts or trackers. To publish with GitHub Pages, go to **Settings → Pages → Deploy from a branch → `main` / root**. The site appears at `https://<user>.github.io/intercultural-icons/`.

To link it from a Google Site, use **Insert → Embed → By URL** or add a button that links to the Pages address.

## Notes

- Student notes and drafts are stored in each browser’s `localStorage` only, and every activity has a download button.
- Network data in `shakespeare/network.html` comes from processing the ShakeDraCor TEI files (Folger texts, CC BY-NC 3.0) into scene co-presence counts.
- Original lesson text, interfaces and code may be reused for teaching with credit. Linked texts, recordings and images belong to their rights holders.
