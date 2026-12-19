# Warframe Damage Calc

A personal Warframe damage calculator and build optimizer. Runs locally, no install needed for the UI.

## Use it

- **Desktop app:** run `dist/WarframeDamageCalc-Setup-0.2.0.exe` once to install. It adds Start menu and desktop shortcuts.
  The installer is unsigned, so Windows SmartScreen may say "Windows protected your PC": click **More info > Run anyway**.
  Use the **Update game data** button (top right) after a patch; downloaded data is stored in `%APPDATA%\Warframe Damage Calc`.
- **Web version:** https://warframe.hardn.net (or double-click `index.html`). Same calculator. Active promo codes are on `codes.html`.
- **Interface:** arsenal-style layout with weapon, Warframe and arcane browsers, drag-and-drop mod cards and a filterable mod grid. Item images load from the warframestat.us CDN; without internet they fall back to text placeholders.
- **CLI (needs Node 18+):**
  - `node cli.js calc examples/soma-prime-grineer.json`
  - `node cli.js optimize examples/optimize-soma-steelpath.json`
  - `node cli.js weapon "Soma Prime"` / `node cli.js mods "Soma Prime" crit` / `node cli.js search galvanized`
  - Add `--json` for machine-readable output.
- **Update game data after a patch:** `node cli.js sync` (downloads the latest `@wfcd/items`). Or just ask Claude.
- **Tests:** `node test/test.js` checks the engine against worked examples from the WARFRAME Wiki.

In the UI, **Copy build JSON** gives you a build you can paste to Claude or feed to the CLI.

## What it models

- Mods by slot order, element combination (HCET rules, innate/Valence primaries after mod slots), quantization (1/32 of base)
- Valence bonus on Kuva / Tenet / Coda / Dual Coda weapons (25–60% of base as Impact/Heat/Cold/Electricity/Toxin/Magnetic/Radiation), plus a Valence Fusion helper (`min(1.1×max, 60%)`, floor to 0.1%, ≥58%→60%)
- Base damage pool (Serration, Galvanized, arcane damage stacks, Vex Armor), separate multipliers (Eclipse), faction pool (Bane, Roar), vulnerability (Torxica spores, multiplicative with faction), extra Void (Xata's Whisper)
- Crit tiers (orange/red), flat crit (Arcane Avenger etc.), critical headshots (base crit multiplier x2, only on heads with that flag: `S.HEADCRIT_BY_FACTION`), weak point and headshot bonuses
- Status chance and proc weighting; Slash/Heat/Toxin/Electricity/Gas DoTs (faction applied twice), Heat refresh, Blast fuse and 10-stack burst
- Statuses you apply yourself (Viral, Corrosive, Magnetic, Puncture, Cold, Heat strip) build up over the fight and feed back into damage
- Fight length: DoT ticks, lingering clouds and status build-up all need time, so the calculator solves time-to-kill = fight length
- Extra attacks per shot (grenade + cloud), lingering damage fields (Torid cloud: 1 hit/s for 10 s), multi-target group DPS
- Enemy level scaling, Steel Path, shields, Overguard, faction vulnerabilities, armor DR `0.9 * sqrt(armor/2700)`
- Incarnon evolutions for 53 weapons, generated from the wiki (perk text turned into effects; unmodeled lines are listed)
- Mod rules: "Fire Rate / Multishot cannot be modified", trigger-only mods (Cannonades, incl. the Incarnon both-modes rule), weak point triggers
- Conditional buffs (On Kill stacks, per status type, combo) with per-buff stack overrides. On Kill stacks follow a kill rate (Horde 60/min, Steady 12/min, Boss, or custom), each buff's duration and how it loses stacks (one at a time for Galvanized and Merciless, each stack separately for Galvanized Scope, all at once for Frostbite-style arcanes, per the wiki); proc and weak point hit arcanes use the build's own proc and hit rate
- Riven stats (including spliced weak point traits) and custom buffs for anything not built in
- Optimizer: beam search plus local search (single and pair swaps, slot order, exilus, weapon arcane), locked and excluded mods

## Not modeled yet

Burst-fire delay, Radiation/Magnetic side effects beyond damage, ability damage, ammo economy (Plentiful Mayhem style ammo use),
Initial Combo and Heavy Attack Efficiency loops (the combo multiplier is set by hand), projectile speed extending falloff range. Mod and perk text the parser does not understand is listed
under "Not modeled" so nothing is dropped silently.

## Open modeling questions

Things the wiki does not settle, or that are not modeled yet. Each one is labeled in the code where it applies.

- **Not yet checked in game:** Heat stacks sharing one timer that every proc resets (`heatTicksPerProc`), and Corpus heads not taking critical headshots. Both follow the wiki; an in-game test with a real build would confirm them.
- **Heat without a fight length:** every Heat proc refreshes all Heat stacks, so on a target that never dies they would tick forever. With no enemy health or fight length set, each stack counts for at most 20 s (`S.HEAT_STEADY_CAP`); pick an enemy unit for the real time to kill.
- **Corpus critical headshots:** off for all Corpus by default (`S.HEADCRIT_BY_FACTION`), but the wiki says airborne Corpus units (Osprey, Raptor) do take them. The Enemy tab has a "Critical headshots" setting (Auto / Yes / No) to override it per target.
- **Crit promotion on some weak points** (The Murmur, Techrot, Scaldra backpacks, Rogue Culverin) is not modeled.
- **Status damage and headshots:** DoT ticks inherit the hit's average crit including headshots. The wiki does not say whether headshots carry over into DoTs; kept as an ASSUMPTION.
- **Heat armor strip** uses its steady-state uptime; the wiki ramps it to 50% over 2 s, and Status Duration slows the ramp.
- **Magnetic on Overguard break** (Electricity, 3% per stack, max 30%) is not modeled.
- **Code structure:** `src/sim.js` repeats some crit and DoT logic from the engine; the engine could hand the sim per-tier probabilities and tick counts instead.

## Where values come from

Public sources only. Nothing is read from the game client or a player account.

| Data | Source | Refreshed |
|---|---|---|
| Weapons, mods, arcanes, frames, enemy list | [@wfcd/items](https://www.npmjs.com/package/@wfcd/items) | weekly (GitHub Actions) |
| Enemy health/shield/armor/faction, cross-checks | [warframe-public-export-plus](https://www.npmjs.com/package/warframe-public-export-plus) (DE Public Export) | weekly |
| Incarnon evolutions | [WARFRAME Wiki](https://wiki.warframe.com) Incarnon Genesis pages, via the MediaWiki API | weekly |
| Current game build label | [warframe.com patch notes](https://www.warframe.com/en/patch-notes) | weekly |
| Game updates tab (patch notes, TL;DR, search) | [warframe.com patch notes](https://www.warframe.com/en/patch-notes), release dates from the WARFRAME Wiki when a page shows none (`scripts/scrape-patches.js`) | every 3 hours |
| Events tab (events, Baro, resets, cycles, DE news) | [warframestat.us](https://docs.warframestat.us/) community API (reads DE's public world state) | live, when the tab opens |
| Corrections where datasets lag | `data/overrides.json` (each entry names its official source; `set` for weapon fields, `attackSet` for one fire mode, `mods` to restore a dropped mod) | by hand |
| Active promo codes | WARFRAME Wiki Promo Codes, official event pages and the pinned forum thread, stored in `data/codes.js` | by hand |

- The app shows the game build, each source's version and fetch date ("Data sources and freshness" at the bottom),
  and a "Data note" on any weapon, enemy or frame where sources disagree or a value was corrected.
- Formulas: [Damage calculation](https://wiki.warframe.com/w/Damage_calculation), [Quantization](https://wiki.warframe.com/w/Quantization),
  [Critical Hit](https://wiki.warframe.com/w/Critical_Hit), [Status Effect](https://wiki.warframe.com/w/Status_Effect),
  [Damage over Time](https://wiki.warframe.com/w/Damage_over_Time), [Armor](https://wiki.warframe.com/w/Armor),
  [Weak Point](https://wiki.warframe.com/w/Weak_Point), [Damage/Overview Table](https://wiki.warframe.com/w/Damage/Overview_Table)
- Hand-maintained constants (factions, statuses, incompatible mods) live in `src/static.js` with a source link on each.
- Anything the sources do not state outright is tagged **ASSUMPTION** in the code and shown in the results notes.
- `test/test.js` includes in-game calibration checks (Torid arsenal numbers from Update 44.1).

## Features

- In-game arsenal layout: capacity bar, Config A-D per weapon (saved locally and to your account), 2x4 mod slots with
  weapon arcane and exilus, game-style stat panel (Fire Rate, Multishot, Damage, radial attacks, Incarnon form) with
  extra tabs for DPS/TTK, enemy, buffs, optimizer and builds. A "Classic view" toggle shows every panel at once.
- Phone layout: bottom tab bar (Mods / Stats / Enemy / More) and a full-screen mod browser
- Backgrounds: 44 images from the official Warframe Fansite Kit (Digital Extremes), with darken/blur controls and an
  optional random pick per visit. Listed in `assets/bg/manifest.json`; the "Fetch background art" workflow downloads
  and resizes them. Used under the Warframe Content Policy (non-commercial); images showing DE/Warframe logos are excluded.
- Weapon/Warframe/arcane/enemy browsers, drag-and-drop mod cards, mod ranks, slot polarities
- Mod value preview (what each equipped mod adds, what each mod in the browser would add), undo/redo (Ctrl+Z / Ctrl+Y, `/` focuses mod search)
- Capacity and forma checker (Orokin Catalyst, matching/mismatched polarity drain)
- Incarnon evolutions for 53 weapons, generated from the wiki (`scripts/scrape-web.js`, `src/incarnon.js`)
- Enemy units with level scaling and Steel Path (`src/enemy.js`), shields, Overguard, Magnetic, time to kill
- Build compare (pin A vs current), weapon leaderboard (optionally quick-optimized per weapon)
- Community builds (public share links, likes, reports), Discord link previews
- Riven tab: builder with each stat's real range for the weapon (wiki formula b x 10 x (rank + 1) x 1.2 x stat-count multiplier; Hotfix 44.1.3
  retired per-weapon dispositions on 2026-10-22), grader for your own riven, Riven Splicing in the editor, conversion of values from before the
  hotfix (DE's final disposition list in `data/old-dispositions.json`), best stats for the current build, saved rivens (browser or account).
  The riven is a Riven Mod card in a real slot (`src/riven.js`, `ui/riven.js`)
- Riven crafting suite (`src/riven-odds.js`, `ui/riven-craft.js`): exact chance per cycle for a goal (needed positives, allowed extras, negative,
  layouts, minimum roll), Trait Locking, expected Kuva and 50% / 90% marks, a Monte Carlo Riven Splicing planner (smart locking vs never), and the
  Kuva table. Layout odds (1 in 4 each) and equal trait odds are community data, not DE's, and the layout odds are editable
- Build importer (`src/modmatch.js`, `ui/import.js`, Builds tab): reads mod and arcane names from a screenshot of the in-game mod screen or
  single mod cards (bundled Tesseract.js, on the device), or from a typed list with optional ranks; edit-distance matching against the mods that
  fit the weapon, a review table (mod, rank, slot), and the weapon name on the screenshot offered as a switch
- Plat prices (switched off: warframe.market's bot protection blocks requests from the Worker; turn on with `MARKET_ENABLED = "1"` and the toggle in index.html if that changes): equipped mods, weapon arcane and Prime weapon sets priced from the warframe.market public API (median of the 5 cheapest
  online sellers at that rank, PC) through the accounts API `/market/price`, cached 10 minutes, following warframe.market's API rules
- Ask Teshin: crit / status / hybrid lean for the current weapon (three optimizer runs, `src/teshin.js`), mods and arcanes from recent
  patch notes tried in your build, and weekly sleepers from `scripts/meta-scan.js` (own math, Steel Path L150 Heavy Gunner, `data/meta.json`)
- Beginner / Advanced modes (Advanced shows every setting), help tips with wiki links on stats and settings, "How this number is made"
  step-by-step on the DPS tab, and `learn.html` explaining the whole formula
- Simulacrum tab (`ui/sim.js`): switch mechanics on or off (conditional buffs, own statuses, falloff, regenerating ammo, range
  conditions, Archon Shards), set kill rate, target distance (default 10m, a starting point rather than game data) and fight length, and a first-minute DPS timeline
- Damage falloff from the wiki falloff data per attack, battery weapons (refill rate and delay from each weapon's wiki page,
  `data/overrides.json`), Archon Shards, melee heavy attacks (listed heavy damage x combo multiplier, wind-up) and stances
  (per-hit multipliers from the wiki's Module:Stances/data, scraped weekly by `scripts/scrape-web.js` with `scripts/lua-table.js`)
- Shot by shot (`src/sim.js`): rolls each pellet's crit tier, headshot and status per pellet from the engine's per-hit numbers,
  repeats the fight (default 300 x 20s) and reports worst / 10% / median / 90% / best DPS with a combat log
- Forma-aware optimizer: `WF.capacity.formaPlan` finds the fewest Forma that fit a mod set and where the polarities go
  (innate polarities treated as movable, since the data does not say which slot they are on); `formaBudget`, `allowed`, `excluded`
- Best melee loop (`WF.engine.meleeRotation`): combo points from stance hit % x enemies hit, Heavy Attack Efficiency (max 90%),
  Initial Combo (refills 40/s), combo timer; tries 0-60 normal combos between heavies (wiki Melee Combo page)
- Riven import from screenshots with Tesseract.js bundled in `vendor/tesseract` (runs in the browser, loaded only when used),
  card text parsed by `WF.riven.parseCardText`; roll scanner with forced / excluded stats, chosen negative and roll quality
- What's new: Game updates (DE patch notes with a TL;DR from DE's own headings, full notes, search, calculator items highlighted),
  live Events (events, Baro Ki'Teer, Prime Resurgence, Nightwave, resets, open world cycles, DE news) and the changelog
- Installable web app with offline support (`sw.js`), light/dark toggle, feedback button, patch-change banner
- Desktop app: Discord sign-in, cloud sync, automatic updates (electron-updater reads `latest.yml` from the newest GitHub release; the "Release desktop app" workflow publishes the installer, its blockmap and `latest.yml`)

## Accounts (website and desktop app)

Optional Discord sign-in syncs saved builds and the owned-mods list, and lets you create share links
(`https://warframe.hardn.net/#share=ID`). Without signing in, everything is stored in the browser.
The desktop app signs in through a Discord window and syncs the same way. Opening `index.html` from disk keeps using local storage.
- Optional Twitch link (account menu): shows the creator's channel and a Live badge on their public builds. Needs the repository
  secrets `TWITCH_CLIENT_ID` and `TWITCH_CLIENT_SECRET` from a Twitch app at https://dev.twitch.tv/console/apps with the OAuth
  Redirect URL `https://warframe-api.hardn.net/auth/twitch/callback`. Without them the Link Twitch button stays hidden.
- Moderation: set the optional repository secret `ADMIN_DISCORD_IDS` (comma-separated Discord user IDs) to use `/admin/reports` and remove builds.

- API: `api/` (Cloudflare Worker + D1) served at `https://warframe-api.hardn.net`. Deployed by `.github/workflows/deploy-api.yml`.
- Repository secrets it needs: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`.
- Tests: `cd api && npm install && npm test` (runs the Worker locally with a mocked Discord).
- Privacy policy: `privacy.html`.

## Rebuilding the desktop app

Needs Node 18+. `npm install` then `npm start` (run in a window) or `npm run dist:win` (build the installer into `dist/`).
Building the Windows installer on Linux also needs Wine.

## Releasing

1. Bump `version` in `package.json`.
2. Add an entry at the top of `data/changelog.js` with the same version, the date, a one-line `tldr` and the changes. The site shows it in "What's new" and in a one-time banner for returning visitors. A test fails if the top entry does not match `package.json`.
3. Run `node scripts/changelog-md.js` to regenerate `CHANGELOG.md`, then `npm test`.
4. Bump `VERSION` in `sw.js` so browsers pick up the new files.

## Files

```
index.html, ui/        Browser UI
cli.js                 Command line
electron/              Desktop app shell (window, data updater)
build/                 App icon
api/                   Accounts API (Cloudflare Worker + D1)
src/static.js          Hand-maintained constants with sources
src/parser.js          Mod/arcane text -> structured effects
src/engine.js          Damage math
src/optimizer.js       Build search
scripts/sync-data.js   Data download/build
scripts/scrape-patches.js, scripts/patch-notes.js   Game updates feed (data/game-updates.json/.js)
data/                  Generated game data (game-data.json for CLI, game-data.js for UI), changelog.js
data/damage/           Compact agent-oriented damage views (formulas, constants, slim weapons); `npm run damage-data`
examples/, test/       Sample builds, wiki-based tests
.cursor/skills/        Cursor Agent Skills for calculator UX and Warframe-toned web design
```
