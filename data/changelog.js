/*
 * Release notes, newest first. Shown in What's new > Changelog and used for the update banner.
 * Add an entry at the top for every release: version (matches package.json), date (YYYY-MM-DD),
 * a one-line tldr, and short sections. Keep it in plain patch-note style.
 */
window.WF_CHANGELOG = [
  {
    version: '0.17.0', date: '2026-12-19',
    tldr: 'Promo codes page with currently active Warframe redeem codes, plus a game data refresh to Hotfix 45.0.5.',
    sections: [
      { title: 'Added', items: [
        'Codes page listing currently active Warframe promo codes, with reward, expiry when known, copy and official redeem links. Codes are case-insensitive and redeem at warframe.com/promocode or in the in-game Market.',
        'Creator and community glyph codes sit in collapsed sections so the calculator stays uncluttered. Open Codes in the top bar.'
      ] },
      { title: 'Changed', items: [
        'Game data synced to @wfcd/items 1.1276.73, warframe-public-export-plus 0.6.14 and Hotfix 45.0.5.',
        'Restored four Nightwave weapon augments that 1.1276.73 omitted: Combat Reload, Eximus Advantage, Metamorphic Magazine and Range Advantage.',
        'Service worker cache bumped to wfcalc-v31.'
      ] }
    ]
  },
  {
    version: '0.16.0', date: '2026-10-29',
    tldr: 'Valence Fusion helper and Dual Coda support, Torxica spore vulnerability, tighter damage math notes, and compact AI damage data.',
    sections: [
      { title: 'Added', items: [
        'Valence Fusion helper on adversary weapons: plug in two percents and get the wiki result (1.1× max, floor to 0.1%, ≥58% → 60%).',
        'Dual Coda Torxica counts as an adversary weapon for Valence (it was missed by the old name check).',
        'Dual Coda Torxica Spore Damage Vulnerability (+50%, multiplicative with faction, double-dips status) under Conditional buffs.',
        'Progenitor element table and Valence percent normalization (25–60 or 0.25–0.60).',
        'Compact damage-calc data under data/damage/ for agents (formulas, constants, slim weapons).'
      ] },
      { title: 'Changed', items: [
        'Valence UI shows the extra base damage on the current attack and links the Fusion / Progenitor wiki pages.',
        'Service worker cache bumped to wfcalc-v29.'
      ] }
    ]
  },
  {
    version: '0.15.1', date: '2026-10-29',
    tldr: 'Quieter first view: collapsed mod browser, Weapon → Mods → Results path, thinner chrome.',
    sections: [
      { title: 'Changed', items: [
        'On desktop the mod browser stays closed until you press Browse mods or click an empty slot. The phone sheet is unchanged.',
        'A short Weapon → Mods → Results path under the top bar jumps to each step.',
        'Background, layout, feedback and download sit under More; config undo/redo/clear sit under Edit.',
        'Arsenal stats and Incarnon evolutions stay collapsed so the combat headline and mod board can lead.',
        'Service worker cache bumped to wfcalc-v28.'
      ] }
    ]
  },
  {
    version: '0.15.0', date: '2026-10-22',
    tldr: 'Rivens follow Hotfix 44.1.3, with a new crafting suite and a build importer that reads screenshots.',
    sections: [
      { title: 'Changed', items: [
        'Riven dispositions are gone, as of Hotfix 44.1.3. Every riven now rolls with the same 1.2 multiplier, so riven ranges, grades and the roll scanner use 1.2 for every weapon. The Arsenal shows each weapon\'s old number for reference.',
        'Riven numbers from before October 22 can be converted in one click, in the editor, when importing a screenshot, and in your saved rivens. The old values come from DE\'s list in the patch notes.',
        'The Riven tab now uses the wiki\'s full riven formula, so lower riven ranks follow it exactly.'
      ] },
      { title: 'Added', items: [
        'Riven crafting suite (Riven tab): pick the traits you want and see your chance per cycle, the average cycles and Kuva, and when half or 90% of players would have it. Each trait on your riven also gets a row for locking it.',
        'Splicing planner: plays out "cycle, lock, splice, cycle" hundreds of times for each recipe and compares smart locking with never locking.',
        'Riven Splicing in the editor: splice buttons apply the recipe, keep the higher roll, and leave the new random trait for you to fill in.',
        'Build importer (Builds tab): read mods from a screenshot of the in-game mod screen or from single mod cards, or type a list like "Serration 10". You check each match, rank and slot before anything changes. Screenshots stay on your device.',
        'How the math works: a new section on riven math and crafting odds.'
      ] },
      { title: 'Notes', items: [
        'DE has not published the riven cycling odds. The suite uses community testing (each layout about 1 in 4, every trait equally likely), and you can change the layout odds.',
        'Ammo Efficiency is now capped at 75% (Hotfix 44.1.3). The calculator does not model ammo use, so damage numbers do not change.'
      ] }
    ]
  },
  {
    version: '0.14.0', date: '2026-10-19',
    tldr: 'The Windows app now updates itself.',
    sections: [
      { title: 'Added', items: [
        'Automatic updates for the Windows app: it checks for a new version when it starts and every few hours, downloads it in the background and installs it when you close the app. A "Restart to update" button installs it right away.'
      ] },
      { title: 'Notes', items: [
        'Apps on 0.13.1 or older need this version installed once by hand from the download page; after that, updates arrive on their own.'
      ] }
    ]
  },
  {
    version: '0.13.1', date: '2026-10-19',
    tldr: 'More accurate critical headshots, Heat damage and armor, with a Critical headshots setting on the Enemy tab.',
    sections: [
      { title: 'Fixed', items: [
        'Critical headshots now double the weapon\'s base crit multiplier with crit mods applied on top, and only on enemies whose heads take them. Corpus humanoids, most of The Murmur and Techrot do not.',
        'Heat stacks share one timer that every Heat proc resets, worked out from your proc rate instead of an on/off cutoff. The shot-by-shot sim follows the same rule.',
        'Armor above 2,700 now uses 300 / (armor + 300), and every damage type gets at least 1 damage through armor.'
      ] },
      { title: 'Added', items: [
        'Critical headshots setting on the Enemy tab (Auto, Yes, No), for targets like Corpus Ospreys that do take them.'
      ] }
    ]
  },
  {
    version: '0.13.0', date: '2026-10-18',
    tldr: 'Shot-by-shot fights with a combat log, a Forma-aware optimizer, an automatic melee combo loop, and riven import from screenshots with a roll scanner.',
    sections: [
      { title: 'Added', items: [
        'Shot by shot (DPS tab, Advanced): rolls every pellet\'s crit, headshot and status like the game, repeats the fight hundreds of times and shows worst, unlucky, median, lucky and best DPS with a spread chart and a combat log.',
        'Forma budget for the optimizer: only builds that fit your capacity with that many Forma count, and the slot polarities are set for you. Also "Only use" and "Never use" mod lists.',
        'Best melee loop: works out the combo from your stance, Heavy Attack Efficiency, Initial Combo and the combo timer, and finds the best mix of normal combos and heavy attacks. Heavy attacks use that combo automatically.',
        'Riven import from a screenshot: paste or pick an image of your riven and the stats fill in. It is read on your device.',
        'Roll scanner: pick stats a riven must have or never use, a specific negative, and roll quality from worst to perfect, with an option to re-optimize your mods around the top results.'
      ] },
      { title: 'Changed', items: [
        'Initial Combo, Combo Duration and Heavy Attack Efficiency mods now count.'
      ] }
    ]
  },
  {
    version: '0.12.0', date: '2026-10-18',
    tldr: 'Beginner and Advanced modes, the new Simulacrum tab, step-by-step math with help tips, and modeling for falloff, regenerating ammo, Archon Shards, stances and heavy attacks.',
    sections: [
      { title: 'Added', items: [
        'Beginner and Advanced modes. Beginner keeps the essentials; Advanced shows every setting. New visitors start in Beginner and your choice is remembered.',
        'Simulacrum tab: switch each mechanic on or off, set kill rate, target distance and fight length, and see how DPS ramps up over the first minute.',
        '"How this number is made" on the DPS tab walks through every step from base damage to sustained DPS with your numbers.',
        'Help tips on stats and settings, each with a wiki link, and a Learn page that explains the whole damage formula.',
        'Damage falloff by distance for every weapon that has it, plus area falloff from the blast centre.',
        'Regenerating ammo for Coda Bubonico, Bubonico, Fulmin, Cycron, Plinx and other battery weapons.',
        'Range conditions: Shotgun Vendetta and Range Advantage follow the target distance.',
        'Archon Shards: five slots with Crimson, Violet, Topaz and Emerald weapon bonuses and Tauforged shards.',
        'Melee stances with real per-hit combo data from the wiki, and heavy attacks with combo multiplier, wind-up and Killing Blow.'
      ] },
      { title: 'Changed', items: [
        'Kill rate, combo, fight length and the conditional buff switches moved from Buffs to the Simulacrum.',
        'Weapon data notes now sit on the Arsenal tab instead of under the weapon name.'
      ] }
    ]
  },
  {
    version: '0.11.0', date: '2026-10-18',
    tldr: 'On Kill buffs now follow a kill rate setting, proc-based arcanes work, and Coda Bubonico uses shotgun mods like in game.',
    sections: [
      { title: 'Added', items: [
        'Kill rate setting under Conditions: Horde, Steady, Boss or a custom kills per minute. On Kill buffs use the stacks you would actually hold, based on each buff\'s duration and how it loses stacks, so Primary Merciless falls off at lower kill rates while Galvanized mods stay close to full.',
        'Primary Frostbite, Primary Blight, Conjunction Voltage and Primary Crux now count, with stacks based on your own Cold, Toxin or Electricity procs and weak point hits.',
        'Empty conditional stack boxes show the stacks being used.'
      ] },
      { title: 'Changed', items: [
        'Galvanized Scope\'s headshot kill stacks follow your headshot rate instead of assuming full stacks.'
      ] },
      { title: 'Fixed', items: [
        'Coda Bubonico now uses shotgun mods (Galvanized Hell, Galvanized Savvy, Primed Point Blank and the rest). It was listed as a rifle.',
        'Coda Bubonico\'s Burst and Radial Attack no longer use the main fire\'s 7 pellets.'
      ] }
    ]
  },
  {
    version: '0.10.0', date: '2026-10-17',
    tldr: 'Ask Teshin: find out whether a weapon wants a crit, status or hybrid build, try mods from the latest patches, and check this week\'s sleeper picks.',
    sections: [
      { title: 'Added', items: [
        'Ask Teshin button next to Remove all.',
        'Build lean: compares the best build, a crit-only build and a status-only build for your current enemy and buffs, and calls it Crit, Status or Hybrid (one style needs a 15% lead). Any of the three builds can be applied in one click.',
        'Patch picks: mods and arcanes from recent patch notes that fit the weapon, tested in your build with the DPS change.',
        'Sleepers: a weekly scan of every weapon against a level 150 Steel Path Heavy Gunner, highlighting high-disposition weapons that still perform near the top.',
        'Quick links to the wiki, r/Warframe and Overframe for community builds.'
      ] }
    ]
  },
  {
    version: '0.9.1', date: '2026-10-17',
    tldr: 'Plat prices are paused while I work out access with warframe.market.',
    sections: [
      { title: 'Changed', items: [
        'Hid the plat price badges and toggle. warframe.market currently blocks requests from the calculator\'s server, so prices could not load.'
      ] }
    ]
  },
  {
    version: '0.9.0', date: '2026-10-17',
    tldr: 'Plat prices from warframe.market for equipped mods and Prime weapon sets.',
    sections: [
      { title: 'Added', items: [
        'Price badge on each equipped mod at its current rank, with a link to the listing.',
        'Prime weapon set price and a total cost for the build, skipping mods you own.',
        'Plat prices toggle under the mod slots.'
      ] }
    ]
  },
  {
    version: '0.8.0', date: '2026-10-17',
    tldr: 'New Riven tab: build, grade and save rivens, and find the best stats for your build.',
    sections: [
      { title: 'Added', items: [
        'Riven builder with the real roll range for every stat on the selected weapon, including Update 44.1 spliced traits.',
        'Riven grader: enter your riven\'s numbers to see where each roll landed and an overall grade.',
        'Best stats: ranks 2- and 3-stat combinations for your current build and enemy.',
        'Saved rivens per weapon, stored in your browser or on your account.'
      ] },
      { title: 'Changed', items: [
        'Rivens now sit in a real mod slot: they use capacity, follow slot order for elements, and the optimizer builds around them.',
        'Builds saved with the old riven fields are converted automatically.'
      ] }
    ]
  },
  {
    version: '0.7.0', date: '2026-10-16',
    tldr: 'Link your Twitch channel and show a LIVE badge on your public builds.',
    sections: [
      { title: 'Added', items: [
        'Link Twitch from the account menu (website and desktop app).',
        'Your channel appears on your public builds, with a LIVE badge and the game while you stream.',
        'Option to hide your channel, or unlink at any time.'
      ] },
      { title: 'Notes', items: [
        'Warframe loadouts are not imported from Twitch. DE does not offer that data to other sites.'
      ] }
    ]
  },
  {
    version: '0.6.0', date: '2026-10-16',
    tldr: 'Game updates and live events, right inside What\'s new.',
    sections: [
      { title: 'Added', items: [
        'Game updates tab: the latest Warframe patch notes with a summary, the full notes, search, and highlights for items you can build here.',
        'Events tab: current and upcoming events, Baro Ki\'Teer, Prime Resurgence, Nightwave, resets, open world cycles and DE news, with live countdowns.'
      ] }
    ]
  },
  {
    version: '0.5.1', date: '2026-10-15',
    tldr: 'Valence bonus for Kuva, Tenet and Coda weapons, the Coda Bassocyst Mercy Kill buff, and this change log.',
    sections: [
      { title: 'Added', items: [
        'Valence bonus (element and 25-60%) for Kuva, Tenet and Coda weapons, applied as base damage like in game.',
        'Coda Bassocyst Mercy Kill buff, toggleable under Buffs > Conditional stacks.',
        'What\'s new: release notes with a short summary for every update.'
      ] },
      { title: 'Fixed', items: [
        'On Weak Point Kill buffs such as Primary Deadhead now count when conditional buffs are at max.'
      ] }
    ]
  },
  {
    version: '0.5.0', date: '2026-10-15',
    tldr: 'Arsenal-style redesign with a proper phone layout, Config A-D and official backgrounds.',
    sections: [
      { title: 'Added', items: [
        'Arsenal-style screen: capacity bar, Config A-D, 2x4 mod slots with weapon arcane and exilus, in-game style stat list.',
        'Stat panel tabs: Arsenal, DPS & TTK, Enemy, Buffs, Optimize and Builds.',
        'Phone layout with a bottom tab bar and a full-screen mod browser.',
        'Classic view toggle.',
        'Backgrounds from DE\'s official Warframe Fansite Kit.'
      ] },
      { title: 'Fixed', items: [
        'Exilus mods are recognized again.',
        'Returning visitors get new versions right away.'
      ] }
    ]
  },
  {
    version: '0.4.0', date: '2026-10-15',
    tldr: 'Major damage math overhaul and game data updated to Hotfix 44.1.1.',
    sections: [
      { title: 'Changed', items: [
        'Your own status effects now build up over the fight and feed back into damage.',
        'Time to kill and fight length are solved together, so DoTs and clouds stop when the target dies.',
        'Lingering damage fields, extra attacks per shot and group DPS.',
        'Faster optimizer.'
      ] },
      { title: 'Data', items: [
        'Enemy stats from DE\'s Public Export.',
        'Incarnon evolutions for 53 weapons.',
        'Weekly automatic data refresh.'
      ] }
    ]
  },
  {
    version: '0.3.0', date: '2026-10-15',
    tldr: 'Mod value preview, ranks and polarities, undo/redo, enemy scaling, compare and community builds.',
    sections: [
      { title: 'Added', items: [
        'Mod value preview, mod ranks, slot polarities and a capacity checker.',
        'Undo and redo, Incarnon presets.',
        'Enemy level scaling with Steel Path, shields, Overguard and time to kill.',
        'Build compare, weapon leaderboard and community builds.',
        'Installable web app and light/dark theme.'
      ] }
    ]
  },
  {
    version: '0.2.0', date: '2026-10-14',
    tldr: 'Game art throughout, plus Discord sign-in for saved builds and share links.',
    sections: [
      { title: 'Added', items: [
        'Weapon, Warframe and arcane browsers with in-game images and drag-and-drop mods.',
        'Discord sign-in, cloud builds, owned mods and share links.'
      ] }
    ]
  },
  {
    version: '0.1.0', date: '2026-10-14',
    tldr: 'First release: damage calculator, build optimizer, web version and Windows app.',
    sections: [
      { title: 'Added', items: [
        'Weapon damage calculator with mods, arcanes, Warframe buffs, armor and factions.',
        'Build optimizer.',
        'warframe.hardn.net and a Windows installer.'
      ] }
    ]
  }
];
