"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { RETURN_TO_PLATFORM } from "@/lib/platform-session";
import type { PlatformGame } from "@/lib/platform-games";
import { House, Maximize } from "lucide-react";
import type { ResolvedPerformanceMode } from "@/lib/device-performance";
import styles from "./PlatformHome.module.css";

declare global {
  interface Window {
    platformEmbeddedSession?: {
      stop: () => void;
    };
  }
}

type LaunchPhase = "loading" | "playing" | "failed";

export function GameSession({ game, reducedMotion, performanceMode, onRetryPerformance, onReturn }: {
  game: PlatformGame;
  reducedMotion: boolean;
  performanceMode: ResolvedPerformanceMode;
  onRetryPerformance: () => void;
  onReturn: (playtimeMs: number) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const sessionRoot = useRef<HTMLDivElement>(null);
  const playStarted = useRef<number | null>(null);
  const playedMs = useRef(0);
  const cappedSession = game.id === "hillbomb-sf" || game.id === "horizon-remade";
  const drivingSession = game.id === "gta-times-square" || cappedSession;
  const channel = cappedSession ? game.id : "times-square";
  const [forceLow, setForceLow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [phase, setPhase] = useState<LaunchPhase>("loading");
  const [attempt, setAttempt] = useState(0);
  const finishReturn = useEffectEvent(onReturn);

  function stopFrame() {
    const element = frame.current;
    if (element?.contentWindow) {
      try {
        if (element.dataset.drivingSession) element.contentWindow.platformEmbeddedSession?.stop();
        element.contentWindow.postMessage({ channel: "platform-host", type: "stop" }, window.location.origin);
        element.contentWindow.stillwaterEmbed?.stop();
        element.contentDocument?.querySelectorAll<HTMLMediaElement>("audio, video").forEach((media) => {
          media.pause();
          media.removeAttribute("src");
          media.load();
        });
      } catch {
        // The frame may already be unloading or cross-origin.
      }
    }
    if (document.pointerLockElement) document.exitPointerLock();
  }

  function retry() {
    setBusy(false);
    setPhase("loading");
    setAttempt((current) => current + 1);
  }

  function retryInPerformanceMode() {
    if (drivingSession) setForceLow(true);
    else onRetryPerformance();
    retry();
  }

  useEffect(() => {
    function receiveMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data === RETURN_TO_PLATFORM) {
        setLeaving(true);
        return;
      }
      if (event.data?.channel === "stillwater-embed" && event.data.type === "error") {
        setPhase("failed");
        return;
      }
      if (drivingSession && event.data?.channel === channel) {
        if (event.data.type === "busy") {
          setBusy(true);
          setPhase("failed");
        } else if (event.data.type === "failed") {
          if (playStarted.current !== null) playedMs.current += performance.now() - playStarted.current;
          playStarted.current = null;
          setPhase("failed");
        } else if (event.data.type === "ready") {
          playStarted.current ??= performance.now();
          setPhase("playing");
        }
        return;
      }
    }

    window.addEventListener("message", receiveMessage);
    return () => window.removeEventListener("message", receiveMessage);
  }, [drivingSession, channel]);

  function checkFrame(element: HTMLIFrameElement) {
    if (drivingSession && !element.contentWindow?.platformEmbeddedSession) {
      setPhase("failed");
      return;
    }
    try {
      element.contentWindow?.postMessage(
        { channel: "platform-host", type: "performance", mode: performanceMode },
        window.location.origin,
      );
    } catch {
      // Post-init configuration is optional for standalone games.
    }
    if (game.standalone) element.focus();
  }

  useEffect(() => {
    if (!leaving) return;
    if (document.fullscreenElement === sessionRoot.current) void document.exitFullscreen().catch(() => {});
    stopFrame();
    if (playStarted.current !== null) playedMs.current += performance.now() - playStarted.current;
    playStarted.current = null;
    const timer = window.setTimeout(() => {
      finishReturn(Math.round(playedMs.current));
    }, reducedMotion ? 0 : 320);
    return () => window.clearTimeout(timer);
  }, [game, leaving, reducedMotion]);

  useEffect(() => () => {
    stopFrame();
  }, []);

  return (
    <div ref={sessionRoot} className={styles.session} data-leaving={leaving || undefined} data-reduced-motion={reducedMotion || undefined}>
      {game.standalone && (
        <div className={styles.sessionToolbar}>
          <button className={styles.featureButton} type="button" disabled={leaving} onClick={() => {
            stopFrame();
            setLeaving(true);
          }}>
            <House size={16} aria-hidden="true" /> Home
          </button>
          {(game.id === "strada" || game.id === "highval") && (
            <button className={styles.featureButton} type="button" onClick={() => {
              const root = sessionRoot.current;
              const toggle = document.fullscreenElement === root
                ? document.exitFullscreen()
                : root?.requestFullscreen?.();
              void toggle?.then(() => frame.current?.focus()).catch(() => {});
            }}>
              <Maximize size={16} aria-hidden="true" /> Fullscreen
            </button>
          )}
        </div>
      )}
      {phase === "failed" && (
        <div className={styles.gameErrorBackdrop} role="dialog" aria-modal="true" aria-labelledby="game-error-title">
          <section className={styles.gameErrorPanel} role="alert">
            <p className={styles.eyebrow}>GAME STARTUP</p>
            <h2 id="game-error-title">UNABLE TO START GAME</h2>
            {busy ? (
              <p>{game.title} is already open. Close the other session to play here.</p>
            ) : (
              <>
                <p>
                  The game could not start. Your device may be low on memory or may not support the required graphics features.
                </p>
                <p>Try launching the game in Performance Mode or return to the home screen.</p>
              </>
            )}
            <div className={styles.gameErrorActions}>
              <button className={styles.featureButton} type="button" onClick={busy ? retry : retryInPerformanceMode}>
                {busy ? "Retry" : "Retry in Performance Mode"}
              </button>
              <button className={styles.featureButton} type="button" onClick={() => {
                stopFrame();
                setLeaving(true);
              }}>
                Return to Home
              </button>
            </div>
          </section>
        </div>
      )}
      {(!drivingSession || phase !== "failed") && <iframe
        key={attempt}
        ref={frame}
        data-driving-session={drivingSession || undefined}
        src={cappedSession && forceLow ? game.launchPath.replace(/fps=60/, "fps=30") :
          drivingSession && forceLow ? game.launchPath + "?q=low" :
          game.launchPath}
        title={game.title + " gameplay"}
        allow={game.id === "highval" ? "autoplay; fullscreen; gamepad; pointer-lock" : "autoplay; fullscreen"}
        onLoad={(event) => checkFrame(event.currentTarget)}
      />}
    </div>
  );
}
