# Narration register v0.7.1
Implemented, device testing pending: First Trial briefing on new quest; replay from menu; pressure plate activation cue; victory scene with full-party or fallen-hero wording. Speech uses device synthesis, British voice preferred, text fallback, replay and skip. Voice preference saved separately. Elder is an animated SVG placeholder with distinctive pendant. Planned: recorded voice, 3D rig, defeat and boss scenes, journal, separate volume, further contextual triggers. Backstory: elderly former warrior, identity concealed, potential playable prequel. No plot revelations in public files.


## v0.7.2 — Recorded narration and atmosphere
Implemented: separate campaign story and quest briefing, recorded MP3 playback with replay/skip, survivor-specific outcomes and defeat, selected contextual discovery/combat/loot/plate cues, 22-second ordinary commentary cooldown, independent persistent voice/music/ambience levels and ducking. Audio starts after interaction; procedural original oscillator music and randomized stereo drip/rustle effects are provisional, not recorded Foley. All 31 clips packaged; unused clips reserved. Clip boundaries and spoken wording require listening QA. No gameplay costs or animation timing changes intended. Previous saves retained. Static syntax and archive checks only; device testing pending.

## v0.7.2.1 — Elder cinematic prototype
Full viewport illustrated SVG chamber, independent head and staff gestures, candle flicker, speech-state motion, approximate word-proportional subtitle timing, replay/pause/skip, persistent voice mute and master mute for existing audio buses. No lip sync or rigged 3D; timing and iPhone playback require testing. Gameplay rules unchanged.


## v0.7.2.2
Implemented: slow stooped Elder posture, small independent head/grip/breath movements; speech activity estimated from audio silence detection. Subtitle cues use measured speech intervals and short chunks, not verified word alignment. Cinematics close two seconds after audio ends; replay/pause cancel pending close; skip closes immediately. Existing audio and save schema unchanged. Test on iPhone: all six speeches, pause/replay near ending, mute, skip, automatic destination, subtitle timing, reduced motion, gameplay/save regression. Device testing pending.
