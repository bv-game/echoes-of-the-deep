# 0.8.0.2n — spellbook test build
Replace index.html and hero-runtime-hud-v13.js in integration/. Existing dice-overlay.html unchanged.
Starting spells: Runeblast unlimited, 1 die, range 3; Frostbind twice, 2 dice, range 2, damage freezes movement for next enemy phase (AI pending); Lifeweave twice, +3 HP capped, self or living ally, range 3. Straight-line centre distance, diagonal casting allowed; conservative corner blocking; discovered targets only. One action, existing movement rules. Owned spell list in session state; campaign save and acquisitions pending. Target selection uses a list with coordinates, not board outlines yet. Frostbind and Lifeweave use native clips and calibrated anchors/colors but adapted Runeblast particle renderer, not exact lab effects. Healing camera requires visual testing.

0.8.0.2n.1: replace index.html only if v13 runtime already installed.


## 0.8.0.2n.2 — Defensive reactions
Zero damage (miss or full defence) uses a compatible native defensive animation, randomly varied without immediate repetition where possible. If none exists, use a procedural evasive reaction. Positive damage and fatal reactions unchanged. Shared battle runtime applies to heroes and enemies; future DM attacks must use it.


### 0.8.0.2n.3
Combat result notification after final dice resolution, before cinematic: critical hit, hit, blocked or miss; Lifeweave success before casting (no dice required). 950 ms total fade, no input or rule changes.


## 0.8.0.2o — Dungeon Master phase
Discovered living enemies act once per round, shortest known walkable route to adjacent hero, no occupied squares, frozen enemies cannot move but may attack adjacent heroes. Provisional balance: Goblin 4 movement/1 attack die, Orc 3/2, boss 3/3; enemy attack and hero defence 50% per die, two hero defence dice. Ties favour lowest current HP. All heroes dead ends quest. Existing player combat unchanged. Enemy movement camera and balance require device testing.


## 0.8.0.2o.1
Dungeon Master phase locked once per round; snapshot eligible enemies at phase start, each enemy instance may act and attack once. Distinct enemies may attack the same hero. Enemy turn messages include instance number for testing.


## 0.8.0.2o.2
Lifeweave now uses the same validated combat camera selector as offensive attacks, with first-person fallback. Self healing uses a fixed side axis for candidate selection. Device testing pending.
