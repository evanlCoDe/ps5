# Hillbomb SF

The static platform ships the Vite build under `public/hillbomb-sf/`. Players use Play and the shared Game Compatibility dialog. Play starts fetching the entry document and asset manifests. Continue opens the iframe and starts the engine. The initial console selection remains Welcome.

The site owner confirmed permission to modify and host [Aarymanv's game](https://github.com/Aarymanv/hillbomb-sf) on December 14, 2026. Upstream provides asset licenses but no project-wide license. Keep the permission record and verify its scope before distributing the source or publishing elsewhere. Game and dependency notices are in `NOTICES.txt` and `assets/ASSET_LICENSES.md` in the game build. The optional Google skyline service is disabled by omission of a key.

## Maintenance

Run `scripts/hillbomb-sf/build.sh` from the platform repository to refresh the checked-in build. It fetches the pinned revision in a temporary directory, applies the platform patch and session entry, installs locked dependencies, builds and replaces the game directory. Normal platform exports use the prebuilt files. The Pages build keeps code and about 177 MiB of game files locally. To fit the hosting limit, pages.mjs directs cars, landmarks, pedestrians, material textures and HDR skies to the pinned upstream revision on raw.githubusercontent.com. These assets require network access to that host. Serve the map gzip files intact or with gzip content encoding. The loader handles both.

The frame limiter skips drawing while preserving the native updates to input and physics. It leaves the original initial preset and saved user choices intact. Automatic preset downgrades and dynamic resolution are disabled. The low-memory path limits concurrent material loading and map decompression. It still requires WebGL 2 and enough memory to load the city.

## Verification

Use `node --test tests/hillbomb-pacing.test.mjs` for deterministic frame scheduling. Serve the platform export at its configured base path, set `PLATFORM_TEST_URL` to the homepage, and run `node --test tests/hillbomb-sf.test.mjs` with Chrome installed. Repeat with `HILLBOMB_STANDARD=true` on a regular GPU. The first case emulates a 4 GB navigator hint. Neither test enforces a physical memory limit.
