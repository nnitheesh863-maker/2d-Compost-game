# Changelog

All notable changes to **Compost Master (G0494)** are documented here.

## [1.0.0] - 2026-12-29

### Added
- 5 playable levels: *Garden Awakening*, *The Green Workshop*, *The Living Compost*, *Nature's Clockwork*, and *Ultimate Guardian*.
- 2.5D layered HTML5 Canvas garden environment with parallax hills, sunbeams, clouds, swaying flora, butterflies, pollen, and falling leaves.
- Articulated character **Coco** with breathing, blinking, walking, carrying, sorting, celebrating, confused, win, and lose states.
- Custom-illustrated organic materials including Onion Scraps, Green Leaves, Apple Core, Banana Peel, Carrot Scraps, Grass Clippings, Coffee Grounds, Dry Leaf, Dry Twigs, Dry Straw, Cardboard, Mature Humus, Fertile Soil, Eggshell Mix, and Golden Earthworm.
- Interactive wooden conveyor belt, clickable compost tumbler with live Moisture & Temperature gauges, shifting clockwork bins, and temporary vine gates.
- 25 glossy gradient inline SVG icons and a live Collection & C:N Balance Bar.
- 3D-modeled rotating Compost Master crest logo on the launch and level-transition loading screen.
- New Player Name Prompt modal and Top 10 Leaderboard persisted in `localStorage`.
- Web Audio API sound effects and subtle bird ambience with mute & volume controls.
- Keyboard shortcuts (`1`/`2`/`3` quick-sort, `R` restart level, `P`/`Esc` pause).
- Automated smoke test suite (`tests/smoke.test.js`), `.gitignore`, `package.json`, and `vercel.json`.

### Improved
- Organized source files into `frontend/` (`index.html`, `styles/style.css`, `src/script.js`).
- Added `prefers-reduced-motion` support, focus-visible outlines, ARIA labels, referrer policy, hardened `localStorage` loading, and defensive particle/ripple/text caps.
