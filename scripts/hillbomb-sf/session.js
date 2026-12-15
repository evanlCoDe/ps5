let stopped = false;
let release, renderer, audio;
const notify = type => parent.postMessage({ channel: 'hillbomb-sf', type }, location.origin);

function stop() {
  if (stopped) return;
  stopped = true;
  release?.();
  if (document.pointerLockElement) document.exitPointerLock();
  audio?.ctx?.close().catch(() => {});
  renderer?.setAnimationLoop(null);
  renderer?.dispose();
  renderer?.forceContextLoss();
  window.stop();
}
function fail(error) {
  if (stopped) return;
  console.error(error);
  stop();
  notify('failed');
}

const fps = new URLSearchParams(location.search).get('fps') === '30' ? 30 : 60;
window.platformEmbeddedSession = {
  stop, fps,
  attachRenderer(value) {
    renderer = value;
    renderer.domElement.addEventListener('webglcontextlost', fail);
  },
  attachAudio(value) { audio = value; },
  start(frame) {
    if (stopped) return;
    const interval = 1000 / fps;
    let previous, nextDraw;
    function tick(now) {
      if (stopped || document.hidden || window.__manual) return;
      // Keep simulation and input on the native clock. Only skip drawing.
      const dt = previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05);
      previous = now;
      nextDraw ??= now;
      const draw = now + 0.5 >= nextDraw;
      if (draw) nextDraw += interval * (1 + Math.floor(Math.max(0, now - nextDraw) / interval));
      try { frame(dt, draw); } catch (error) { fail(error); }
    }
    function visibility() {
      if (stopped) return;
      previous = nextDraw = undefined;
      renderer.setAnimationLoop(document.hidden ? null : tick);
    }
    document.addEventListener('visibilitychange', visibility);
    visibility();
    notify('ready');
  }
};
addEventListener('pagehide', stop);
async function load() {
  if (stopped) return;
  try { await import('./main.js'); } catch (error) { fail(error); }
}
if (navigator.locks) {
  navigator.locks.request('hillbomb-sf', { ifAvailable: true }, lock => {
    if (!lock) return notify('busy');
    return new Promise(resolve => { release = resolve; load(); });
  }).catch(fail);
} else load();
