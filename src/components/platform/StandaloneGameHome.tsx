"use client";

import { checkTimesSquare, TimesSquareCompatibility } from "./TimesSquareCompatibility";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { PlatformGame } from "@/lib/platform-games";
import { GameInfoPanel } from "@/components/sites/gtgta/GameInfoPanel";
import styles from "@/components/sites/gtgta/ConsoleHome.module.css";

export function StandaloneGameHome({ game, onLaunch, onMedia }: {
  game: PlatformGame;
  onLaunch: (fps?: 30 | 60) => void;
  onMedia: () => void;
}) {
  const [result, setResult] = useState<ReturnType<typeof checkTimesSquare> | null>(null);
  const options = useRef<HTMLDialogElement>(null);

  function play() {
    if (game.id !== "strada" && game.id !== "gta-times-square" && game.id !== "hillbomb-sf" && game.id !== "horizon-remade") return onLaunch();
    const check = checkTimesSquare();
    if (game.id === "horizon-remade" && check.device === "ChromeOS" && check.graphics) {
      check.graphics.low = true;
    }
    setResult(check);
    if (game.id === "hillbomb-sf" && check.graphics) {
      // Start the small boot requests during the dialog. Leave WebGL and
      // the city assets to the iframe after the player confirms.
      const entry = new URL(game.launchPath, window.location.href);
      for (const file of ["index.html", "assets/texpack.json", "assets/manifest.json"]) {
        void fetch(new URL(file, entry)).then(response => response.arrayBuffer()).catch(() => {});
      }
    }
  }

  return (
    <section className={`${styles.console} ${styles.embeddedConsole}`} aria-label={game.title} data-game={game.id}>
      <div className={`${styles.stage} ${styles.singlePanelStage}`}>
        <GameInfoPanel
          title={game.title}
          status="Pre-Installed (Ready to Play)"
          edition={game.edition}
          description={game.description}
          logo={game.tabImage ?? game.cover}
          onPlay={play}
          onOptions={() => options.current?.showModal()}
        />
      </div>
      {result && <TimesSquareCompatibility title={game.title} result={result} onClose={() => setResult(null)} onLaunch={() => onLaunch(result.graphics?.low ? 30 : 60)} />}
      <dialog ref={options} className={styles.dialog} aria-labelledby="standalone-game-options">
        <button type="button" className={`${styles.iconButton} ${styles.close}`} aria-label="Close options" onClick={() => options.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <h2 id="standalone-game-options">Game options</h2>
        <div className={styles.panelStack}>
          {game.edition && <p>{game.genre} · Web Browser · Free</p>}
          <p>{game.input}</p>
          {game.media && (
            <button type="button" className={styles.secondary} onClick={() => {
              options.current?.close();
              onMedia();
            }}>View media</button>
          )}
        </div>
      </dialog>
    </section>
  );
}
