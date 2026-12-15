# 0.8.0.2n — spellbook test build
Replace index.html and hero-runtime-hud-v13.js in integration/. Existing dice-overlay.html unchanged.
Starting spells: Runeblast unlimited, 1 die, range 3; Frostbind twice, 2 dice, range 2, damage freezes movement for next enemy phase (AI pending); Lifeweave twice, +3 HP capped, self or living ally, range 3. Straight-line centre distance, diagonal casting allowed; conservative corner blocking; discovered targets only. One action, existing movement rules. Owned spell list in session state; campaign save and acquisitions pending. Target selection uses a list with coordinates, not board outlines yet. Frostbind and Lifeweave use native clips and calibrated anchors/colors but adapted Runeblast particle renderer, not exact lab effects. Healing camera requires visual testing.

Remaining approved effects: Infernal Breath, Stormweave, Purging Flame, Ward of Light, Fortune’s Whisper, Shadowstep, Truthseeker, Wrath of the Ancients, Soulcall. Permanent ownership and guild acquisition are approved design rules, implementation pending.


## 0.8.0.2n.2 — Defensive reactions
Zero damage (miss or full defence) uses a compatible native defensive animation, randomly varied without immediate repetition where possible. If none exists, use a procedural evasive reaction. Positive damage and fatal reactions unchanged. Shared battle runtime applies to heroes and enemies; future DM attacks must use it.


### 0.8.0.2n.3
Combat result notification after final dice resolution, before cinematic: critical hit, hit, blocked or miss; Lifeweave success before casting (no dice required). 950 ms total fade, no input or rule changes.


### 0.8.0.2o.4 — Diagonal spell targeting
Characters in squares touched only at a diagonal corner do not block spells. Characters in traversed squares still block. Both flanking terrain squares must be open and explored at exact corner crossings; walls, closed doors and solid obstacles remain blocking. Applies to offensive and healing spells. Range and action rules unchanged. Device verification pending.


### 0.8.0.2p.5 — mechanism interactions
Lever requires exactly one orthogonally adjacent square and consumes the primary action (once per hero turn). Safe pressure plate remains automatic and free. If multiple reachable lever/disarm options exist, a choice menu is presented. Trap damage and disarmed safety unchanged. Device validation pending.


### 0.8.0.2p.7
Entrance cinematic test: native Wizard Runeblast casting and floor-target particles, victim hit/death clip selection, Dwarf interaction clip when available (procedural inspection fallback), validated combat camera candidate. Existing disarmed-trap glance and gameplay rules retained. Door swing clearance and configurable hinge direction required for quest authoring. Device validation pending.


### 0.8.0.2q
Barracks fireplace discovery holds the camera through the opening before displaying the discovery popup; the revealed threshold is marked explored, not the room beyond. Holding Cells hatch has a short floor-level reveal. Search discoveries are presented sequentially. Door audio deferred to audio stage: commercially usable opening/closing, hinges, stone, portcullis and lock variations, positional and synchronized. Device testing pending.


### 0.8.0.2q.1
Restore original Goblin 1 HP and Orc 2 HP; boss unchanged pending confirmation. Temporarily remove two Barracks enemies for fireplace testing. Player history filters technical entries and opens at newest event; internal diagnostics retained in hudDiagnostics. Spells label and player-facing message. DM guards use model identity; repeated visual attack root cause remains unconfirmed.


### 0.8.0.2q.4
Murgath HP 8. Board labels and controls hidden during DM cinematics. Wizard zero-damage defence uses short casting clips and a provisional purple ward, without spell or action cost. Device visual validation pending.
