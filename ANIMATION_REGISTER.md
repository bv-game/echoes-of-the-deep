# Animation register — v0.6.3
Implemented prototype: three camera/weapon attack patterns (overhead, sweep, thrust), class-dependent duration, wind-up, strike, reaction, recovery; critical duration multiplier; no immediate repeat per hero. Simple procedural weapon, not articulated hands.
Targets: six standard attacks per hero; at least three variants for defence, spells, misses, injury and deaths; four fatal finishes per hero. Match weapon, space, target and dice outcome. Define trigger, purpose, pose, weight transfer, impact, recovery, camera, duration and audio cues for each.
Pending: mechanical dwarf and magical wizard disarm 5–8 seconds; trap-specific activation and safe-crossing choreography; persistent fallen models; articulated rigs; enemy, exploration, escape and guild variants. No paid assets used.


## v0.6.3.1 — implemented, device testing pending
Plate activation: depress plate, glance down 650ms, persistent notice, recover 450ms. Implemented procedural camera only; mechanical audio and articulated feet planned.


## v0.6.3.2 — Trap rules (supersedes earlier avoidance rules)
Known active traps: warn before route; cancel preserves route and action. Dwarf 100%, Wizard 75% disarm with unused primary action; no additional movement cost, remaining route may continue in first person. Further active traps, non-specialists, used action or concealed traps trigger on entry, lose 1 HP and end turn. Successful disarm is permanent and saved. Manual disarm uses the same procedural 5-second camera and light sequence; manual failure damages from adjacent square. Movement failure enters trap square (existing ally collision safeguard applies). No safe-crossing probability remains. Existing visual materials retained. Implemented in source; device testing pending.
