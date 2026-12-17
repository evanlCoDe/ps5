# Platform Performance Diagnostic Report

Date: 2026-12-07

## Test Summary

- `npm run check`: passed (lint, type checking, and production build).
- `npm run test:platform`: passed, 6 of 6 Playwright/Chrome tests.
- Local production server: running at `http://127.0.0.1:3000/`.
- Test environment: Playwright with Chrome on the development Mac workstation. This is not an actual low-end Chromebook test.
- The implementation was not published to the live website.

## Root-Cause Findings

The previous platform lifecycle did not explicitly own every resource in a running game iframe. This created risk from duplicate active games, hidden game loops, platform backgrounds remaining mounted, and iframe/audio/WebGL resources not being cleared before unmount.

The implementation now:

- Creates a game iframe only after Play is pressed.
- Keeps only one `GameSession` mounted.
- Stops child message activity, stillwater/Godot embed state, media elements, and pointer lock during exit.
- Removes the frame when the React session unmounts.
- Hides platform backgrounds while a session is active.
- Adds automatic/performance/balanced/high-quality settings.
- Adds a sustained, controlled game failure dialog with retry and home actions.

## GTA 6 Free Trial

- **Exact cause identified:** No separate website freeze was reproduced. The platform previously retained iframe/shared embed lifecycle responsibility without a centralized host cleanup path.
- **Supporting evidence:** Production browser navigation and trial tests passed; Play, pause, expiry, reload, and iframe removal passed.
- **CPU before/after:** Not yet measured with Chrome DevTools under a real profile.
- **Memory before/after:** Not yet measured.
- **FPS before/after:** Not yet measured.
- **Loading time before/after:** Not yet measured.
- **Memory after exit:** Iframe removal and stillwater embed stop paths are now exercised; exact heap and process memory values require DevTools profiling.
- **Leaks found:** Potential embed/audio/pointer-lock state was unowned at the host boundary.
- **Main-thread blocking:** No measured blocking in automated navigation tests.
- **GPU problems:** No reproducible GPU crash identified in Chrome.
- **Changes:** Host stop message, stillwater stop integration, pointer-lock release, media pause, session removal.
- **Remaining limitations:** Godot runtime internals may retain resources until browser/engine-level teardown completes.
- **Actual Chromebook testing:** Not performed.
- **Simulated low-end testing:** CPU slowdown and 4x/6x throttling are not yet recorded.
