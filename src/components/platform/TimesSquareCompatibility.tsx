import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import styles from "@/components/sites/gtgta/ConsoleHome.module.css";

function graphicsCheck(memory?: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl2", { powerPreference: "high-performance", antialias: false });
    if (!gl || gl.isContextLost()) return null;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || "") : "";
    const textureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if (!textureSize || gl.isContextLost()) return null;
    const cores = navigator.hardwareConcurrency;
    // Keep the initial cap in sync with scripts/times-square/platform.patch.
    const low = (memory !== undefined && memory <= 4) || (cores > 0 && cores <= 2) ||
      (cores > 0 && cores <= 4 && /Intel|Mali|Adreno/i.test(gpu)) ||
      /SwiftShader|llvmpipe|Intel.*(?:UHD Graphics 6[01]|HD Graphics [45])/i.test(gpu) ||
      textureSize < 8192 || !gl.getExtension("EXT_color_buffer_float");
    return { gpu, textureSize, low };
  } catch {
    return null;
  } finally {
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
}

export function checkTimesSquare() {
  const ua = navigator.userAgent;
  const device = /CrOS/.test(ua) ? "ChromeOS" : /Android/.test(ua) ? "Android" :
    /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iPad" :
    /iPhone|iPod/.test(ua) ? "iOS" : /Windows/.test(ua) ? "Windows" :
    /Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown device";
  const browser = /Edg(A|iOS)?\//.test(ua) ? "Edge" : /Firefox|FxiOS/.test(ua) ? "Firefox" :
    /OPR\//.test(ua) ? "Opera" : /Chrome|CriOS/.test(ua) ? "Chrome" :
    /Version\/.*Safari/.test(ua) ? "Safari" : "Unknown browser";
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return { device, browser, memory, graphics: graphicsCheck(memory) };
}

export function TimesSquareCompatibility({ result, onClose, onLaunch, title }: {
  title: string;
  result: ReturnType<typeof checkTimesSquare>;
  onClose: () => void;
  onLaunch: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const { device, browser, memory, graphics } = result;
  return (
    <dialog ref={dialog} className={styles.dialog + " " + styles.compatibility}
      aria-labelledby="compatibility-title" aria-describedby="compatibility-description" onClose={onClose}>
      <button type="button" className={styles.iconButton + " " + styles.close}
        aria-label="Close game compatibility" onClick={() => dialog.current?.close()}>
        <X aria-hidden="true" />
      </button>
      <h2 id="compatibility-title">GAME COMPATIBILITY</h2>
      <div className={styles.panelStack} id="compatibility-description">
        <p>{device} · {browser}<br />Device RAM: {memory ? `≈ ${memory} GB` : "unavailable"}</p>
        {graphics ? (
          <>
            <p><strong>Likely compatible</strong> · WebGL 2 available<br />
              {graphics.gpu || "GPU name unavailable"} · {graphics.textureSize} px maximum texture size</p>
            <p>Recommended mode · <strong>{graphics.low ? "Performance (30 FPS cap)" : "Standard (60 FPS cap)"}</strong></p>
            <p>{graphics.low && "Limited resources may cause lag or freezing. Close unused tabs before playing. "}
              Actual frame rates may be lower.{title === "Hillbomb SF" || title === "Forza Horizon 6" ? " The frame rate cap does not change your graphics settings." : " The game adjusts quality as you play."}</p>
            <p>Use a keyboard and mouse or a gamepad.</p>
          </>
        ) : (
          <p><strong>Currently incompatible</strong> · {title} requires WebGL 2.
            Try enabling hardware acceleration or using another browser or device.</p>
        )}
      </div>
      <button type="button" className={styles.primary} onClick={() => {
        dialog.current?.close();
        if (graphics) onLaunch();
      }}>{graphics ? "Continue" : "Close"}</button>
    </dialog>
  );
}
