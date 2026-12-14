# GTA Times Square

The platform serves the prebuilt Vite game from `public/times-square/`. Players need a WebGL 2 browser. The game runs entirely in its iframe after Play. The site's existing startup flow is separate.

## Rebuilding the game

From the platform root with the platform dependencies installed, run `scripts/times-square/build.sh`. It fetches Patrick Sun's pinned MIT source revision in a temporary directory, applies `platform.patch`, installs locked game dependencies, prepares textures using the platform's Sharp installation and replaces the generated game directory. The script needs Git, Node, npm and rsync. The normal Next.js export uses the checked-in build directly.

The three screenshots and title logo in `public/assets/times-square/` are used with permission confirmed by the site owner. The sunset shot doubles as the tab background. All six Port Authority textures are original SVG compositions rasterized at build time. The generated game retains the original asset inventory in CREDITS.md, the MIT and Three.js notices and the Changa One license. The upstream credits describe the original signs, which are absent from this distribution.

## Testing

Build with `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/ps5 npm run build -- --webpack` and serve the exported `out/` directory at `/ps5/` on a static test host. Set `PLATFORM_TEST_URL` to that homepage and run `node --test tests/times-square.test.mjs` with Chrome installed. The integration test emulates 4 GB device memory and a visibility change. It also exercises context loss, retry, pointer lock, duplicate tabs, Home and navigation to the existing GTA 6 game.

The game alone can be tested under `times-square/index.html`. Append `?q=low` to exercise the reduced mode. Performance depends on device, display size, shader compilation and driver support. The reported caps are upper targets. A browser that cannot allocate a WebGL 2 context cannot run the game.
