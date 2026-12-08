# v0.7.2 iPhone testing
- Hear the Story: recorded campaign story, replay, skip.
- Enter dungeon: distinct recorded briefing, skip. Continue saved quest: no repeated briefing.
- Listen for music and irregular drips/scuttles; verify ducking and recovery.
- Change voice/music/ambience independently in menu and pause; verify persistence and no errors after entering dungeon.
- Discover enemies, open chest, activate plate, fight and lose a hero; check contextual clips match events and do not interrupt controls.
- Finish with four, two or three, and one survivor; defeat all heroes; check correct speeches and close behavior.
- Regression: movement, door/chest, traps, combat, escape, guild resurrection, save/continue.
- Background and return: audio resumes after tap.
- Check clip boundaries by ear.

## v0.7.2.1
- Story and quest briefing fill viewport in both orientations; no scrolling.
- Check head/staff motion, pause, replay, skip, subtitles, voice mute and master mute persistence.
- Check outcome scenes and ordinary commentary; regression movement, combat, save/continue.


## v0.7.2.2
Implemented: slow stooped Elder posture, small independent head/grip/breath movements; speech activity estimated from audio silence detection. Subtitle cues use measured speech intervals and short chunks, not verified word alignment. Cinematics close two seconds after audio ends; replay/pause cancel pending close; skip closes immediately. Existing audio and save schema unchanged. Test on iPhone: all six speeches, pause/replay near ending, mute, skip, automatic destination, subtitle timing, reduced motion, gameplay/save regression. Device testing pending.
