# Horizon Remade

The site serves the prebuilt game from `public/horizon-remade/` after compatibility confirmation. The nine site images are separate in `public/assets/horizon-remade/`. The original title screen, driver profile, local progression, AI opponents and driving simulation run inside the game frame.

## Rebuild

From the platform root, run `scripts/horizon-remade/build.sh` with Git, Node 24+, npm and rsync. The script fetches the pinned [upstream revision](https://github.com/Henry-fan88/horizon-remade/tree/ec4ce49a8f781329d51ee14ea7fa8d4d2a42b5d4), applies the platform patch, installs locked dependencies in a temporary checkout and replaces the game build. Normal Next.js exports use the included build.

The patch starts in solo mode, hides network controls, disables dynamic resolution and connects the original renderer to the platform lifecycle. The FPS cap leaves the game's own preset and pixel ratio intact. The game includes the MIT license, third-party notices, model credits, surface attribution and runtime licenses. All upstream model and texture files are unchanged.

## Test

Serve the static site and set `PLATFORM_TEST_URL` to its home URL including any base path. Run `node --test tests/horizon-remade.test.mjs` with Chrome installed. The default reports 4 GB RAM. Set `HORIZON_STANDARD=1` for a standard GPU with 8 GB reported RAM or `HORIZON_CHROMEOS=1` for an 8 GB ChromeOS browser profile. The test exercises the actual renderer and separately checks the limiter with simulated 144 Hz timestamps. These checks do not benchmark hardware throughput.
