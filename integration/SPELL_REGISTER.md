# 0.8.0.2n — spellbook test build
Replace index.html and hero-runtime-hud-v13.js in integration/. Existing dice-overlay.html unchanged.
Starting spells: Runeblast unlimited, 1 die, range 3; Frostbind twice, 2 dice, range 2, damage freezes movement for next enemy phase (AI pending); Lifeweave twice, +3 HP capped, self or living ally, range 3. Straight-line centre distance, diagonal casting allowed; conservative corner blocking; discovered targets only. One action, existing movement rules. Owned spell list in session state; campaign save and acquisitions pending. Target selection uses a list with coordinates, not board outlines yet. Frostbind and Lifeweave use native clips and calibrated anchors/colors but adapted Runeblast particle renderer, not exact lab effects. Healing camera requires visual testing.

Remaining approved effects: Infernal Breath, Stormweave, Purging Flame, Ward of Light, Fortune’s Whisper, Shadowstep, Truthseeker, Wrath of the Ancients, Soulcall. Permanent ownership and guild acquisition are approved design rules, implementation pending.


## 0.8.0.2n.2 — Defensive reactions
Zero damage (miss or full defence) uses a compatible native defensive animation, randomly varied without immediate repetition where possible. If none exists, use a procedural evasive reaction. Positive damage and fatal reactions unchanged. Shared battle runtime applies to heroes and enemies; future DM attacks must use it.


### 0.8.0.2n.3
Combat result notification after final dice resolution, before cinematic: critical hit, hit, blocked or miss; Lifeweave success before casting (no dice required). 950 ms total fade, no input or rule changes.
