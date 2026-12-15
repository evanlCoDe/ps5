// MONZikWasTaken/framegen-fps-booster src/booster.js, using framegen 1.4.0
// and its bundled v7-small weights. The game owns the 30 Hz presentation clock.
import { createRT } from "./rt.js";

export function start(canvas) {
  const { width, height } = canvas;
  const w = Math.ceil(width / 16) * 16, h = Math.ceil(height / 16) * 16;
  const abort = new AbortController();
  const layer = document.createElement("canvas");
  const stats = { real: 0, generated: 0, queueMs: 0, status: "loading" };
  let device, context, rt, previous, current, middle, pending;
  let stopped = false, ready = false, busy = false, misses = 0;
  let last = 0, baseline = 0, elapsed = 0, count = 0;

  function stop(reason = "exit") {
    if (stopped) return;
    stopped = true;
    stats.status = typeof reason === "string" ? reason : "exit";
    abort.abort();
    layer.remove();
    context?.unconfigure();
    device?.destroy();
    previous = current = middle = pending = rt = context = device = null;
    window.removeEventListener("pagehide", stop);
  }
  window.addEventListener("pagehide", stop);
  async function init() {
    const adapter = await navigator.gpu.requestAdapter();
    if (stopped || !adapter?.features.has("shader-f16")) return stop("unsupported");
    const gpu = await adapter.requestDevice({ requiredFeatures: ["shader-f16"] });
    if (stopped) return gpu.destroy();
    device = gpu;
    gpu.lost.then(() => stop("device lost"));
    gpu.onuncapturederror = () => stop("GPU error");
    const load = async ext => {
      const response = await fetch(new URL("./rt_v7s." + ext, import.meta.url), { signal: abort.signal });
      if (!response.ok) throw Error("weights");
      return ext === "bin" ? response.arrayBuffer() : response.json();
    };
    const [weightsBin, weightsManifest] = await Promise.all([load("bin"), load("json")]);
    const model = await createRT(gpu, { w, h, weightsBin, weightsManifest,
      textureInput: true, textureOutput: true });
    if (stopped) return;
    rt = model;
    const { COPY_SRC, COPY_DST, TEXTURE_BINDING, STORAGE_BINDING, RENDER_ATTACHMENT } = GPUTextureUsage;
    const format = "rgba8unorm";
    const texture = usage => gpu.createTexture({ size: [w,h], format, usage: usage | COPY_SRC | TEXTURE_BINDING });
    previous = texture(COPY_DST | RENDER_ATTACHMENT);
    current = texture(COPY_DST | RENDER_ATTACHMENT);
    middle = texture(STORAGE_BINDING);
    layer.width = width;
    layer.height = height;
    layer.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:" + getComputedStyle(canvas).zIndex;
    context = layer.getContext("webgpu");
    context.configure({ device, format, usage: COPY_DST | RENDER_ATTACHMENT });
    stats.status = "ready";
  }
  init().catch(() => stop("initialization failed"));

  function show(texture) {
    const encoder = device.createCommandEncoder();
    encoder.copyTextureToTexture({ texture }, { texture: context.getCurrentTexture() }, [width,height]);
    device.queue.submit([encoder.finish()]);
    if (!layer.isConnected) canvas.after(layer);
  }

  // First show A. At B's tick show neural midpoint(A,B), then B at
  // the next tick while the simulation continues without a scene draw.
  function capture() {
    stats.real++;
    if (!rt || !baseline) return;
    if (busy) return stop("GPU backlog");
    try {
      device.queue.copyExternalImageToTexture({ source: canvas }, { texture: current }, [width,height]);
      if (ready) {
        const start = performance.now();
        rt.prepPair(previous, current);
        rt.runT(.5, middle);
        show(middle);
        pending = current;
        busy = true;
        device.queue.onSubmittedWorkDone().then(() => {
          stats.queueMs = performance.now() - start;
          busy = false;
          misses = stats.queueMs > 1000 / 30 ? misses + 1 : Math.max(0, misses - 1);
          if (misses >= 3) stop("GPU budget");
        }).catch(() => stop("submission failed"));
        stats.generated++;
        stats.status = "active";
      }
      [previous,current] = [current,previous];
      ready = true;
    } catch { stop("capture failed"); }
  }

  function pause() {
    layer.remove();
    pending = null;
    ready = false;
    last = 0;
  }

  function present() {
    if (stopped) return false;
    const now = performance.now();
    if (canvas.width !== width || canvas.height !== height) return stop("resize");
    if (last && now - last < 250) {
      elapsed += now - last;
      if (++count === 30) {
        if (!baseline) baseline = elapsed / count;
        else if (ready && elapsed / count > baseline * 1.08) return stop("slower");
        elapsed = count = 0;
      }
    } else if (last) {
      pause();
    }
    last = now;
    if (!pending) return false;
    try {
      show(pending);
      pending = null;
      return true;
    } catch { return stop("presentation failed"); }
  }
  return { pause, present, capture, stop, stats };
}
