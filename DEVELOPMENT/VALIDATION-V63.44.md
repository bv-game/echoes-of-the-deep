# V63.44 release pass validation
- Node VM: approved q01_intro queued exactly once, deferred for loading, menu opens only on completion. Restored campaigns retain their previous intro bypass. Redundant optional welcome removed from runtime cue table. Cinematic renderer is silent; parent owns narration.
- Node VM: QA menu inaccessible even with stale global, isolated test session retirement removes only QA session keys, leaves real storage untouched, rejects external return URL. Player guide opens from Settings and returns to paused main menu.
- Syntax checks: 152 production JS/module/inline-script units, zero failures.
- Quest 4 runtime flow and mocked production host boot, first frame, saved lore and progression passed. The mock does not provide animated chest models, so chest visual warnings are expected in this harness.
- Not a live Safari/iPhone test or a complete end-to-end playthrough. Preserve inherited assets.
