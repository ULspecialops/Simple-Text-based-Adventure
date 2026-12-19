# DECISIONS.MD - Technical Decisions

## ALGORITHM CHOICE
- Simplified entity movement planning: When calculating adjacency of local areas, we took the linear index difference, not Euclidean distance, for robustness.
- Item rarity styles: Used a 6-step gradient (common→epic→legendary→mythic) and colors to reflect power disparity and rarity.
- Combat event triggering: (combat → next phase) handles interaction flow.
- Qi increase and real-world Qi recalculation in TECHNIQUES.SH: Per user request, we stored and track Qi base metric (player.qi) and underlying qi_raw metrics separately; updates to qi threaten to overwrite, so we recompute their difference before reassigning, preventing unintended overwrites.
- Event logging: (combat → upgrading) handles combat-specific logging; Qi updates themselves use named intervals and recompute their difference before reassigning, avoiding overwrites. When combat roles/function imports are added, logging integration points are identified.

## ARCHITECTURE DECISIONS
- Frontend: Plain HTML, CSS (Dark Ink & Paper), JavaScript (no frameworks)
- Backend: Browser-based, serverless, uses localStorage for saves
- Game Engine: Modular approach with separate data files (world, items, npcs, techniques, origins)
- Persistence: LocalStorage with root slot "murim_save" to preserve game state
- Data Organization: Data files mirror real project structure: index.html (game.js imports from .js modules), style.css, and 5 data.js module files
- Cheat System: Built-in with toggle cheets button, /help, command subcommands (give, setrealm, addqi, heal, gold, teleport, spawn, kill, setage, god, timeskip, unlockall, reset)
- Programming Language: JavaScript (modern ES modules syntax for modularity)
- Development Workflow: Git branch "dev/murim-build", no force-push, mini-steps (working commit per file)

## UI/UX DECISIONS
- Theme: Dark Ink & Paper aesthetic with golden accents (magnetic)
- Interactions: Simple, focus on readability; keyboard shortcuts: ⌨ (cheat toggles), Enter (submit)
- Visual Hierarchy: Headers, stats panels, command area, and output sections with clear borders/colors
- Mobile-First: Responsive breakpoints, min-heights, touch-target sizes 40px+, touch toolbar fallback
- Accessibility: Focus-visible states, sr-only for screen readers, full 80-character monospaced strings for number/time fields
- User Experience: Player quest/rumor journal, world map, plus quest visual markers for highlights
- Chat: Blurry, chaos, textured text for journal and map designs (checks aromatic/jpeg and numbers for option control)
- Health bar: 100% span baseline for seamless app transitions plus a "flash" animation for low health vs stable
- Player's Religious Mark: Ranked Jiazha (Genji 1-9) as internal religious ranking; use '#' for realm-based stances (Three-Leg Stance), and a "percent- DNIC style: 80-90" approach for numerical defenses and damage cut. When combat roles are integrated, we will align phases with stances and recalc defenses/damage
- With 80-90 numeric percentile: state energy becomes > 50% of Qi later; incremental Qi accumulates via named intervals separate from raw meters; constant 'updates = player.qi' intervals within qi process (harmonized by adjusting intervals vs intervals_grow_total) manage safe/comparable values.

## COMPATIBILITY DECISIONS
- Browser: Modern browsers with ES6 module support
- Spatial/Hosting: GitHub Pages compatible (relative paths for imports)
- Storage: LocalStorage only (no server database)
- File formats: Plain text files, UTF-8

## SECURITY CONSIDERATIONS
- No secrets in the code: No hardcoded tokens, API keys, or secrets
- User input: sanitized before insertion into UI
- Cheat System: Unprotected by design; intended for debugging and player testing
- Sensitive data: No tracking or PII collection

## COMPONENT LAYERS
- View: HTML DOM with responsive layout
- Controller: JavaScript functions (submitCommand, saveGame, changeLocation, etc.)
- Model: Data structures (worldState, gameState)
- Routing: Simple navigation via location IDs

## PERFORMANCE DECISIONS
- Minimal DOM updates: Full DOM redraw only on actions
- Lazy loading: JS modules loaded on demand via ES6 modules
- Generator functions usage avoided (no iterative confirm dialog/confirm loop)
- Caching: No external caching layer; client-side only

## DEVELOPMENT PHILOSOPHY
- Simplicity: Avoid complex frameworks
- Maintainability: Clean code, commented sections
- Testing: Manual testing due to Safari offline mode limitations
- Iteration: Quick iteration with small commits per feature

## DECISION HISTORY
- ALGORITHM CHOICE (Quest#2) — Simplified adjacency check uses index difference; Item rarity system adopts 6-tier gradient; Qi updates use separate "qi_base" metric vs per-player qplural; naming alignment for refreshables per regions (lliEvo vs LLIag in TECHNIQUES, but qi recompute pattern aligns to centers). Event logging integrates with main engine to record combat phases.
- ALGORITHM CHOICE (Quest#3) — Qi on combat enter event, recompute diffs before finalize, prevent overwrites; real-world Qi scaling in TECHNIQUES, use named intervals for incremental replenish; stages or reveal markers to indicate phases.
